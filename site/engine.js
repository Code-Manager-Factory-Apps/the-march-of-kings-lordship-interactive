export const STORAGE_KEY = 'march_of_kings_save_v1';

export const INITIAL_STATS = Object.freeze({ treasury: 120, vassals: 40, army: 120, renown: 20 });
export const INITIAL_FLAGS = Object.freeze({
  corvusPaid: false,
  corvusChecked: false,
  wallsFortified: false,
  grainBought: false,
  marriage: 'none',
  pikesHired: false,
  spyUncovered: false,
  musterStrength: 'mixed',
  siegeStrategy: 'hold',
  crownClaim: false,
  malrikWeakened: false,
});

const STAT_LABELS = { treasury: 'Treasury', vassals: 'Vassals', army: 'Army', renown: 'Renown' };
const clamp = (value, min, max = Infinity) => Math.min(max, Math.max(min, Number(value) || 0));

export function createInitialState() {
  return {
    version: 1,
    screen: 'title',
    chapterId: 'ch1',
    endingId: null,
    stats: { ...INITIAL_STATS },
    flags: { ...INITIAL_FLAGS },
    lastFeedback: [],
    lastChoiceSummary: '',
    history: [],
  };
}

function normalizeState(raw) {
  const initial = createInitialState();
  if (!raw || typeof raw !== 'object') return initial;
  const stats = { ...INITIAL_STATS, ...(raw.stats || {}) };
  stats.treasury = clamp(stats.treasury, 0);
  stats.army = clamp(stats.army, 0);
  stats.vassals = clamp(stats.vassals, 0, 100);
  stats.renown = clamp(stats.renown, 0, 100);
  return {
    ...initial,
    ...raw,
    version: 1,
    screen: ['title', 'chapter', 'ending'].includes(raw.screen) ? raw.screen : 'title',
    chapterId: /^ch[1-8]$/.test(raw.chapterId || '') ? raw.chapterId : 'ch1',
    endingId: ['sovereign', 'warden', 'exile'].includes(raw.endingId) ? raw.endingId : null,
    stats,
    flags: { ...INITIAL_FLAGS, ...(raw.flags || {}) },
    lastFeedback: Array.isArray(raw.lastFeedback) ? raw.lastFeedback.filter((x) => typeof x === 'string') : [],
    lastChoiceSummary: typeof raw.lastChoiceSummary === 'string' ? raw.lastChoiceSummary : '',
    history: Array.isArray(raw.history) ? raw.history : [],
  };
}

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? normalizeState(JSON.parse(raw)) : null;
  } catch {
    return null;
  }
}

export function saveState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearState() {
  try { localStorage.removeItem(STORAGE_KEY); } catch { /* Storage can be disabled. */ }
}

function requirements(req) {
  if (!req) return [];
  return Array.isArray(req) ? req : [req];
}

export function checkRequires(state, req) {
  return requirements(req).every(({ stat, min }) => Number(state?.stats?.[stat]) >= Number(min));
}

export function formatRequires(req) {
  return requirements(req).map(({ stat, min }) => `${STAT_LABELS[stat] || stat} ${min}`).join(' · ');
}

export function formatDelta(stat, delta) {
  const amount = Number(delta) || 0;
  const sign = amount < 0 ? '−' : '+';
  return `${STAT_LABELS[stat] || stat} ${sign}${Math.abs(amount)}`;
}

export function resolveEnding(state) {
  return (state.flags.siegeStrategy === 'parley' || state.stats.army < 90 || state.stats.vassals < 25)
    ? 'exile'
    : (state.flags.crownClaim && state.stats.renown >= 50 && state.stats.army >= 140)
      ? 'sovereign'
      : 'warden';
}

export function applyChoice(state, chapter, choiceId) {
  const choice = (chapter?.choices || []).find((item) => item.id === choiceId);
  if (!choice || (choice.requires && !checkRequires(state, choice.requires)) || (choice.when && !choice.when(state))) return false;
  const previousChapter = chapter.id;
  const deltas = [];
  for (const stat of Object.keys(INITIAL_STATS)) {
    const amount = Number(choice.effects?.[stat] || 0);
    if (!amount) continue;
    const before = state.stats[stat];
    state.stats[stat] = stat === 'vassals' || stat === 'renown'
      ? clamp(before + amount, 0, 100)
      : clamp(before + amount, 0);
    const actual = state.stats[stat] - before;
    if (actual) deltas.push(formatDelta(stat, actual));
  }
  if (choice.setFlags) Object.assign(state.flags, choice.setFlags);
  if (choice.onSelect) choice.onSelect(state);
  state.lastFeedback = deltas;
  state.lastChoiceSummary = choice.outcomeText || choice.label || '';
  state.history.push({ chapterId: previousChapter, choiceId, summary: state.lastChoiceSummary });

  const destination = choice.next || 'ending';
  if (destination.startsWith('ending')) {
    const explicitEnding = destination.includes(':') ? destination.split(':')[1] : resolveEnding(state);
    state.endingId = ['sovereign', 'warden', 'exile'].includes(explicitEnding) ? explicitEnding : resolveEnding(state);
    state.screen = 'ending';
  } else {
    state.chapterId = destination;
    state.screen = 'chapter';
  }
  return true;
}

export function resolveBlocks(blocks, state) {
  const output = [];
  for (const block of blocks || []) {
    if (typeof block === 'string') output.push(block);
    else if (block && (!block.when || block.when(state))) {
      const text = block.text;
      if (Array.isArray(text)) output.push(...text);
      else if (typeof text === 'string') output.push(text);
    }
  }
  return output;
}
