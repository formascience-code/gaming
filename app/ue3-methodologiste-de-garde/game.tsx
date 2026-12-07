'use client';

import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { GameHeader } from '../game-header';
import { GameObjective } from '../game-objective';
import { Results, Stethoscope, type Progress, type Question } from '../quiz';
import {
  allDoors, bossMinutes, doorKey, doorOptions, doorQuestion, doorStamp, dossiers, fiches, gardeTitle, gardeTotal,
  levels, levelTitles, optionNote, researchers, type Dossier, type MapNode,
} from './dossiers';
import { readGarde, saveGarde, type GardeSave } from './progress';
import { Desk, PaperClip, Researcher, TestMap, mapLeafCount, type Mood } from './visual';
import styles from './garde.module.css';

type Result = 'ok' | 'ko' | 'known';
type Play = {
  id: string; twin: boolean; phase: 'read' | 'door' | 'verdict'; door: number;
  found: number[]; revealed: boolean; picked: number | null; first: number | null; wrong: number | null; results: Result[]; fresh: MapNode | null;
};

const byId = Object.fromEntries(dossiers.map(dossier => [dossier.id, dossier])) as Record<string, Dossier>;
const levelDossiers = (level: number) => dossiers.filter(dossier => dossier.level === level);
const isDone = (dossier: Dossier, solved: Progress['solved']) => dossier.doors.every((_, index) => solved[doorKey(dossier, index)]);
const isLevelDone = (level: number, solved: Progress['solved']) => levelDossiers(level).every(dossier => isDone(dossier, solved));
const testKey = (dossier: Dossier) => doorKey(dossier, dossier.doors.length - 1);

function unlockedNodes(solved: Progress['solved']) {
  return new Set(dossiers.filter(dossier => solved[testKey(dossier)]).map(dossier => dossier.map));
}

function pickNext(level: number, save: GardeSave) {
  const pending = levelDossiers(level).filter(dossier => !isDone(dossier, save.progress.solved));
  return pending.find(dossier => (save.deferred[dossier.id] ?? 0) <= save.turn)
    ?? [...pending].sort((a, b) => (save.deferred[a.id] ?? 0) - (save.deferred[b.id] ?? 0))[0];
}

function parse(text: string) {
  return text.split(/(\[\[.*?\]\])/).filter(Boolean).map(part => part.startsWith('[[') ? { clue: true, text: part.slice(2, -2) } : { clue: false, text: part });
}

// Mélange stable des options dont la bonne réponse est stockée en premier.
function order(dossier: Dossier, door: number) {
  const options = doorOptions(dossier.doors[door]);
  const kind = dossier.doors[door].kind;
  if (kind !== 'conditions' && kind !== 'test' && kind !== 'custom') return options.map((_, i) => i);
  const seed = dossiers.indexOf(dossier) * 7 + door * 3;
  return options.map((_, i) => i).sort((a, b) => ((a * 5 + seed) % 7) - ((b * 5 + seed) % 7));
}

const guidance = [
  'Repère s’il s’agit d’une proportion, puis vérifie les effectifs : n·p > 5, ou les paires discordantes.',
  'Compte les sujets : n > 30, ou Student avec normalité. Mêmes sujets ? Travaille sur les différences.',
  'Liaison ou accord ? Une forte corrélation ne prouve pas que deux mesures concordent.',
  'Un délai, des censures : estime avec Kaplan-Meier, compare avec le log-rank, ajuste avec Cox.',
  'Une loi a priori, des données, une loi a posteriori : Bêta(a + s, b + t).',
  `Douze dossiers, ${bossMinutes} minutes. Pas de surligneur cette nuit : va droit aux portes.`,
];

export default function GardeGame() {
  const [save, setSave] = useState<GardeSave>({ progress: { solved: {}, assistance: {} }, attempts: 0, seen: {}, deferred: {}, turn: 0 });
  const [ready, setReady] = useState(false);
  const [play, setPlay] = useState<Play | null>(null);
  const [mapOpen, setMapOpen] = useState(false);
  const [results, setResults] = useState(false);
  const [miss, setMiss] = useState<string | null>(null);
  const [flight, setFlight] = useState<{ x: number; y: number; dx: number; dy: number } | null>(null);
  const [bossEnd, setBossEnd] = useState<number | null>(null);
  const [bossOver, setBossOver] = useState(false);
  const [now, setNow] = useState(0);
  const [passage, setPassage] = useState<number | null>(null);
  const counter = useRef<HTMLButtonElement>(null);
  const stage = useRef<HTMLElement>(null);
  const restart = useRef<HTMLDialogElement>(null);
  const panelHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => { setSave(readGarde()); setReady(true); }, []);

  useEffect(() => {
    if (!bossEnd) return;
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, [bossEnd]);

  useEffect(() => {
    if (bossEnd && now >= bossEnd && !bossOver) {
      setBossOver(true);
      setPlay(null);
    }
  }, [now, bossEnd, bossOver]);

  const solved = save.progress.solved;
  const currentLevel = [1, 2, 3, 4, 5, 6].find(level => !isLevelDone(level, solved)) ?? 7;
  const dossier = play ? byId[play.id] : undefined;
  const debrief = save.progress.debrief;
  const showDebrief = Boolean(debrief && !play);
  const level = dossier?.level ?? debrief ?? Math.min(currentLevel, 6);
  const next = currentLevel <= 6 ? pickNext(currentLevel, save) : undefined;
  const credits = Object.keys(solved).length;
  const displayedCredits = credits - (flight ? 1 : 0);
  const unlocked = useMemo(() => unlockedNodes(solved), [solved]);
  const levelDoors = allDoors.filter(door => door.mission === level);
  const levelEarned = levelDoors.filter(door => solved[door.id]).length;
  const remaining = bossEnd ? Math.max(0, bossEnd - now) : bossMinutes * 60000;
  const clock = `${Math.floor(remaining / 60000)}:${String(Math.floor(remaining / 1000) % 60).padStart(2, '0')}`;
  const idle = !play && !showDebrief && !bossOver && Boolean(next);
  const panelOpen = Boolean(play || showDebrief || bossOver || idle);

  useEffect(() => { panelHeading.current?.focus({ preventScroll: true }); }, [play?.id, play?.phase, play?.door, showDebrief, bossOver]);

  function persist(update: (previous: GardeSave) => GardeSave) {
    setSave(previous => {
      const value = update(previous);
      saveGarde(value);
      return value;
    });
  }

  function start() {
    if (!ready || !next) return;
    if (save.attempts === 0) persist(previous => ({ ...previous, attempts: 1 }));
    if (next.level === 6 && !bossEnd) {
      setNow(Date.now());
      setBossEnd(Date.now() + bossMinutes * 60000);
    }
    setBossOver(false);
    setMapOpen(false);
    const twin = Boolean(next.twin) && (save.seen[next.id] ?? 0) % 2 === 1;
    setPlay({ id: next.id, twin, phase: next.level === 6 ? 'door' : 'read', door: 0, found: [], revealed: false, picked: null, first: null, wrong: null, results: [], fresh: null });
    if (window.matchMedia('(max-width: 900px)').matches) requestAnimationFrame(() => stage.current?.scrollIntoView({ block: 'start' }));
  }

  function award(key: string, item: Dossier, helped: boolean) {
    persist(previous => ({ ...previous, progress: { ...previous.progress, solved: { ...previous.progress.solved, [key]: helped || (previous.seen[item.id] ?? 0) > 0 ? 'avec aide' : 'spontanée' } } }));
    const goal = counter.current?.getBoundingClientRect();
    const visible = stage.current?.getBoundingClientRect();
    if (!goal?.width || !visible?.width || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const x = visible.left + visible.width * .55;
    const y = Math.max(72, Math.min(window.innerHeight - 40, visible.top + visible.height * .6));
    setFlight({ x, y, dx: goal.left + goal.width / 2 - x, dy: goal.top + goal.height / 2 - y });
  }

  function stamp() {
    if (!play || !dossier || play.picked === null) return;
    const door = dossier.doors[play.door];
    const key = doorKey(dossier, play.door);
    if (play.picked !== door.answer) {
      // Première erreur : seconde chance avec un indice. Deuxième erreur : corrigé complet.
      if (play.first === null) setPlay({ ...play, first: play.picked, picked: null });
      else setPlay({ ...play, wrong: play.picked, picked: door.answer });
      return;
    }
    let result: Result = 'ko';
    if (play.wrong === null) {
      result = solved[key] ? 'known' : 'ok';
      if (result === 'ok') award(key, dossier, play.first !== null);
    }
    const resultsSoFar = [...play.results, result];
    if (play.door + 1 < dossier.doors.length) {
      setPlay({ ...play, door: play.door + 1, picked: null, first: null, wrong: null, results: resultsSoFar });
      return;
    }
    const errors = resultsSoFar.includes('ko');
    const fresh = result === 'ok' && !unlocked.has(dossier.map) ? dossier.map : null;
    persist(previous => {
      const deferred = { ...previous.deferred };
      if (errors && dossier.level < 6) deferred[dossier.id] = previous.turn + 3;
      else delete deferred[dossier.id];
      const value: GardeSave = { ...previous, turn: previous.turn + 1, seen: { ...previous.seen, [dossier.id]: (previous.seen[dossier.id] ?? 0) + 1 }, deferred };
      if (isLevelDone(dossier.level, value.progress.solved)) value.progress = { ...value.progress, debrief: dossier.level };
      return value;
    });
    setPlay({ ...play, phase: 'verdict', picked: null, first: null, wrong: null, results: resultsSoFar, fresh });
  }

  function continueAfterVerdict() {
    setPlay(null);
    if (debrief) {
      if (debrief === 6) setBossEnd(null);
      return;
    }
    start();
  }

  function leaveDebrief() {
    persist(previous => ({ ...previous, progress: { ...previous.progress, debrief: undefined } }));
    if (currentLevel <= 6) {
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPassage(currentLevel);
      start();
    }
    else setResults(true);
  }

  function restartNight() {
    setBossEnd(null);
    setBossOver(false);
    setNow(Date.now());
    setBossEnd(Date.now() + bossMinutes * 60000);
    if (next) {
      const twin = false;
      setPlay({ id: next.id, twin, phase: 'door', door: 0, found: [], revealed: false, picked: null, first: null, wrong: null, results: [], fresh: null });
    }
  }

  const person = dossier ? (play!.twin ? (dossier.researcher + 4) % researchers.length : dossier.researcher) : (next?.researcher ?? 0);
  const errors = play?.results.includes('ko');
  const mood: Mood = !play ? 'neutral' : play.phase === 'verdict' ? (errors ? 'puzzled' : 'relieved') : play.wrong !== null || play.first !== null ? 'puzzled' : 'neutral';
  const segments = dossier ? parse(play!.twin && dossier.twin ? dossier.twin : dossier.text) : [];
  const clues = segments.filter(segment => segment.clue).length;
  const allFound = play ? play.revealed || play.found.length === clues : false;
  const bubble = !play ? (level === 6 ? 'Il est 3 h. Les dossiers s’empilent : huit minutes pour tout orienter !' : bossOver ? '' : 'Bonsoir ! Tu as un moment pour mon étude ?')
    : play.phase === 'read' ? 'Voici mon protocole. Qu’est-ce qui décide du test ?'
    : play.phase === 'verdict' ? (errors ? 'Merci. Je reviendrai avec un dossier proche pour vérifier.' : 'Parfait, je lance l’analyse !')
    : play.wrong !== null ? 'Aïe… le Relecteur 2 a des remarques.' : play.first !== null ? 'Hmm, tu es sûr ? Relis bien mon protocole.' : doorQuestion(dossier!.doors[play.door]);

  function renderText() {
    let clueIndex = -1;
    return segments.map((segment, s) => {
      if (segment.clue) {
        clueIndex += 1;
        const index = clueIndex;
        const lit = play!.found.includes(index) || play!.revealed || (play!.phase !== 'read' && level < 6);
        if (play!.phase !== 'read') return <mark key={s} className={lit ? styles.clueFound : styles.cluePlain}>{segment.text}</mark>;
        const mark = () => !lit && setPlay({ ...play!, found: [...play!.found, index] });
        return <span key={s} role="button" tabIndex={0} className={`${styles.clue} ${lit ? styles.clueFound : ''}`} aria-pressed={lit}
          onClick={mark} onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); mark(); } }}>{segment.text}</span>;
      }
      if (play!.phase !== 'read') return <Fragment key={s}>{segment.text}</Fragment>;
      return segment.text.split(/(\s+)/).map((word, w) => word.trim() ? <span key={`${s}-${w}`} className={`${styles.word} ${miss === `${s}-${w}` ? styles.miss : ''}`}
        onClick={() => { setMiss(`${s}-${w}`); window.setTimeout(() => setMiss(value => value === `${s}-${w}` ? null : value), 1200); }}>{word}</span> : word);
    });
  }

  const doorTrack = dossier && <ol className={styles.doorTrack} aria-label="Portes du dossier">
    {dossier.doors.map((door, index) => {
      const result = play!.results[index];
      const state = result === 'ko' ? styles.doorKo : result ? styles.doorOk : index === play!.door && play!.phase === 'door' ? styles.doorCurrent : '';
      return <li key={index} className={state} title={doorQuestion(door)}><span>{result === 'ko' ? '✗' : result ? '✓' : index + 1}</span></li>;
    })}
  </ol>;

  return <main className={`shell ${styles.shell}`}>
    <GameObjective missions={6} missionLabel="Étapes" total={gardeTotal}
      goal={`Traite les dossiers des 5 niveaux, survis à la nuit de garde et récolte les ${gardeTotal} stéthoscopes.`}
      rule={<>Chaque dossier s’ouvre porte par porte. Chaque <strong>tampon validé</strong> rapporte <strong>1 stéthoscope</strong>. En cas d’erreur, le Relecteur 2 te laisse une seconde chance ; après deux erreurs, il donne le corrigé et le dossier revient plus tard.</>}/>
    <GameHeader title={`UE3 - ${gardeTitle}`}>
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
          <div className="eyebrow">{currentLevel > 6 && !play && !showDebrief ? 'GARDE TERMINÉE' : level === 6 ? 'BOSS FINAL' : `NIVEAU 0${level} / 05`}</div>
          <h2>{currentLevel > 6 && !play && !showDebrief ? gardeTitle : levels[level - 1].title}</h2>
          <div className="zone-pill"><i/> {levels[level - 1].decor} · {levels[level - 1].time}</div>
          <p className="mission-count">{levelEarned} / {levelDoors.length} stéthoscopes pour {level === 6 ? 'la nuit de garde' : 'ce niveau'}</p>
          <p className="guidance">{showDebrief ? 'Niveau réussi. Ton bilan est disponible.' : guidance[level - 1]}</p>
          <button className="primary" disabled={!ready} onClick={() => {
            if (play || showDebrief || bossOver) panelHeading.current?.focus();
            else if (next) start();
            else setResults(true);
          }}>{play ? 'Retour au dossier' : showDebrief ? 'Voir le bilan du niveau' : bossOver ? 'Voir la fin de la garde' : next ? (next.level === 6 ? `Commencer la nuit (${bossMinutes} min)` : 'Ouvrir le dossier suivant') : 'Voir le bilan'}</button>
        </section>

        <section className="route-card" aria-labelledby="garde-route">
          <div className="route-head"><h3 id="garde-route">Les 6 étapes</h3><span>{credits} / {gardeTotal} stéthoscopes</span></div>
          <progress value={credits} max={gardeTotal} aria-label="Stéthoscopes du parcours"/>
          <ol className="mission-track">{levels.map((item, index) => {
            const doors = allDoors.filter(door => door.mission === index + 1);
            const done = doors.filter(door => solved[door.id]).length;
            const complete = done === doors.length;
            const active = !complete && level === index + 1;
            return <li key={item.title} className={complete ? 'complete' : active ? 'active' : 'locked'} aria-current={active ? 'step' : undefined}>
              <span className="mission-badge">{complete ? '✓' : index === 5 ? '★' : index + 1}</span>
              <div><strong>{index === 5 ? `Boss · ${item.title}` : item.title}</strong><small>{complete ? 'Accompli' : active ? 'En cours' : index + 1 < currentLevel ? 'Ouvert' : 'Verrouillé'} · {done}/{doors.length}</small></div>
            </li>;
          })}</ol>
          <p>Chaque tampon validé rapporte un stéthoscope, avec une seconde chance en cas d’erreur.</p>
        </section>
      </aside>

      <div className="visual-column">
        <section ref={stage} className={`stage ${styles.stage}`} aria-label="Bureau de garde">
          <div className={styles.toolbar}>
            <h2>{mapOpen ? 'Carte des tests' : `${levels[level - 1].decor} · ${levels[level - 1].time}`}</h2>
            <div className={styles.controls}>
              {bossEnd && !bossOver && <span className={`${styles.timer} ${remaining < 60000 ? styles.timerLow : ''}`} role="timer" aria-label={`Temps restant ${clock}`}>⏱ {clock}</span>}
              {mapOpen && <button type="button" className="control" onClick={() => window.print()}>Imprimer la fiche récap</button>}
              <button type="button" className="control" onClick={() => setMapOpen(value => !value)}>{mapOpen ? 'Retour au bureau' : `Carte des tests · ${unlocked.size}/${mapLeafCount}`}</button>
            </div>
          </div>
          <div className={styles.drawing}>
            {passage && <div key={passage} className={styles.passage} aria-hidden="true" onAnimationEnd={event => { if (event.target === event.currentTarget) setPassage(null); }}>
              <div className={styles.doorFrame}>
                <span className={`${styles.leaf} ${styles.leafLeft}`}><i/></span>
                <span className={`${styles.leaf} ${styles.leafRight}`}><i/></span>
                <b className={styles.doorPlate}>{levels[passage - 1].decor}<small>{passage === 6 ? 'Boss final' : `Niveau ${passage}`} · {levels[passage - 1].time}</small></b>
              </div>
            </div>}
            {mapOpen ? <div className={styles.printMap}><h2 className={styles.printTitle}>UE3 · Carte des tests · formaScience</h2><TestMap unlocked={unlocked} fresh={play?.fresh}/></div>
              : <Desk level={level}>
                <figure className={styles.visitor}>
                  <Researcher index={person} mood={mood}/>
                  <figcaption><strong>{researchers[person].name}</strong><span>{researchers[person].role}</span></figcaption>
                  {bubble && <p className={styles.bubble} aria-live="polite">{bubble}</p>}
                </figure>
                {dossier && play ? <article className={styles.folder} aria-label={`Dossier : ${dossier.title}`}>
                  <span className={styles.folderTab}>Protocole n° {dossiers.indexOf(dossier) + 1}</span>
                  <div className={styles.sheet}>
                    <PaperClip/>
                    <header className={styles.sheetHead}><span>URC · CHU de Formaville</span><span>{level === 6 ? `Garde · dossier ${levelDossiers(6).filter(item => isDone(item, solved)).length + 1}/12` : `Niveau ${level}`}</span></header>
                    <p className={styles.requester}>Demande de {researchers[person].name}, {researchers[person].role.toLowerCase()}</p>
                    {dossier.pair && <span className={styles.pair}>Dossier jumeau</span>}
                    <p className={styles.protocol}>{renderText()}</p>
                    <div className={styles.stamps} aria-label="Tampons apposés">
                      {play.results.map((result, index) => <span key={index} className={`${styles.stamp} ${result === 'ko' ? styles.stampKo : ''} ${index === dossier.doors.length - 1 ? styles.stampFinal : ''}`}
                        style={{ '--tilt': `${((index * 37) % 9) - 4}deg` } as React.CSSProperties}>{doorStamp(dossier.doors[index])}</span>)}
                    </div>
                    {play.wrong !== null && <span className={styles.reviewerStamp} aria-hidden="true">Relecteur 2</span>}
                  </div>
                </article> : <button type="button" className={`${styles.folder} ${styles.closedFolder}`} disabled={!next || !ready || bossOver} onClick={start}>
                  <span className={styles.folderTab}>{next ? `Protocole n° ${dossiers.indexOf(next) + 1}` : 'Garde terminée'}</span>
                  <span className={styles.flap}>
                    <span className={styles.flapSticker}><small>URC · CHU de Formaville</small><strong>{next ? `Protocole n° ${dossiers.indexOf(next) + 1}` : 'Garde terminée'}</strong><small>{next ? `Demande de ${researchers[next.researcher].name}` : ''}</small></span>
                    <span className={styles.closedLabel}>{next ? (next.level === 6 ? 'Commencer la nuit de garde' : 'Ouvrir le dossier') : 'Tous les dossiers sont traités'}</span>
                  </span>
                </button>}
              </Desk>}
          </div>
        </section>
      </div>

      {idle && next && <section className="quiz-panel quiz-dialog" aria-labelledby="garde-panel">
        <div className="dialog-head"><div className="eyebrow">{next.level === 6 ? 'Boss final' : `Niveau ${next.level}`} · Nouveau dossier</div></div>
        <h2 id="garde-panel" ref={panelHeading} tabIndex={-1}>{next.level === 6 ? 'La nuit de garde commence' : 'Un dossier t’attend sur le bureau'}</h2>
        <p className={styles.panelText}>{researchers[next.researcher].name}, {researchers[next.researcher].role.toLowerCase()}, a déposé le protocole n° {dossiers.indexOf(next) + 1}. {next.level === 6 ? `Tu as ${bossMinutes} minutes pour orienter les 12 dossiers.` : 'Lis-le, surligne les indices, puis franchis les portes une à une jusqu’au bon test.'}</p>
        <button className="primary" type="button" disabled={!ready} onClick={start}>{next.level === 6 ? `Commencer la nuit (${bossMinutes} min)` : 'Ouvrir le dossier'} →</button>
      </section>}

      {play && dossier && play.phase === 'read' && <section className="quiz-panel quiz-dialog" aria-labelledby="garde-panel">
        <div className="dialog-head"><div className="eyebrow">Niveau {level} · Lecture du dossier</div></div>
        <h2 id="garde-panel" ref={panelHeading} tabIndex={-1}>Surligne les mots qui décident du test</h2>
        <p className={styles.panelText}>Clique sur les mots du dossier qui orientent le choix du test, comme au surligneur sur ta copie de CC.</p>
        <p className={styles.found}><span className={styles.marker}/> {play.revealed ? clues : play.found.length} / {clues} indices trouvés</p>
        <p className={styles.panelText}>Un mot décisif se surligne en jaune et s’ajoute à la liste. Un mot sans importance pour le choix du test reste blanc, avec la mention « pas décisif ».</p>
        {(play.found.length > 0 || play.revealed) && <ul className={styles.clueList}>
          {segments.filter(segment => segment.clue).map((segment, index) => (play.revealed || play.found.includes(index)) && <li key={index}>✓ {segment.text}</li>)}
        </ul>}
        <div className="correction-tools">
          {!allFound && <button className="control" type="button" onClick={() => setPlay({ ...play, revealed: true })}>Révéler les indices</button>}
        </div>
        <small className={styles.note}>La lecture ne rapporte pas de stéthoscope. Chaque porte franchie en rapporte un, avec une seconde chance en cas d’erreur.</small>
        <button className="primary" type="button" disabled={!allFound} onClick={() => setPlay({ ...play, phase: 'door' })}>Ouvrir la porte 1 →</button>
      </section>}

      {play && dossier && play.phase === 'door' && (() => {
        const door = dossier.doors[play.door];
        const options = doorOptions(door);
        const reviewing = play.wrong !== null;
        return <section className="quiz-panel quiz-dialog" aria-labelledby="garde-panel">
          <div className="dialog-head"><div className="eyebrow">{level === 6 ? 'Nuit de garde' : `Niveau ${level}`} · Porte {play.door + 1} sur {dossier.doors.length}</div></div>
          {doorTrack}
          <h2 id="garde-panel" ref={panelHeading} tabIndex={-1}>{doorQuestion(door)}</h2>
          <form onSubmit={event => { event.preventDefault(); stamp(); }}>
            <fieldset disabled={reviewing} aria-label="Propositions">
              {order(dossier, play.door).map(index => <label key={index} className={reviewing ? (index === door.answer ? 'answer-true' : index === play.wrong || index === play.first ? 'answer-false' : '') : index === play.first ? `answer-false ${styles.struck}` : play.picked === index ? 'chosen' : ''}>
                <input type="radio" name="door" checked={play.picked === index} disabled={index === play.first} onChange={() => setPlay({ ...play, picked: index })}/>
                <span>{options[index]}</span>{reviewing && index === door.answer && <b className="verdict">Bon tampon</b>}
              </label>)}
            </fieldset>
            {play.first !== null && !reviewing && <section className={`${styles.reviewer} ${styles.warning}`} aria-live="assertive">
              <div className={styles.reviewerHead}><span className={styles.reviewerSeal}>R2</span><div><strong>Relecteur 2 · seconde chance</strong><span>Ce tampon ne convient pas. Tu peux encore gagner le stéthoscope.</span></div></div>
              <p><b>Tu as tamponné « {options[play.first]} ».</b> {optionNote(door, play.first) || 'Ce n’est pas ce que décrit le protocole.'}</p>
              <p>Relis les mots surlignés du dossier, puis choisis un autre tampon.</p>
              <p className={styles.fiche}>Au besoin : {fiches[dossier.topic - 1]}</p>
            </section>}
            {reviewing && <section className={styles.reviewer} aria-live="assertive">
              <div className={styles.reviewerHead}><span className={styles.reviewerSeal}>R2</span><div><strong>Relecteur 2</strong><span>Porte {play.door + 1} mal franchie : {doorQuestion(door).toLowerCase()}</span></div></div>
              <p><b>Tu as tamponné « {options[play.wrong!]} ».</b> {optionNote(door, play.wrong!)}</p>
              <p><b>Pourquoi :</b> {door.why}</p>
              <p className={styles.fiche}>À revoir : {fiches[dossier.topic - 1]}</p>
            </section>}
            <button className="primary" type="submit" disabled={play.picked === null}>{reviewing ? 'Apposer le bon tampon et continuer' : play.first !== null ? 'Tamponner (seconde chance)' : 'Tamponner'}</button>
          </form>
        </section>;
      })()}

      {play && dossier && play.phase === 'verdict' && <section className={`quiz-panel quiz-dialog ${styles.verdict}`} aria-labelledby="garde-panel">
        <div className="dialog-head"><div className="eyebrow">Verdict · Protocole n° {dossiers.indexOf(dossier) + 1}</div></div>
        {doorTrack}
        <h2 id="garde-panel" ref={panelHeading} tabIndex={-1}>{errors ? 'Test trouvé, avec l’aide du Relecteur 2' : 'Dossier validé !'}</h2>
        <span className={styles.verdictStamp}>{dossier.test}</span>
        <div className="quiz-reward"><Stethoscope size={28}/><div>
          <strong>{play.results.filter(result => result === 'ok').length} stéthoscope{play.results.filter(result => result === 'ok').length > 1 ? 's' : ''} gagné{play.results.filter(result => result === 'ok').length > 1 ? 's' : ''} sur ce dossier</strong>
          <p>{play.results.filter(result => result === 'ok' || result === 'known').length} / {dossier.doors.length} portes franchies sans corrigé</p>
          <small>{credits} / {gardeTotal} au total</small>
        </div></div>
        {dossier.trap && <div className={styles.trap}><strong>Piège travaillé{dossier.source ? ` · ${dossier.source}` : ''}</strong><p>{dossier.trap}</p></div>}
        {play.fresh && <p className={styles.pin}>📌 Nouvelle branche épinglée sur la carte des tests.</p>}
        {errors && level < 6 && <p className={styles.note}>Ce dossier reviendra dans deux manches, avec un autre habillage clinique, pour regagner les stéthoscopes manqués.</p>}
        <button className="primary" type="button" onClick={continueAfterVerdict}>{debrief ? (debrief === 6 ? 'Voir la fin de la garde' : 'Voir le bilan du niveau') : 'Dossier suivant →'}</button>
      </section>}

      {showDebrief && <section className="mission-debrief quiz-panel" aria-labelledby="garde-debrief">
        <div className="debrief-award"><Stethoscope size={34}/></div>
        <p className="eyebrow">{debrief === 6 ? 'Boss final' : `Niveau ${debrief} sur 5`}</p>
        <h2 id="garde-debrief" ref={panelHeading} tabIndex={-1}>{debrief === 6 ? 'Nuit de garde réussie !' : 'Niveau réussi !'}</h2>
        <p className="debrief-mission">{levels[debrief! - 1].title}</p>
        <div className="debrief-score"><strong>{levelEarned}</strong><span>stéthoscopes gagnés<br/>dans {debrief === 6 ? 'la nuit de garde' : 'ce niveau'}</span></div>
        <p className="debrief-total">{credits} / {gardeTotal} stéthoscopes au total</p>
        <div className="debrief-location"><strong>À retenir</strong><p>{levels[debrief! - 1].summary}</p></div>
        {currentLevel <= 6 ? <div className="debrief-unlock">
          <span className="eyebrow">{currentLevel === 6 ? 'Boss final débloqué' : `Niveau ${currentLevel} débloqué`}</span>
          <strong>{levels[currentLevel - 1].title}</strong>
          <span>Destination · {levels[currentLevel - 1].decor}</span>
        </div> : <div className="debrief-unlock"><strong>Garde terminée ! Ta carte des tests est complète : imprime-la.</strong></div>}
        <button className="primary" onClick={leaveDebrief}>{currentLevel <= 6 ? `🚪 Pousser la porte : ${levels[currentLevel - 1].decor}` : 'Voir le bilan final'}</button>
      </section>}

      {bossOver && !play && <section className="mission-debrief quiz-panel" aria-labelledby="garde-night">
        <div className="debrief-award"><Stethoscope size={34}/></div>
        <p className="eyebrow">Boss final · 3 h</p>
        <h2 id="garde-night" ref={panelHeading} tabIndex={-1}>Fin de la nuit de garde</h2>
        <p className="debrief-mission">Le temps est écoulé.</p>
        <div className="debrief-score"><strong>{levelEarned}</strong><span>stéthoscopes sur {levelDoors.length}<br/>pour la nuit de garde</span></div>
        <p className="debrief-total">{levelDossiers(6).filter(item => isDone(item, solved)).length} / 12 dossiers entièrement validés</p>
        <div className="debrief-location"><strong>Pour la prochaine garde</strong><p>Les dossiers déjà validés ne reviennent pas. Une nouvelle nuit te redonne {bossMinutes} minutes pour les autres.</p></div>
        <button className="primary" onClick={restartNight}>Reprendre une nuit de garde</button>
      </section>}
    </div>

    {flight && <div className="stethoscope-flight" style={{ left: flight.x, top: flight.y, '--flight-x': `${flight.dx}px`, '--flight-y': `${flight.dy}px` } as React.CSSProperties}
      aria-hidden="true" onAnimationEnd={() => setFlight(null)}><Stethoscope size={38}/></div>}
    {results && <Results progress={save.progress} questionBank={allDoors as unknown as Question[]} missionTitles={levelTitles} onClose={() => setResults(false)}/>}
    <dialog ref={restart} className="quiz-dialog restart-dialog" aria-labelledby="garde-restart">
      <h2 id="garde-restart">Recommencer {gardeTitle} ?</h2>
      <p>La progression de cette partie sera remise à zéro et une tentative sera ajoutée.</p>
      <div className="restart-actions"><button type="button" className="control" onClick={() => restart.current?.close()}>Annuler</button>
        <button type="button" className="primary" onClick={() => {
          restart.current?.close();
          setFlight(null);
          setPlay(null);
          setBossEnd(null);
          setBossOver(false);
          setMapOpen(false);
          persist(previous => ({ progress: { solved: {}, assistance: {} }, attempts: previous.attempts + 1, seen: {}, deferred: {}, turn: 0 }));
        }}>Recommencer</button>
      </div>
    </dialog>
  </main>;
}
