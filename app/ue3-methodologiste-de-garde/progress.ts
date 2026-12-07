import type { Progress } from '../quiz';
import { allDoors, dossiers } from './dossiers';

const key = 'formaScience.methodologisteDeGarde.v2';

export type GardeSave = {
  progress: Progress;
  attempts: number;
  seen: Record<string, number>;
  deferred: Record<string, number>;
  turn: number;
  mapped: string[];
  best: number;
};

const count = (value: unknown) => Number.isSafeInteger(value) && (value as number) > 0 ? value as number : 0;

export function readGarde(): GardeSave {
  const empty: GardeSave = { progress: { solved: {}, assistance: {} }, attempts: 0, seen: {}, deferred: {}, turn: 0, mapped: [], best: 0 };
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
    if (!saved) return empty;
    for (const { id } of allDoors) {
      const solved = saved.progress?.solved?.[id];
      if (solved === 'spontanée' || solved === 'avec aide') empty.progress.solved[id] = solved;
    }
    const debrief = saved.progress?.debrief;
    if (Number.isInteger(debrief) && debrief >= 1 && debrief <= 5) empty.progress.debrief = debrief;
    for (const { id } of dossiers) {
      if (count(saved.seen?.[id])) empty.seen[id] = count(saved.seen[id]);
      if (count(saved.deferred?.[id])) empty.deferred[id] = count(saved.deferred[id]);
    }
    empty.attempts = count(saved.attempts);
    empty.turn = count(saved.turn);
    empty.best = count(saved.best);
    if (Array.isArray(saved.mapped)) empty.mapped = saved.mapped.filter((item: unknown) => typeof item === 'string');
    return empty;
  } catch {
    return empty;
  }
}

export function saveGarde(save: GardeSave) {
  try { localStorage.setItem(key, JSON.stringify(save)); } catch {}
}
