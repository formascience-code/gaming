import type { Progress } from '../quiz';
import { items } from './questions';

const key = 'formaScience.oxydoreduction.v1';

export type RedoxSave = {
  progress: Progress;
  attempts: number;
  seen: Record<string, number>;
  deferred: Record<string, number>;
  turn: number;
};

const count = (value: unknown) => Number.isSafeInteger(value) && (value as number) > 0 ? value as number : 0;

export const emptySave = (): RedoxSave => ({ progress: { solved: {}, assistance: {} }, attempts: 0, seen: {}, deferred: {}, turn: 0 });

export function readRedox(): RedoxSave {
  const save = emptySave();
  try {
    const saved = JSON.parse(localStorage.getItem(key) ?? 'null');
    if (!saved) return save;
    for (const { id } of items) {
      const solved = saved.progress?.solved?.[id];
      if (solved === 'spontanée' || solved === 'avec aide') save.progress.solved[id] = solved;
      if (count(saved.seen?.[id])) save.seen[id] = count(saved.seen[id]);
      if (count(saved.deferred?.[id])) save.deferred[id] = count(saved.deferred[id]);
    }
    const debrief = saved.progress?.debrief;
    if (Number.isInteger(debrief) && debrief >= 1 && debrief <= 5
      && items.filter(item => item.mission === debrief).every(item => save.progress.solved[item.id])) save.progress.debrief = debrief;
    save.attempts = count(saved.attempts);
    save.turn = count(saved.turn);
    return save;
  } catch {
    return save;
  }
}

export function saveRedox(save: RedoxSave) {
  try { localStorage.setItem(key, JSON.stringify(save)); } catch {}
}
