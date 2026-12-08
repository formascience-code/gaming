'use client';

import { useEffect, useRef, useState } from 'react';
import { GameHeader } from '../game-header';
import { GameObjective } from '../game-objective';
import { Results, Stethoscope, type Question } from '../quiz';
import { chemists, items, missionTitles, redoxTitle, redoxTotal, stations, type Item, type Variant } from './questions';
import { emptySave, readRedox, saveRedox, type RedoxSave } from './progress';
import { BenchTools, Chemist, Lab, Workbench, stationColors, type Mood, type StationState } from './visual';
import styles from './labo.module.css';

type Play = {
  id: string;
  twin: boolean;
  retry: boolean;
  picked: number[];
  first: number[] | null;        // réponse du 1er essai raté (seconde chance en cours)
  phase: 'ask' | 'success' | 'correction';
  rescue: boolean | null;        // réponse donnée au Vrai/Faux de rattrapage
  earned: boolean;
};

const byId = Object.fromEntries(items.map(item => [item.id, item])) as Record<string, Item>;
const stationItems = (station: number) => items.filter(item => item.mission === station);
const isStationDone = (station: number, solved: Record<string, unknown>) => stationItems(station).every(item => solved[item.id]);
const letter = (i: number) => String.fromCharCode(65 + i);
// Espace insécable avant ? : ; ! (typographie française).
const nb = (text: string) => text.replace(/ ([?:;!])/g, '\u00a0$1');
// Une ligne de données « A    B » devient deux lignes.
const dataLines = (lines: string[]) => lines.flatMap(line => line.split(/\s{3,}/));

function variantOf(item: Item, twin: boolean): Variant { return twin ? item.twin : item; }

// Ordre d’affichage stable : on mélange les propositions rédigées, on garde l’ordre des valeurs.
function displayOrder(item: Item, twin: boolean) {
  const variant = variantOf(item, twin);
  const indices = variant.options.map((_, i) => i);
  if (!variant.shuffle) return indices;
  let seed = items.indexOf(item) * 7919 + (twin ? 104729 : 15485);
  for (let i = indices.length - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    const j = seed % (i + 1);
    [indices[i], indices[j]] = [indices[j], indices[i]];
  }
  return indices;
}

function pickNext(station: number, save: RedoxSave) {
  const pending = stationItems(station).filter(item => !save.progress.solved[item.id]);
  return pending.find(item => (save.deferred[item.id] ?? 0) <= save.turn)
    ?? [...pending].sort((a, b) => (save.deferred[a.id] ?? 0) - (save.deferred[b.id] ?? 0))[0];
}

const sameSet = (a: number[], b: number[]) => a.length === b.length && a.every(value => b.includes(value));

export default function RedoxGame() {
  const [save, setSave] = useState<RedoxSave>(emptySave);
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<'lab' | 'station'>('lab');
  const [room, setRoom] = useState(1);
  const [play, setPlay] = useState<Play | null>(null);
  const [results, setResults] = useState(false);
  const [flight, setFlight] = useState<{ x: number; y: number; dx: number; dy: number } | null>(null);
  const [arrival, setArrival] = useState(0);
  const [flip, setFlip] = useState<{ key: number; prev: Play } | null>(null);
  const [opening, setOpening] = useState<{ key: number; face: React.ReactNode; color: string } | null>(null);
  const counter = useRef<HTMLButtonElement>(null);
  const stage = useRef<HTMLElement>(null);
  const restart = useRef<HTMLDialogElement>(null);
  const panelHeading = useRef<HTMLHeadingElement>(null);
  const benchTop = useRef<HTMLDivElement>(null);

  useEffect(() => { setSave(readRedox()); setReady(true); }, []);

  const solved = save.progress.solved;
  const currentStation = [1, 2, 3, 4, 5].find(station => !isStationDone(station, solved)) ?? 6;
  const item = play ? byId[play.id] : undefined;
  const variant = item && play ? variantOf(item, play.twin) : undefined;
  const debrief = save.progress.debrief;
  const showDebrief = Boolean(debrief && !play && view === 'station');
  const next = view === 'station' ? pickNext(room, save) : undefined;
  const nextRetry = Boolean(next && (save.seen[next.id] ?? 0) > 0);
  const idle = view === 'station' && !play && !showDebrief && Boolean(next);
  const panelOpen = view === 'station' && Boolean(play || showDebrief || idle);
  const credits = Object.keys(solved).length;
  const displayedCredits = credits - (flight ? 1 : 0);
  const earnedBy = [1, 2, 3, 4, 5].map(station => stationItems(station).filter(entry => solved[entry.id]).length);
  const level = view === 'station' ? room : Math.min(currentStation, 5);
  const toRedo = stationItems(room).filter(entry => !solved[entry.id] && (save.seen[entry.id] ?? 0) > 0).length;
  const states: StationState[] = [1, 2, 3, 4, 5].map(station => isStationDone(station, solved) ? 'done' : station === currentStation ? 'current' : 'locked');
  const shown = item ?? next ?? stationItems(room)[0];
  const position = shown ? stationItems(shown.mission).indexOf(shown) + 1 : 1;

  useEffect(() => { panelHeading.current?.focus({ preventScroll: true }); }, [play?.id, play?.phase, showDebrief, view]);

  function persist(update: (previous: RedoxSave) => RedoxSave) {
    setSave(previous => {
      const value = update(previous);
      saveRedox(value);
      return value;
    });
  }

  function enter(station: number) {
    if (!ready) return;
    setRoom(station);
    setView('station');
    setPlay(null);
    setArrival(value => value + 1);
    if (save.attempts === 0) persist(previous => ({ ...previous, attempts: 1 }));
    if (window.matchMedia('(max-width: 900px)').matches) requestAnimationFrame(() => stage.current?.scrollIntoView({ block: 'start' }));
  }

  function backToLab() {
    setPlay(null);
    setView('lab');
  }

  function open(entry: Item) {
    const seen = save.seen[entry.id] ?? 0;
    setPlay({ id: entry.id, twin: seen % 2 === 1, retry: seen > 0, picked: [], first: null, phase: 'ask', rescue: null, earned: false });
  }

  function openNotebook(entry: Item) {
    if (view === 'station' && !play && !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
      setOpening({ key: Date.now(), face: coverFace(), color: stationColors[room - 1] });
    showNotebook();
    open(entry);
  }

  function flyStethoscope() {
    const goal = counter.current?.getBoundingClientRect();
    const visible = stage.current?.getBoundingClientRect();
    if (!goal?.width || !visible?.width || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const x = visible.left + visible.width * .55;
    const y = Math.max(72, Math.min(window.innerHeight - 40, visible.top + visible.height * .55));
    setFlight({ x, y, dx: goal.left + goal.width / 2 - x, dy: goal.top + goal.height / 2 - y });
  }

  function award(entry: Item, status: 'spontanée' | 'avec aide') {
    flyStethoscope();
    persist(previous => {
      const value: RedoxSave = { ...previous, deferred: { ...previous.deferred }, progress: { ...previous.progress, solved: { ...previous.progress.solved, [entry.id]: status } } };
      delete value.deferred[entry.id];
      if (isStationDone(entry.mission, value.progress.solved)) value.progress.debrief = entry.mission;
      return value;
    });
  }

  function finishTurn(entry: Item) {
    persist(previous => ({ ...previous, turn: previous.turn + 1, seen: { ...previous.seen, [entry.id]: (previous.seen[entry.id] ?? 0) + 1 } }));
  }

  function toggle(index: number) {
    if (!play || !variant || play.phase !== 'ask') return;
    const count = variant.answer.length;
    const picked = count === 1 ? [index] : play.picked.includes(index) ? play.picked.filter(i => i !== index) : play.picked.length < count ? [...play.picked, index] : play.picked;
    setPlay({ ...play, picked });
  }

  function validate() {
    if (!play || !item || !variant || play.picked.length !== variant.answer.length) return;
    if (sameSet(play.picked, variant.answer)) {
      const earned = !solved[item.id];
      if (earned) award(item, play.first === null && !play.retry ? 'spontanée' : 'avec aide');
      finishTurn(item);
      setPlay({ ...play, phase: 'success', earned });
      return;
    }
    if (play.first === null) { setPlay({ ...play, first: play.picked, picked: [] }); return; }
    finishTurn(item);
    setPlay({ ...play, phase: 'correction', picked: play.picked });
  }

  function answerRescue(value: boolean) {
    if (!play || !item || play.rescue !== null) return;
    const right = value === item.rescue.truth;
    if (right && !solved[item.id]) award(item, 'avec aide');
    else if (!right) persist(previous => ({ ...previous, deferred: { ...previous.deferred, [item.id]: previous.turn + 2 } }));
    setPlay({ ...play, rescue: value, earned: right });
  }

  function leaveDebrief() {
    persist(previous => ({ ...previous, progress: { ...previous.progress, debrief: undefined } }));
    if (currentStation <= 5) backToLab();
    else { backToLab(); setResults(true); }
  }

  const chemist = (shown?.mission ?? room) - 1;
  const person = chemists[chemist];
  const mood: Mood = !play ? 'neutral' : play.phase === 'success' || play.earned ? 'relieved' : play.phase === 'correction' || play.first ? 'puzzled' : 'neutral';
  const bubble = showDebrief ? 'Bravo, ce poste est terminé ! Le bilan est à droite.'
    : !play ? (nextRetry ? 'Je reviens avec une manip proche de la précédente, pour vérifier !' : 'Bonjour ! J’ai une manip à te confier.')
    : play.phase === 'success' ? (play.earned ? 'Parfait ! Ce stéthoscope est pour toi.' : 'Exact !')
    : play.phase === 'correction' ? (play.rescue === null ? 'Voici le corrigé. Un Vrai/Faux pour te rattraper ?' : play.earned ? 'Bien rattrapé !' : 'On reprendra cette manip un peu plus tard.')
    : play.first ? 'Pas tout à fait… Relis les données de mon cahier.' : 'Tout est noté dans mon cahier : réaction et données.';

  const answerText = variant ? variant.answer.map(i => variant.options[i]).join(' · ') : '';
  const order = item && play ? displayOrder(item, play.twin) : [];
  const nextLabel = debrief ? 'Voir le bilan du poste →' : 'Tourner la page : manip suivante →';

  function renderPage(p: Play, className: string) {
    const entry = byId[p.id];
    const v = variantOf(entry, p.twin);
    const answer = v.answer.map(i => v.options[i]).join(' · ');
    const pos = stationItems(entry.mission).indexOf(entry) + 1;
    return <div className={className}>
      <header className={styles.pageHead}><span>Cahier de laboratoire</span><span>Poste {entry.mission} · Manip {pos}/4</span></header>
      <p className={styles.manip}>{v.manip}{p.retry && <b className={styles.redoTag}>À reprendre</b>}</p>
      <small className={styles.label}>Données</small>
      <div className={styles.lines}>{dataLines(v.lines).map(line => <p key={line}>{line}</p>)}</div>
      <div className={styles.goal}><small className={styles.label}>Objectif</small><p>{nb(v.prompt)}</p></div>
      <div className={`${styles.result} ${p.phase === 'success' ? styles.resultOk : p.phase === 'correction' ? styles.resultKo : styles.resultEmpty}`}>
        <small>Résultat</small>
        {p.phase === 'ask' ? <i aria-hidden="true"/> : <span className={styles.ink}>{p.phase === 'correction' ? `Corrigé : ${answer}` : answer}</span>}
      </div>
      <footer className={styles.visa}><span>Visa : {chemists[entry.mission - 1].name}</span><span>{stations[entry.mission - 1].short}</span></footer>
      {p.phase === 'success' && <span className={styles.validStamp} aria-hidden="true">Validé</span>}
    </div>;
  }

  // Manip suivante : on tourne la page du cahier, sans le refermer.
  // Sur téléphone, on remonte jusqu’au cahier pour voir la page se tourner.
  function showNotebook() {
    if (!window.matchMedia('(max-width: 700px)').matches) return;
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    requestAnimationFrame(() => benchTop.current?.scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'start' }));
  }

  function nextManip() {
    showNotebook();
    if (!play || debrief || !next) { setPlay(null); return; }
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setFlip({ key: Date.now(), prev: play });
    open(next);
  }

  const track = <ol className={styles.track} aria-label="Manips du poste">
    {stationItems(room).map((entry, index) => {
      const done = Boolean(solved[entry.id]);
      const current = (item ?? next)?.id === entry.id;
      const redo = !done && (save.seen[entry.id] ?? 0) > 0;
      const status = current && !(play && play.phase !== 'ask' && done) ? 'now' : done ? 'done' : redo ? 'redo' : '';
      return <li key={entry.id} className={status === 'now' ? styles.trackNow : status === 'done' ? styles.trackDone : status === 'redo' ? styles.trackRedo : ''} title={status === 'done' ? 'Stéthoscope gagné' : status === 'redo' ? 'À reprendre' : `Manip ${index + 1}`}>
        <span>{status === 'done' ? '✓' : status === 'redo' ? '↻' : index + 1}</span>
      </li>;
    })}
  </ol>;

  const lost = Boolean(play && play.phase === 'correction' && !play.earned);
  const stake = play && play.phase === 'ask' && <p className={styles.stake}>
    <Stethoscope size={20}/>
    <span>{play.first ? <><b>Le stéthoscope est encore en jeu.</b> Une bonne réponse à ce 2ᵉ essai le rapporte.</>
      : <><b>1 stéthoscope en jeu.</b> Tu le gagnes si tu trouves la bonne réponse en 2 essais maximum.</>}</span>
  </p>;

  function coverFace() {
    return <>
      <span className={styles.coverLabel}>
        <small>Laboratoire FormaScience</small>
        <strong>Cahier de laboratoire</strong>
        <small>{next ? `Poste ${room} · Manip ${stationItems(room).indexOf(next) + 1}/4` : `Poste ${room} · terminé`}</small>
        <small>{next ? person.name : '4 / 4 stéthoscopes'}</small>
      </span>
      {nextRetry && <span className={styles.redoStamp}>À reprendre</span>}
    </>;
  }

  const sidebarButton = view === 'lab'
    ? { label: currentStation <= 5 ? `Aller au poste ${currentStation} : ${stations[currentStation - 1].name}` : 'Voir le bilan', action: () => currentStation <= 5 ? enter(currentStation) : setResults(true) }
    : play || showDebrief ? { label: play ? 'Retour à la manip' : 'Voir le bilan du poste', action: () => panelHeading.current?.focus() }
    : next ? { label: 'Ouvrir le cahier', action: () => openNotebook(next) }
    : { label: 'Retourner dans le labo', action: backToLab };

  return <main className={`shell ${styles.shell}`}>
    <GameObjective missions={5} missionLabel="Postes" total={redoxTotal}
      goal={`Fais le tour du laboratoire de recherche FormaScience : réalise les manips des 5 postes et récolte les ${redoxTotal} stéthoscopes.`}
      rule={<>Chaque poste compte 4 manips. Chaque <strong>bonne réponse</strong> rapporte <strong>1 stéthoscope</strong>, même au 2ᵉ essai. Après 2 erreurs, le corrigé s’affiche et un <strong>Vrai/Faux de rattrapage</strong> permet de regagner le stéthoscope. Sinon, la manip revient plus tard, marquée « À reprendre ».</>}/>
    <GameHeader title={`UE1 - ${redoxTitle}`}>
      <a className="control games-back" href="/">← Accueil</a>
      <button type="button" className="control restart-button" disabled={!ready || credits === 0 && save.attempts === 0}
        onClick={() => restart.current?.showModal()}>Recommencer</button>
      <button ref={counter} type="button" className="credit-counter stethoscope-counter"
        onClick={() => setResults(true)} aria-label={`Bilan · ${displayedCredits} stéthoscopes`}>
        <Stethoscope size={17}/><strong>{displayedCredits}</strong>
      </button>
    </GameHeader>

    <div className={panelOpen ? 'workspace challenge-open' : 'workspace'}>
      <aside className="sidebar">
        <section className="mission">
          <div className="eyebrow">{view === 'lab' ? 'LABORATOIRE · FORMASCIENCE' : `POSTE 0${room} / 05`}</div>
          <h2>{view === 'lab' && currentStation > 5 ? 'Laboratoire terminé' : stations[level - 1].title}</h2>
          <div className="zone-pill"><i/> {view === 'lab' ? 'Laboratoire de recherche' : stations[room - 1].name}</div>
          <p className="mission-count">{view === 'lab' && currentStation > 5 ? `${credits} / ${redoxTotal} stéthoscopes` : `${earnedBy[level - 1]} / 4 stéthoscopes pour ce poste${view === 'station' && toRedo ? ` · ${toRedo} manip${toRedo > 1 ? 's' : ''} à reprendre` : ''}`}</p>
          <p className="guidance">{view === 'lab' ? (currentStation > 5 ? 'Bravo ! Les 5 postes sont terminés. Retrouve ton score dans le bilan.' : 'Clique sur le poste qui s’allume pour y entrer.') : showDebrief ? 'Poste terminé. Ton bilan est disponible.' : stations[room - 1].guidance}</p>
          <button className="primary" disabled={!ready} onClick={sidebarButton.action}>{sidebarButton.label}</button>
        </section>

        <section className="route-card" aria-labelledby="redox-route">
          <div className="route-head"><h3 id="redox-route">Les 5 postes</h3><span>{credits} / {redoxTotal} stéthoscopes</span></div>
          <progress value={credits} max={redoxTotal} aria-label="Stéthoscopes du parcours"/>
          <ol className="mission-track">{stations.map((station, index) => {
            const complete = earnedBy[index] === 4;
            const active = (view === 'station' ? room : currentStation) === index + 1;
            const opened = index + 1 <= currentStation;
            return <li key={station.title} className={complete && !active ? 'complete' : active ? 'active' : 'locked'} aria-current={active ? 'step' : undefined}>
              <span className="mission-badge">{complete ? '✓' : index + 1}</span>
              <div><strong>{station.title}</strong><small>{`${station.name} · ${complete ? 'Terminé' : opened ? 'Ouvert' : 'Fermé'} · ${earnedBy[index]}/4`}</small></div>
            </li>;
          })}</ol>
          <p>Chaque bonne réponse rapporte un stéthoscope. Un poste terminé ouvre le suivant.</p>
        </section>
      </aside>

      <div className="visual-column">
        <section ref={stage} className={`stage ${styles.stage}`} aria-label={view === 'lab' ? 'Laboratoire de recherche FormaScience' : stations[room - 1].name}>
          <div className={styles.toolbar}>
            {view === 'station' && <h2>{`Poste ${room} · ${stations[room - 1].name}`}</h2>}
            <div className={styles.controls}>
              {view === 'station' && <button type="button" className="control" onClick={backToLab}>← Labo</button>}
            </div>
          </div>
          <div className={styles.drawing}>
            {view === 'lab' ? <div className={styles.labWrap}><Lab states={states} earned={earnedBy} onEnter={enter}/></div>
              : <div key={arrival} className={styles.arrive}><Workbench station={room}>
                <div className={styles.benchContent}>
                  <figure key={chemist} className={styles.visitor}>
                    <Chemist index={chemist} mood={mood}/>
                    <figcaption><strong>{person.name}</strong><span>{person.role}</span></figcaption>
                    <p className={styles.bubble} aria-live="polite">{bubble}</p>
                  </figure>
                  <div ref={benchTop} className={styles.benchTop}>
                    {item && play && variant ? <article className={styles.notebook} aria-label={`Cahier de laboratoire : ${variant.manip}`}>
                      {renderPage(play, styles.page)}
                      {opening && <div key={opening.key} className={`${styles.cover} ${styles.opening}`} aria-hidden="true" style={{ '--cover': opening.color } as React.CSSProperties}
                        onAnimationEnd={event => { if (event.target === event.currentTarget) setOpening(null); }}>{opening.face}</div>}
                      {flip && <div key={flip.key} className={styles.turning} aria-hidden="true" onAnimationEnd={event => { if (event.target === event.currentTarget) setFlip(null); }}>{renderPage(flip.prev, styles.page)}</div>}
                    </article> : <button key={next?.id ?? 'done'} type="button" className={`${styles.notebook} ${styles.cover} ${styles.dropIn}`} disabled={!idle} onClick={() => next && openNotebook(next)}
                      style={{ '--cover': stationColors[room - 1] } as React.CSSProperties}>
                      {coverFace()}
                      {idle && <span className={styles.openLabel}>Ouvrir le cahier</span>}
                    </button>}
                    <BenchTools station={room}/>
                  </div>
                </div>
              </Workbench></div>}
          </div>
        </section>
      </div>

      {idle && next && <section className="quiz-panel quiz-dialog" aria-labelledby="redox-panel">
        <div className="dialog-head"><div className="eyebrow">{`Poste ${room} · ${nextRetry ? 'Manip à reprendre' : 'Nouvelle manip'}`}</div></div>
        {track}
        <h2 id="redox-panel" ref={panelHeading} tabIndex={-1}>{nextRetry ? 'Une manip revient : à reprendre' : 'Une manip t’attend sur la paillasse'}</h2>
        <p className={styles.panelText}>{`${person.name}, ${person.role.toLowerCase()}, ${nextRetry ? 'revient avec une manip proche de celle que tu as ratée' : 'te confie son cahier de laboratoire'}. Ouvre-le, lis la réaction et les données, puis réponds à la question.`}</p>
        {nextRetry && <p className={styles.redoBanner}><b>Manip à reprendre : même notion, autres valeurs.</b> Tu avais eu besoin du corrigé. C’est ta chance de gagner son stéthoscope.</p>}
        <p className={styles.stake}><Stethoscope size={20}/><span><b>Cette manip rapporte 1 stéthoscope.</b> Déjà gagnés à ce poste : {earnedBy[room - 1]} / 4.</span></p>
        <button className={`primary ${styles.mainAction}`} type="button" disabled={!ready} onClick={() => openNotebook(next)}>Ouvrir le cahier →</button>
      </section>}

      {play && item && variant && play.phase === 'ask' && <section className="quiz-panel quiz-dialog" aria-labelledby="redox-panel">
        <div className="dialog-head"><div className="eyebrow">Poste {room} · Manip {position} sur 4{play.retry ? ' · à reprendre' : ''}</div></div>
        {track}
        <h2 id="redox-panel" ref={panelHeading} tabIndex={-1}>{nb(variant.prompt)}</h2>
        <p className="quiz-count">{variant.answer.length === 1 ? 'QCM · 1 réponse attendue' : `QCM · ${variant.answer.length} réponses attendues`}</p>
        <form onSubmit={event => { event.preventDefault(); validate(); }}>
          <fieldset aria-label="Propositions">
            {order.map((index, i) => {
              const struck = variant.answer.length === 1 && play.first?.includes(index);
              return <label key={index} className={struck ? `answer-false ${styles.struck}` : play.picked.includes(index) ? 'chosen' : ''}>
                <input name="answer" type={variant.answer.length === 1 ? 'radio' : 'checkbox'} checked={play.picked.includes(index)} disabled={struck}
                  onChange={() => toggle(index)}/>
                <strong>{letter(i)}</strong><span>{variant.options[index]}</span>
              </label>;
            })}
          </fieldset>
          {play.first && <section className={styles.second} aria-live="assertive">
            <strong>Seconde chance</strong>
            {play.first.filter(index => !variant.answer.includes(index)).map(index => <p key={index}><b>Tu as coché {letter(order.indexOf(index))}.</b> {variant.notes?.[index] ?? 'Cette proposition ne convient pas.'}</p>)}
            {play.first.every(index => variant.answer.includes(index)) && <p>Tes propositions sont justes, mais il en manque.</p>}
            <p><b>Indice :</b> {item.hint}</p>
          </section>}
          {stake}
          <button className="primary" type="submit" disabled={play.picked.length !== variant.answer.length}>{play.first ? 'Valider (seconde chance)' : 'Valider ma réponse'}</button>
        </form>
      </section>}

      {play && item && variant && play.phase === 'success' && <section className="quiz-panel quiz-dialog" aria-labelledby="redox-panel">
        <div className="dialog-head"><div className="eyebrow">Poste {room} · Manip {position} sur 4</div></div>
        {track}
        <h2 id="redox-panel" ref={panelHeading} tabIndex={-1}>Bonne réponse !</h2>
        <p className={styles.answerLine}><b>Réponse :</b> {answerText}</p>
        {play.earned && <div className="quiz-reward" role="status"><Stethoscope size={28}/><div>
          <strong>+1 stéthoscope gagné !</strong><p>{earnedBy[room - 1]} / 4 pour ce poste</p><small>{credits} / {redoxTotal} au total</small>
        </div></div>}
        <div className={styles.explain}><strong>À retenir</strong><p>{variant.explanation}</p></div>
        <p className={styles.source}>{item.source}</p>
        <button className={`primary ${styles.mainAction}`} type="button" disabled={Boolean(flight)} onClick={nextManip}>{nextLabel}</button>
      </section>}

      {play && item && variant && play.phase === 'correction' && <section className="quiz-panel quiz-dialog" aria-labelledby="redox-panel">
        <div className="dialog-head"><div className="eyebrow">Poste {room} · Manip {position} sur 4 · corrigé</div></div>
        {track}
        <h2 id="redox-panel" ref={panelHeading} tabIndex={-1}>{play.earned ? 'Stéthoscope regagné au rattrapage !' : 'Deux erreurs : voici le corrigé'}</h2>
        <p className={styles.answerLine}><b>Bonne réponse :</b> {variant.answer.map(index => `${letter(order.indexOf(index))}. ${variant.options[index]}`).join(' · ')}</p>
        <div className={styles.explain}><strong>Corrigé</strong><p>{variant.explanation}</p></div>
        {play.earned ? <div className="quiz-reward" role="status"><Stethoscope size={28}/><div>
          <strong>+1 stéthoscope regagné !</strong><p>{earnedBy[room - 1]} / 4 pour ce poste</p><small>{credits} / {redoxTotal} au total</small>
        </div></div> : <p className={`${styles.stake} ${lost ? styles.stakeLost : ''}`}><Stethoscope size={20}/><span>{play.rescue === null
          ? <><b>Stéthoscope perdu pour l’instant.</b> Réponds juste au Vrai/Faux ci-dessous pour le regagner.</>
          : <><b>Stéthoscope non gagné.</b> Cette manip reviendra à ce poste après une ou deux autres, marquée « À reprendre », avec d’autres valeurs.</>}</span></p>}
        <section className={styles.rescue} aria-live="polite">
          <div className={styles.rescueHead}><strong>Rattrapage · Vrai ou faux ?</strong></div>
          <p className={styles.rescueText}>{nb(item.rescue.statement)}</p>
          <div className={styles.rescueButtons}>
            {[true, false].map(value => <button key={String(value)} type="button" disabled={play.rescue !== null}
              className={`${styles.rescueButton} ${play.rescue !== null && value === item.rescue.truth ? styles.rescueRight : ''} ${play.rescue === value && value !== item.rescue.truth ? styles.rescueWrong : ''}`}
              onClick={() => answerRescue(value)}>{value ? 'Vrai' : 'Faux'}</button>)}
          </div>
          {play.rescue !== null && <p className={play.earned ? styles.rescueOk : styles.rescueKo}><b>{play.earned ? 'Bien vu' : 'Raté'}, c’est {item.rescue.truth ? 'vrai' : 'faux'}.</b> {item.rescue.why}</p>}
        </section>
        <button className={`primary ${styles.mainAction}`} type="button" disabled={play.rescue === null || Boolean(flight)} onClick={nextManip}>{play.rescue === null ? 'Réponds au Vrai/Faux pour continuer' : nextLabel}</button>
      </section>}

      {showDebrief && debrief && <section className="mission-debrief quiz-panel" aria-labelledby="redox-debrief">
        <div className="debrief-award"><Stethoscope size={34}/></div>
        <p className="eyebrow">Poste {debrief} sur 5</p>
        <h2 id="redox-debrief" ref={panelHeading} tabIndex={-1}>Poste terminé !</h2>
        <p className="debrief-mission">{stations[debrief - 1].name} · {stations[debrief - 1].title}</p>
        <div className="debrief-score"><strong>4</strong><span>stéthoscopes gagnés<br/>à ce poste</span></div>
        <p className="debrief-total">{credits} / {redoxTotal} stéthoscopes au total</p>
        <div className="debrief-location"><strong>À retenir</strong><p>{stations[debrief - 1].summary}</p></div>
        <div className="debrief-unlock">
          <span className="eyebrow">{currentStation > 5 ? 'Laboratoire terminé' : 'Poste suivant déverrouillé'}</span>
          <strong>{currentStation > 5 ? `Les 5 postes sont terminés : ${credits} / ${redoxTotal}` : `Poste ${currentStation} · ${stations[currentStation - 1].name}`}</strong>
          {currentStation <= 5 && <span>{stations[currentStation - 1].title}</span>}
        </div>
        <button className="primary" onClick={leaveDebrief}>{currentStation > 5 ? 'Voir le bilan final' : 'Retourner dans le labo →'}</button>
      </section>}
    </div>

    {flight && <div className="stethoscope-flight" style={{ left: flight.x, top: flight.y, '--flight-x': `${flight.dx}px`, '--flight-y': `${flight.dy}px` } as React.CSSProperties}
      aria-hidden="true" onAnimationEnd={() => setFlight(null)}><Stethoscope size={38}/></div>}
    {results && <Results progress={save.progress} questionBank={items as unknown as Question[]} missionTitles={missionTitles} onClose={() => setResults(false)}/>}
    <dialog ref={restart} className="quiz-dialog restart-dialog" aria-labelledby="redox-restart">
      <h2 id="redox-restart">Recommencer {redoxTitle} ?</h2>
      <p>La progression de cette partie sera remise à zéro et une tentative sera ajoutée.</p>
      <div className="restart-actions"><button type="button" className="control" onClick={() => restart.current?.close()}>Annuler</button>
        <button type="button" className="primary" onClick={() => {
          restart.current?.close();
          setFlight(null);
          backToLab();
          persist(previous => ({ ...emptySave(), attempts: previous.attempts + 1 }));
        }}>Recommencer</button>
      </div>
    </dialog>
  </main>;
}
