'use client';

import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { GameHeader } from '../game-header';
import { GameObjective } from '../game-objective';
import { Results, Stethoscope, type Progress, type Question } from '../quiz';
import {
  allDoors, bonusTotal, bossMinutes, doorOptions, doorQuestion, doorStamp, dossiers, fiches, gardeTitle, gardeTotal,
  levels, levelTitles, nightSize, optionNote, researchers, type Dossier, type MapNode,
} from './dossiers';
import { readGarde, saveGarde, type GardeSave } from './progress';
import { Corridor, Desk, Highlighters, PaperClip, Pictogram, plaques, serviceColors, Researcher, TestMap, mapLeafCount, type DoorState, type Mood } from './visual';
import styles from './garde.module.css';

type Result = 'ok' | 'ko' | 'auto';

// Étapes évidentes dans un bureau (même réponse pour ses 4 dossiers) : déjà tamponnées à l’ouverture.
const autoKinds = ['but', 'param', 'compare'];
function autoCount(dossier: Dossier) {
  if (dossier.level > 5) return 0;
  const peers = dossiers.filter(item => item.level === dossier.level);
  let count = 0;
  for (const door of dossier.doors) {
    if (!autoKinds.includes(door.kind)) break;
    const same = peers.every(item => item.doors.some(other => other.kind === door.kind && other.answer === door.answer));
    if (!same) break;
    count += 1;
  }
  return count;
}
type Play = {
  id: string; twin: boolean; phase: 'read' | 'door' | 'verdict'; door: number;
  found: number[]; revealed: boolean; picked: number | null; first: number | null; wrong: number | null; results: Result[];
  fresh: MapNode | null; earned: boolean; helped: boolean; flash?: string | null; rescue?: boolean | null; retry?: boolean;
};

const empty: GardeSave = { progress: { solved: {}, assistance: {} }, attempts: 0, seen: {}, deferred: {}, turn: 0, mapped: [], best: 0, bonus: [] };
const byId = Object.fromEntries(dossiers.map(dossier => [dossier.id, dossier])) as Record<string, Dossier>;
const levelDossiers = (level: number) => dossiers.filter(dossier => dossier.level === level);
const isLevelDone = (level: number, solved: Progress['solved']) => levelDossiers(level).every(dossier => solved[dossier.id]);

const isDone = (save: GardeSave, id: string) => Boolean(save.progress.solved[id]) || save.bonus.includes(id);

function pickNext(level: number, save: GardeSave) {
  const pending = levelDossiers(level).filter(dossier => !isDone(save, dossier.id));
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

function shuffle<T>(items: T[]) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const guidance = [
  'Repère s’il s’agit d’une proportion, puis vérifie les effectifs : n·p > 5, ou les paires discordantes.',
  'Compte les sujets : n > 30, ou Student avec normalité. Mêmes sujets ? Travaille sur les différences.',
  'Liaison ou accord ? Une forte corrélation ne prouve pas que deux mesures concordent.',
  'Un délai, des censures : estime avec Kaplan-Meier, compare avec le log-rank, ajuste avec Cox.',
  'Une loi a priori, des données, une loi a posteriori : Bêta(a + s, b + t).',
  'Chaque dossier porte sur un test qui manque encore à ta carte. Réussis-le sans corrigé pour gagner un stéthoscope bonus.',
];

export default function GardeGame() {
  const [save, setSave] = useState<GardeSave>(empty);
  const [ready, setReady] = useState(false);
  const [view, setView] = useState<'corridor' | 'office'>('corridor');
  const [room, setRoom] = useState(1);
  const [play, setPlay] = useState<Play | null>(null);
  const [mapOpen, setMapOpen] = useState(false);
  const [results, setResults] = useState(false);
  const [miss, setMiss] = useState<string | null>(null);
  const [flight, setFlight] = useState<{ x: number; y: number; dx: number; dy: number } | null>(null);
  const [night, setNight] = useState<{ queue: string[]; index: number; validated: number; end: number | null; over: boolean } | null>(null);
  const [now, setNow] = useState(0);
  const [passage, setPassage] = useState<number | null>(null);
  const counter = useRef<HTMLButtonElement>(null);
  const stage = useRef<HTMLElement>(null);
  const restart = useRef<HTMLDialogElement>(null);
  const panelHeading = useRef<HTMLHeadingElement>(null);

  useEffect(() => { setSave(readGarde()); setReady(true); }, []);

  useEffect(() => {
    if (!night?.end || night.over) return;
    const timer = window.setInterval(() => setNow(Date.now()), 250);
    return () => window.clearInterval(timer);
  }, [night?.end, night?.over]);

  useEffect(() => {
    if (night?.end && !night.over && now >= night.end) finishNight(night.validated);
  });

  const solved = save.progress.solved;
  const currentLevel = [1, 2, 3, 4, 5].find(level => !isLevelDone(level, solved)) ?? 6;
  const dossier = play ? byId[play.id] : undefined;
  const debrief = save.progress.debrief;
  const showDebrief = Boolean(debrief && !play && view === 'office');
  const level = view === 'corridor' ? Math.min(currentLevel, 6) : room;
  const inNight = false;
  const next = view === 'office' ? pickNext(room, save) : undefined;
  const bonusEarned = save.bonus.length;
  const bonusDone = bonusEarned >= bonusTotal;
  const nightNext = inNight && night && !night.over && night.end && night.index < night.queue.length ? byId[night.queue[night.index]] : undefined;
  const credits = Object.keys(solved).length;
  const displayedCredits = credits - (flight ? 1 : 0);
  const unlocked = useMemo(() => new Set([...dossiers.filter(item => isDone(save, item.id)).map(item => item.map), ...save.mapped] as MapNode[]), [solved, save.mapped, save.bonus]);
  const nextRetry = Boolean(next && (save.seen[next.id] ?? 0) > 0);
  const toRedo = levelDossiers(room).filter(item => !isDone(save, item.id) && (save.seen[item.id] ?? 0) > 0).length;
  const levelEarned = level <= 5 ? levelDossiers(level).filter(item => solved[item.id]).length : bonusEarned;
  const remaining = night?.end ? Math.max(0, night.end - now) : bossMinutes * 60000;
  const clock = `${Math.floor(remaining / 60000)}:${String(Math.floor(remaining / 1000) % 60).padStart(2, '0')}`;
  const idle = view === 'office' && !play && !showDebrief && Boolean(next);
  const nightOver = inNight && !play && Boolean(night?.over);
  const panelOpen = view === 'office' && Boolean(play || showDebrief || idle || nightOver);
  const doorStates: DoorState[] = [1, 2, 3, 4, 5, 6].map(item => item === 6 ? (currentLevel < 6 ? 'locked' : bonusDone ? 'done' : 'current')
    : isLevelDone(item, solved) ? 'done' : item === currentLevel ? 'current' : 'locked');
  const earnedByLevel = [1, 2, 3, 4, 5].map(item => levelDossiers(item).filter(entry => solved[entry.id]).length).concat(bonusEarned);

  useEffect(() => { panelHeading.current?.focus({ preventScroll: true }); }, [play?.id, play?.phase, play?.door, showDebrief, nightOver, view]);

  function persist(update: (previous: GardeSave) => GardeSave) {
    setSave(previous => {
      const value = update(previous);
      saveGarde(value);
      return value;
    });
  }

  function enter(target: number) {
    if (!ready) return;
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPassage(target);
    setRoom(target);
    setView('office');
    setMapOpen(false);
    setPlay(null);
    if (target === 6) setNight(null);
    if (save.attempts === 0) persist(previous => ({ ...previous, attempts: 1 }));
    if (window.matchMedia('(max-width: 900px)').matches) requestAnimationFrame(() => stage.current?.scrollIntoView({ block: 'start' }));
  }

  function backToCorridor() {
    setPlay(null);
    setNight(null);
    setMapOpen(false);
    setView('corridor');
  }

  function openDossier(item: Dossier) {
    const twin = Boolean(item.twin) && (save.seen[item.id] ?? 0) % 2 === 1;
    setMapOpen(false);
    setPlay({ id: item.id, twin, phase: 'read', door: 0, found: [], revealed: false, picked: null, first: null, wrong: null, results: [], fresh: null, earned: false, helped: false, retry: (save.seen[item.id] ?? 0) > 0 });
  }

  function startNight() {
    const queue = shuffle(levelDossiers(6).map(item => item.id)).slice(0, nightSize);
    setNow(Date.now());
    setNight({ queue, index: 0, validated: 0, end: Date.now() + bossMinutes * 60000, over: false });
    openDossier(byId[queue[0]]);
  }

  function finishNight(validated: number) {
    setNight(previous => previous && { ...previous, over: true });
    setPlay(null);
    persist(previous => ({ ...previous, best: Math.max(previous.best, validated) }));
  }

  function flyStethoscope() {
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
    if (play.picked !== door.answer) {
      // Première erreur : seconde chance avec un indice. Deuxième erreur : corrigé complet.
      if (play.first === null) setPlay({ ...play, first: play.picked, picked: null, helped: true });
      else setPlay({ ...play, wrong: play.picked, picked: door.answer });
      return;
    }
    const resultsSoFar: Result[] = [...play.results, play.wrong === null ? 'ok' : 'ko'];
    if (play.door + 1 < dossier.doors.length) {
      setPlay({ ...play, door: play.door + 1, picked: null, first: null, wrong: null, results: resultsSoFar, flash: `✓ Étape ${play.door + 1} validée : tampon « ${doorStamp(door)} » apposé sur le dossier. Place à l’étape ${play.door + 2}.` });
      return;
    }
    const clean = !resultsSoFar.includes('ko');
    const earned = clean && !isDone(save, dossier.id);
    const fresh = earned && !unlocked.has(dossier.map) ? dossier.map : null;
    if (earned) flyStethoscope();
    persist(previous => {
      const value: GardeSave = { ...previous, turn: previous.turn + 1, seen: { ...previous.seen, [dossier.id]: (previous.seen[dossier.id] ?? 0) + 1 } };
      {
        const deferred = { ...previous.deferred };
        if (clean) delete deferred[dossier.id];
        else deferred[dossier.id] = previous.turn + 3;
        value.deferred = deferred;
        if (earned && dossier.level === 6) value.bonus = [...previous.bonus, dossier.id];
        else if (earned) {
          value.progress = { ...previous.progress, solved: { ...previous.progress.solved, [dossier.id]: (previous.seen[dossier.id] ?? 0) > 0 || play.helped ? 'avec aide' : 'spontanée' } };
          if (isLevelDone(dossier.level, value.progress.solved)) value.progress.debrief = dossier.level;
        }
      }
      return value;
    });
    setPlay({ ...play, phase: 'verdict', picked: null, first: null, wrong: null, results: resultsSoFar, fresh, earned });
  }

  // Question de rattrapage Vrai/Faux : regagner le stéthoscope après un corrigé.
  function rescueStatement() {
    if (!dossier || !play) return null;
    const index = play.results.indexOf('ko');
    if (index < 0) return null;
    const door = dossier.doors[index];
    const options = doorOptions(door);
    if (options.length < 2) return null;
    const seed = [...dossier.id].reduce((sum, char) => sum + char.charCodeAt(0), 0) + (save.seen[dossier.id] ?? 0);
    const truth = seed % 2 === 0;
    const shown = truth ? door.answer : (door.answer + 1 + (seed % (options.length - 1))) % options.length;
    return { index, door, truth, text: `Étape ${index + 1}, « ${doorQuestion(door)} » : pour ce protocole, la bonne réponse est « ${options[shown]} ».` };
  }

  function answerRescue(value: boolean) {
    const statement = rescueStatement();
    if (!play || !dossier || !statement || play.rescue !== undefined && play.rescue !== null) return;
    const right = value === statement.truth;
    if (right && !isDone(save, dossier.id)) {
      flyStethoscope();
      persist(previous => {
        const deferred = { ...previous.deferred };
        delete deferred[dossier.id];
        if (dossier.level === 6) return { ...previous, deferred, bonus: [...previous.bonus, dossier.id] };
        const value: GardeSave = { ...previous, deferred, progress: { ...previous.progress, solved: { ...previous.progress.solved, [dossier.id]: 'avec aide' } } };
        if (isLevelDone(dossier.level, value.progress.solved)) value.progress.debrief = dossier.level;
        return value;
      });
    }
    setPlay({ ...play, rescue: value, earned: right });
  }

  function continueAfterVerdict() {
    setPlay(null);
    if (room === 6 && night) {
      const index = night.index + 1;
      if (index >= night.queue.length) finishNight(night.validated);
      else {
        setNight({ ...night, index });
        openDossier(byId[night.queue[index]]);
      }
      return;
    }
  }

  function leaveDebrief() {
    persist(previous => ({ ...previous, progress: { ...previous.progress, debrief: undefined } }));
    if (currentLevel <= 5 || currentLevel === 6) backToCorridor();
    else setResults(true);
  }

  const person = dossier ? (play!.twin ? (dossier.researcher + 4) % researchers.length : dossier.researcher)
    : (next ?? nightNext ?? levelDossiers(room)[0])?.researcher ?? 0;
  const errors = play?.results.includes('ko');
  const mood: Mood = !play ? 'neutral' : play.phase === 'verdict' ? (errors && !play.earned ? 'puzzled' : 'relieved') : play.wrong !== null || play.first !== null ? 'puzzled' : 'neutral';
  const segments = dossier ? parse(play!.twin && dossier.twin ? dossier.twin : dossier.text) : [];
  const clues = segments.filter(segment => segment.clue).length;
  const allFound = play ? play.revealed || play.found.length === clues : false;
  const bubble = !play ? (room === 6 && !next ? 'Bravo, la carte des tests est complète ! Va te reposer.' : room === 6 && !nextRetry ? 'Il est 3 h. Un dernier dossier avant de dormir ?' : nextRetry ? 'Je reviens avec un dossier proche du précédent, pour vérifier !' : 'Bonsoir ! Tu as un moment pour mon étude ?')
    : play.phase === 'read' ? 'Voici mon protocole. Qu’est-ce qui décide du test ?'
    : play.phase === 'verdict' ? (errors && !play.earned ? 'Merci. Je reviendrai avec un dossier proche pour vérifier.' : 'Parfait, je lance l’analyse !')
    : play.wrong !== null ? 'Aïe… le Relecteur 2 a des remarques.' : play.first !== null ? 'Hmm, tu es sûr ? Relis bien mon protocole.' : doorQuestion(dossier!.doors[play.door]);

  function renderText() {
    let clueIndex = -1;
    return segments.map((segment, s) => {
      if (segment.clue) {
        clueIndex += 1;
        const index = clueIndex;
        const lit = play!.found.includes(index) || play!.revealed || (play!.phase !== 'read' && room < 6);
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

  const doorTrack = dossier && <ol className={styles.doorTrack} aria-label="Étapes du dossier">
    {dossier.doors.map((door, index) => {
      const result = play!.results[index];
      const state = result === 'ko' ? styles.doorKo : result === 'auto' ? styles.doorAuto : result ? styles.doorOk : index === play!.door && play!.phase === 'door' ? styles.doorCurrent : '';
      return <li key={index} className={state} title={doorQuestion(door)}><span>{result === 'ko' ? '✗' : result ? '✓' : index + 1}</span></li>;
    })}
  </ol>;

  const lost = Boolean(play && (play.results.includes('ko') || play.wrong !== null));
  const stake = play && <p className={`${styles.stake} ${lost ? styles.stakeLost : ''}`}>
    <Stethoscope size={20}/>
    <span>{lost ? <><b>Stéthoscope perdu pour ce dossier.</b> Le Relecteur 2 a dû corriger une étape. Finis le dossier : une question Vrai/Faux de rattrapage te permettra de le regagner.</>
      : <><b>1 stéthoscope en jeu.</b> Il est gagné à la fin du dossier si aucune étape n’a besoin du corrigé du Relecteur 2.</>}</span>
  </p>;

  const rescue = play?.phase === 'verdict' && errors ? rescueStatement() : null;
  const rescued = rescue && play.rescue !== undefined && play.rescue !== null;

  const sidebarButton = view === 'corridor'
    ? { label: currentLevel === 6 ? (bonusDone ? 'Voir la carte des tests' : 'Entrer : Chambre de garde') : `Entrer : ${levels[currentLevel - 1].decor}`, action: () => currentLevel === 6 && bonusDone ? setMapOpen(true) : enter(currentLevel) }
    : play || showDebrief || nightOver ? { label: play ? 'Retour au dossier' : showDebrief ? 'Voir le bilan du bureau' : 'Voir la fin de la garde', action: () => panelHeading.current?.focus() }
    : next ? { label: 'Ouvrir le dossier', action: () => openDossier(next) }
    : { label: 'Retourner dans le couloir', action: backToCorridor };

  return <main className={`shell ${styles.shell}`}>
    <GameObjective missions={5} missionLabel="Bureaux" total={gardeTotal}
      goal={`Parcours le couloir du CHU de FormaScience, traite les dossiers des 5 bureaux et récolte les ${gardeTotal} stéthoscopes.`}
      rule={<>Chaque bureau compte 4 dossiers. Chaque <strong>dossier validé</strong> rapporte <strong>1 stéthoscope</strong>. À chaque étape, le Relecteur 2 te laisse une seconde chance ; s’il doit donner le corrigé, le dossier reviendra plus tard. Une fois les 5 bureaux finis, la <strong>chambre de garde</strong> rapporte des stéthoscopes bonus et complète la carte des tests.</>}/>
    <GameHeader title={`UE3 - ${gardeTitle}`}>
      <a className="control games-back" href="/">← Accueil</a>
      <button type="button" className="control restart-button" disabled={!ready || credits === 0 && save.attempts === 0}
        onClick={() => restart.current?.showModal()}>Recommencer</button>
      <button ref={counter} type="button" className="credit-counter stethoscope-counter"
        onClick={() => setResults(true)} aria-label={`Bilan · ${displayedCredits} stéthoscopes`}>
        <Stethoscope size={17}/><strong>{displayedCredits}</strong>{bonusEarned > 0 && <small className={styles.bonusCount}>+{bonusEarned}</small>}
      </button>
    </GameHeader>

    <div className={panelOpen ? 'workspace challenge-open' : 'workspace'}>
      <aside className="sidebar">
        <section className="mission">
          <div className="eyebrow">{view === 'corridor' ? 'COULOIR · CHU DE FORMASCIENCE' : room === 6 ? 'BONUS · CHAMBRE DE GARDE' : `BUREAU 0${room} / 05`}</div>
          <h2>{view === 'corridor' && currentLevel === 6 ? (bonusDone ? 'Carte des tests complète' : 'Tous les bureaux sont traités') : levels[level - 1].title}</h2>
          <div className="zone-pill"><i/> {view === 'corridor' ? 'Couloir · CHU de FormaScience' : `${levels[level - 1].decor} · ${levels[level - 1].time}`}</div>
          <p className="mission-count">{level <= 5 ? `${levelEarned} / 4 stéthoscopes pour ce bureau${view === 'office' && toRedo ? ` · ${toRedo} dossier${toRedo > 1 ? 's' : ''} à reprendre` : ''}` : `${credits} / ${gardeTotal} stéthoscopes + ${bonusEarned} / ${bonusTotal} bonus`}</p>
          <p className="guidance">{view === 'corridor' ? (currentLevel === 6 ? (bonusDone ? 'Bravo ! Tu as tout fini, carte des tests comprise. Imprime-la pour réviser.' : 'Bravo ! Les 5 bureaux sont traités. La chambre de garde, au bout du couloir, rapporte des stéthoscopes bonus et complète la carte des tests.') : 'Avance dans le couloir et pousse la porte du bureau qui s’allume.') : showDebrief ? 'Bureau terminé. Ton bilan est disponible.' : guidance[level - 1]}</p>
          <button className="primary" disabled={!ready} onClick={sidebarButton.action}>{sidebarButton.label}</button>
        </section>

        <section className="route-card" aria-labelledby="garde-route">
          <div className="route-head"><h3 id="garde-route">Les 5 bureaux</h3><span>{credits} / {gardeTotal} stéthoscopes</span></div>
          <progress value={credits} max={gardeTotal} aria-label="Stéthoscopes du parcours"/>
          <ol className="mission-track">{levels.map((item, index) => {
            const boss = index === 5;
            const done = earnedByLevel[index];
            const complete = boss ? bonusDone : done === 4;
            const active = (view === 'office' ? room : currentLevel) === index + 1;
            const open = boss ? currentLevel === 6 : index + 1 <= currentLevel;
            return <li key={item.title} className={complete && !active ? 'complete' : active ? 'active' : 'locked'} aria-current={active ? 'step' : undefined}>
              <span className="mission-badge">{complete ? '✓' : boss ? '★' : index + 1}</span>
              <div><strong>{item.title}</strong><small>{`${item.decor} · ${complete ? 'Accompli' : open ? 'Ouvert' : 'Fermé'} · ${boss ? `${done}/${bonusTotal} bonus` : `${done}/4`}`}</small></div>
            </li>;
          })}</ol>
          <p>Chaque dossier validé rapporte un stéthoscope. La chambre de garde rapporte des stéthoscopes bonus, en plus des {gardeTotal}.</p>
        </section>
      </aside>

      <div className="visual-column">
        <section ref={stage} className={`stage ${styles.stage}`} aria-label={view === 'corridor' ? 'Couloir du CHU de FormaScience' : levels[room - 1].decor}>
          <div className={styles.toolbar}>
            {(mapOpen || view !== 'corridor') && <h2>{mapOpen ? 'Carte des tests' : view === 'corridor' ? 'Couloir · CHU de FormaScience' : `${levels[room - 1].decor} · ${levels[room - 1].time}`}</h2>}
            <div className={styles.controls}>
              {inNight && night?.end && !night.over && <span className={`${styles.timer} ${remaining < 60000 ? styles.timerLow : ''}`} role="timer" aria-label={`Temps restant ${clock}`}>⏱ {clock}</span>}
              {view === 'office' && !mapOpen && <button type="button" className="control" onClick={backToCorridor}>← Couloir</button>}
              {mapOpen && <button type="button" className="control" onClick={() => window.print()}>Imprimer la fiche récap</button>}
              <button type="button" className="control" onClick={() => setMapOpen(value => !value)}>{mapOpen ? (view === 'corridor' ? 'Retour au couloir' : 'Retour au bureau') : `Carte des tests · ${unlocked.size}/${mapLeafCount}`}</button>
            </div>
          </div>
          <div className={styles.drawing}>
            {passage && <div key={passage} className={styles.passage} aria-hidden="true" onAnimationEnd={event => { if (event.target === event.currentTarget) setPassage(null); }}>
              <div className={styles.passWall} style={{ '--service': serviceColors[passage - 1] } as React.CSSProperties}>
                <div className={styles.passPlaque}>
                  <svg viewBox="-14 -14 28 28" width="34" height="34" aria-hidden="true"><Pictogram index={passage - 1} color={serviceColors[passage - 1]}/></svg>
                  <span><b>{plaques[passage - 1]}</b><small>{passage === 6 ? 'Bonus' : `Bureau ${passage}`} · {levels[passage - 1].time}</small></span>
                </div>
                <div className={styles.passFrame}>
                  <div className={styles.passRoom}/>
                  <div className={styles.passLeaf}><span className={styles.passStripe}/><span className={styles.passGlass}/><span className={styles.passPush}/><span className={styles.passKick}/></div>
                </div>
                <div className={styles.passRail}/>
              </div>
            </div>}
            {mapOpen ? <div className={styles.printMap}><h2 className={styles.printTitle}>UE3 · Carte des tests · formaScience</h2><TestMap unlocked={unlocked} fresh={play?.fresh}/></div>
              : view === 'corridor' ? <div className={styles.corridorWrap}><Corridor states={doorStates} earned={earnedByLevel} onEnter={enter}/></div>
              : <Desk level={room}>
                <figure key={person} className={`${styles.visitor} ${styles.visitorIn}`}>
                  <Researcher index={person} mood={mood}/>
                  <figcaption><strong>{researchers[person].name}</strong><span>{researchers[person].role}</span></figcaption>
                  {bubble && <p className={styles.bubble} aria-live="polite">{bubble}</p>}
                </figure>
                <div className={styles.deskTop}>
                {dossier && play ? <article className={styles.folder} aria-label={`Dossier : ${dossier.title}`}>
                  <span className={styles.folderTab}>Protocole n° {dossiers.indexOf(dossier) + 1}</span>
                  <div className={styles.sheet}>
                    <PaperClip/>
                    <header className={styles.sheetHead}><span>CHU de FormaScience</span><span>{room === 6 ? 'Chambre de garde' : `Bureau ${room}`}</span></header>
                    <p className={styles.requester}>Demande de {researchers[person].name}, {researchers[person].role.toLowerCase()}{play.retry && <b className={styles.redoTag}>À reprendre</b>}</p>
                    {dossier.pair && room <= 5 && <span className={styles.pair}>Dossier jumeau</span>}
                    <div className={styles.sheetBody}>
                    <p className={styles.protocol}>{renderText()}</p>
                    <div className={styles.stamps} aria-label="Tampons apposés">
                      {dossier.doors.map((door, index) => {
                        const result = play.results[index];
                        const final = index === dossier.doors.length - 1;
                        return <div key={index} className={`${styles.slot} ${final ? styles.slotFinal : ''} ${index === play.results.length && play.phase === 'door' ? styles.slotNow : ''}`}>
                          <small>{final ? 'Test retenu' : `Étape ${index + 1}`}</small>
                          {result ? <span className={`${styles.stamp} ${result === 'ko' ? styles.stampKo : ''} ${result === 'auto' ? styles.stampAuto : ''} ${final ? styles.stampFinal : ''}`}
                            style={{ '--tilt': `${((index * 37) % 7) - 3}deg` } as React.CSSProperties}>{doorStamp(door)}</span> : <i aria-hidden="true"/>}
                        </div>;
                      })}
                    </div>
                    </div>
                    <footer className={styles.visa}><span>Visa du méthodologiste de garde</span><span>{levels[room - 1].time}</span></footer>
                    {play.wrong !== null && <span className={styles.reviewerStamp} aria-hidden="true">Relecteur 2</span>}
                  </div>
                </article> : <button key={next?.id ?? 'none'} type="button" className={`${styles.folder} ${styles.closedFolder} ${styles.dropIn}`} disabled={!idle}
                  onClick={() => next && openDossier(next)}>
                  <span className={styles.folderTab}>{next ? `Protocole n° ${dossiers.indexOf(next) + 1}` : 'Bureau terminé'}</span>
                  <span className={styles.flap}>
                    <span className={styles.flapSticker}><small>CHU de FormaScience</small><strong>{next ? `Protocole n° ${dossiers.indexOf(next) + 1}` : 'Bureau terminé'}</strong><small>{next ? `Demande de ${researchers[next.researcher].name}` : ''}</small></span>
                    {nextRetry && <span className={styles.redoStamp}>À reprendre</span>}
                    {idle && <span className={styles.closedLabel}>Ouvrir le dossier</span>}
                  </span>
                </button>}
                <Highlighters active={play?.phase === 'read'}/>
                </div>
              </Desk>}
          </div>
        </section>
      </div>

      {idle && <section className="quiz-panel quiz-dialog" aria-labelledby="garde-panel">
        <div className="dialog-head"><div className="eyebrow">{`${room === 6 ? 'Chambre de garde' : `Bureau ${room}`} · ${nextRetry ? 'Dossier à reprendre' : 'Nouveau dossier'} · Protocole n° ${dossiers.indexOf(next!) + 1}`}</div></div>
        <h2 id="garde-panel" ref={panelHeading} tabIndex={-1}>{nextRetry ? 'Un dossier revient : à reprendre' : 'Un dossier t’attend sur le bureau'}</h2>
        <p className={styles.panelText}>{`${room === 6 && !nextRetry ? 'Chambre de garde : ces dossiers portent sur les tests qui manquent encore à ta carte. ' : ''}${researchers[next!.researcher].name}, ${researchers[next!.researcher].role.toLowerCase()}, ${nextRetry ? 'revient avec' : 'vient de déposer un nouveau dossier :'} le protocole n° ${dossiers.indexOf(next!) + 1}. Lis-le, surligne les indices, puis franchis les étapes une à une jusqu’au bon test.`}</p>
        {nextRetry && <p className={styles.redoBanner}><b>Dossier à reprendre : même piège, nouveau contexte.</b> Tu avais eu besoin du corrigé du Relecteur 2 sur ce protocole. Il revient avec un autre habillage clinique : c’est ta chance de gagner son stéthoscope.</p>}
        <p className={styles.stake}><Stethoscope size={20}/><span>{room === 6 ? <><b>Ce dossier rapporte 1 stéthoscope bonus</b> s’il est réussi sans corrigé. Bonus gagnés : {bonusEarned} / {bonusTotal}.</> : <><b>Ce dossier rapporte 1 stéthoscope</b> s’il est réussi sans corrigé. Déjà gagnés dans ce bureau : {earnedByLevel[room - 1]} / 4.</>}</span></p>
        <button className="primary" type="button" disabled={!ready} onClick={() => openDossier(next!)}>Ouvrir le dossier →</button>
      </section>}

      {play && dossier && play.phase === 'read' && <section className="quiz-panel quiz-dialog" aria-labelledby="garde-panel">
        <div className="dialog-head"><div className="eyebrow">Bureau {room} · Lecture du dossier</div></div>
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
        {stake}
        <button className="primary" type="button" disabled={!allFound} onClick={() => {
          const skip = autoCount(dossier);
          const given = dossier.doors.slice(0, skip).map(door => `« ${doorStamp(door)} »`).join(' et ');
          setPlay({ ...play, phase: 'door', door: skip, results: Array(skip).fill('auto'),
            flash: skip ? `Dans ce bureau, ${skip > 1 ? `les étapes 1 ${skip === 2 ? 'et' : 'à'} ${skip} sont toujours les mêmes : elles sont déjà tamponnées` : 'l’étape 1 est toujours la même : elle est déjà tamponnée'} (${given}). Tu commences à l’étape ${skip + 1}.` : null });
        }}>Passer à l’étape {autoCount(dossier) + 1} →</button>
      </section>}

      {play && dossier && play.phase === 'door' && (() => {
        const door = dossier.doors[play.door];
        const options = doorOptions(door);
        const reviewing = play.wrong !== null;
        return <section className="quiz-panel quiz-dialog" aria-labelledby="garde-panel">
          <div className="dialog-head"><div className="eyebrow">{room === 6 ? 'Chambre de garde' : `Bureau ${room}`} · Étape {play.door + 1} sur {dossier.doors.length}</div></div>
          {doorTrack}
          {play.flash && play.first === null && !reviewing && <p key={play.door} className={styles.flash} role="status">{play.flash}</p>}
          <h2 id="garde-panel" ref={panelHeading} tabIndex={-1}>{doorQuestion(door)}</h2>
          <form onSubmit={event => { event.preventDefault(); stamp(); }}>
            <fieldset disabled={reviewing} aria-label="Propositions">
              {order(dossier, play.door).map(index => <label key={index} className={reviewing ? (index === door.answer ? 'answer-true' : index === play.wrong || index === play.first ? 'answer-false' : '') : index === play.first ? `answer-false ${styles.struck}` : play.picked === index ? 'chosen' : ''}>
                <input type="radio" name="door" checked={play.picked === index} disabled={index === play.first} onChange={() => setPlay({ ...play, picked: index })}/>
                <span>{options[index]}</span>{reviewing && index === door.answer && <b className="verdict">Bon tampon</b>}
              </label>)}
            </fieldset>
            {play.first !== null && !reviewing && <section className={`${styles.reviewer} ${styles.warning}`} aria-live="assertive">
              <div className={styles.reviewerHead}><span className={styles.reviewerSeal}>R2</span><div><strong>Relecteur 2 · seconde chance</strong><span>Ce tampon ne convient pas. Essaie encore.</span></div></div>
              <p><b>Tu as tamponné « {options[play.first]} ».</b> {optionNote(door, play.first) || 'Ce n’est pas ce que décrit le protocole.'}</p>
              <p>Relis les mots surlignés du dossier, puis choisis un autre tampon.</p>
              <p className={styles.fiche}>Au besoin : {fiches[dossier.topic - 1]}</p>
            </section>}
            {reviewing && <section className={styles.reviewer} aria-live="assertive">
              <div className={styles.reviewerHead}><span className={styles.reviewerSeal}>R2</span><div><strong>Relecteur 2</strong><span>Étape {play.door + 1} mal franchie : {doorQuestion(door).toLowerCase()}</span></div></div>
              <p><b>Tu as tamponné « {options[play.wrong!]} ».</b> {optionNote(door, play.wrong!)}</p>
              <p><b>Pourquoi :</b> {door.why}</p>
              <p className={styles.fiche}>À revoir : {fiches[dossier.topic - 1]}</p>
            </section>}
            {stake}
            <button className="primary" type="submit" disabled={play.picked === null}>{reviewing ? 'Apposer le bon tampon et continuer' : play.first !== null ? 'Tamponner (seconde chance)' : 'Tamponner'}</button>
          </form>
        </section>;
      })()}

      {play && dossier && play.phase === 'verdict' && <section className={`quiz-panel quiz-dialog ${styles.verdict}`} aria-labelledby="garde-panel">
        <div className="dialog-head"><div className="eyebrow">Verdict · Protocole n° {dossiers.indexOf(dossier) + 1}</div></div>
        {doorTrack}
        <h2 id="garde-panel" ref={panelHeading} tabIndex={-1}>{errors ? (play.earned ? 'Stéthoscope regagné au rattrapage !' : 'Test trouvé, avec le corrigé du Relecteur 2') : 'Dossier validé !'}</h2>
        <span className={styles.verdictStamp}>{dossier.test}</span>
        {play.earned && (room === 6 ? <div className="quiz-reward" role="status"><Stethoscope size={28}/><div>
          <strong>+1 stéthoscope bonus !</strong><p>{bonusEarned} / {bonusTotal} bonus</p><small>{credits} / {gardeTotal} + {bonusEarned} bonus au total</small>
        </div></div> : <div className="quiz-reward" role="status"><Stethoscope size={28}/><div>
          <strong>+1 stéthoscope gagné !</strong><p>{levelEarned} / 4 pour ce bureau</p><small>{credits} / {gardeTotal} au total</small>
        </div></div>)}
        {rescue && <section className={styles.rescue} aria-live="polite">
          <div className={styles.rescueHead}><Stethoscope size={22}/><div><strong>Rattrapage · Vrai ou faux ?</strong><span>Réponds juste pour regagner le stéthoscope de ce dossier.</span></div></div>
          <p className={styles.rescueText}>{rescue.text}</p>
          <div className={styles.rescueButtons}>
            {[true, false].map(value => <button key={String(value)} type="button" disabled={rescued}
              className={`${styles.rescueButton} ${rescued && value === rescue.truth ? styles.rescueRight : ''} ${rescued && play.rescue === value && value !== rescue.truth ? styles.rescueWrong : ''}`}
              onClick={() => answerRescue(value)}>{value ? 'Vrai' : 'Faux'}</button>)}
          </div>
          {rescued && (play.rescue === rescue.truth
            ? <p className={styles.rescueOk}><b>Bien vu, c’est {rescue.truth ? 'vrai' : 'faux'} !</b> {rescue.door.why}</p>
            : <p className={styles.rescueKo}><b>Raté, c’est {rescue.truth ? 'vrai' : 'faux'}.</b> {rescue.door.why} Ce dossier reviendra dans ce bureau après un ou deux autres dossiers, marqué « À reprendre », avec un autre habillage clinique : tu pourras retenter son stéthoscope.</p>)}
        </section>}
        {dossier.trap && <div className={styles.trap}><strong>Piège travaillé{dossier.source ? ` · ${dossier.source}` : ''}</strong><p>{dossier.trap}</p></div>}
        {play.fresh && <p className={styles.pin}>📌 Nouvelle branche épinglée sur la carte des tests.</p>}
        <button className="primary" type="button" disabled={Boolean(rescue && !rescued && !isDone(save, dossier.id))} onClick={continueAfterVerdict}>{room === 6 && bonusDone ? 'Rendre le dossier : carte complète !' : debrief ? 'Voir le bilan du bureau' : 'Rendre le dossier et passer au suivant →'}</button>
      </section>}

      {showDebrief && debrief && <section className="mission-debrief quiz-panel" aria-labelledby="garde-debrief">
        <div className="debrief-award"><Stethoscope size={34}/></div>
        <p className="eyebrow">Bureau {debrief} sur 5</p>
        <h2 id="garde-debrief" ref={panelHeading} tabIndex={-1}>Bureau terminé !</h2>
        <p className="debrief-mission">{levels[debrief - 1].decor} · {levels[debrief - 1].title}</p>
        <div className="debrief-score"><strong>4</strong><span>stéthoscopes gagnés<br/>dans ce bureau</span></div>
        <p className="debrief-total">{credits} / {gardeTotal} stéthoscopes au total</p>
        <div className="debrief-location"><strong>À retenir</strong><p>{levels[debrief - 1].summary}</p></div>
        <div className="debrief-unlock">
          <span className="eyebrow">{currentLevel === 6 ? 'Chambre de garde déverrouillée' : 'Porte suivante déverrouillée'}</span>
          <strong>{currentLevel === 6 ? `Les 5 bureaux sont terminés : ${gardeTotal} / ${gardeTotal}` : levels[currentLevel - 1].decor}</strong>
          <span>{currentLevel === 6 ? `Au bout du couloir, ${bonusTotal} dossiers bonus complètent la carte des tests.` : `Bureau ${currentLevel} · ${levels[currentLevel - 1].title}`}</span>
        </div>
        <button className="primary" onClick={leaveDebrief}>Retourner dans le couloir →</button>
      </section>}

      {nightOver && night && <section className="mission-debrief quiz-panel" aria-labelledby="garde-night">
        <div className="debrief-award"><Stethoscope size={34}/></div>
        <p className="eyebrow">Bonus · 3 h du matin</p>
        <h2 id="garde-night" ref={panelHeading} tabIndex={-1}>Fin de la nuit de garde</h2>
        <p className="debrief-mission">{night.index >= night.queue.length - 1 && remaining > 0 ? 'Tous les dossiers sont orientés.' : 'Le temps est écoulé.'}</p>
        <div className="debrief-score"><strong>{night.validated}</strong><span>dossiers validés<br/>sur {night.queue.length}</span></div>
        <p className="debrief-total">Record : {Math.max(save.best, night.validated)} / {nightSize}</p>
        <div className="debrief-location"><strong>Pour la prochaine garde</strong><p>Chaque nuit tire {nightSize} nouveaux dossiers au hasard. Les tests trouvés s’ajoutent à ta carte.</p></div>
        <button className="primary" onClick={startNight}>Reprendre une nuit de garde</button>
        <button className="control" style={{ marginTop: 8, width: '100%', justifyContent: 'center' }} onClick={backToCorridor}>Retourner dans le couloir</button>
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
          backToCorridor();
          persist(previous => ({ ...empty, attempts: previous.attempts + 1 }));
        }}>Recommencer</button>
      </div>
    </dialog>
  </main>;
}
