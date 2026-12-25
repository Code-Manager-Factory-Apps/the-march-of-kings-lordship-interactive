import { ch1 } from './chapters/ch1.js';
import { ch2 } from './chapters/ch2.js';
import { ch3 } from './chapters/ch3.js';
import { ch4 } from './chapters/ch4.js';
import { ch5 } from './chapters/ch5.js';
import { ch6 } from './chapters/ch6.js';
import { ch7 } from './chapters/ch7.js';
import { ch8 } from './chapters/ch8.js';
import { endings } from './chapters/endings.js';
import {
  applyChoice, checkRequires, clearState, createInitialState, formatRequires,
  loadState, resolveBlocks, saveState,
} from './engine.js';

const chapters = Object.fromEntries([ch1, ch2, ch3, ch4, ch5, ch6, ch7, ch8].map((chapter) => [chapter.id, chapter]));
const $ = (selector) => document.querySelector(selector);
const byId = (id) => document.getElementById(id);
let state = loadState() || createInitialState();

const STAT_META = [
  ['treasury', 'Treasury'], ['vassals', 'Vassals'], ['army', 'Army'], ['renown', 'Renown'],
];
const FLAG_LABELS = {
  corvusPaid: 'Corvus paid', corvusChecked: 'Corvus watched', wallsFortified: 'Walls fortified',
  grainBought: 'Winter grain', marriage: 'Marriage', pikesHired: 'Ashen Pikes',
  spyUncovered: 'Kell exposed', musterStrength: 'Muster', siegeStrategy: 'Siege plan',
  crownClaim: 'Crown claim', malrikWeakened: 'Malrik weakened',
};

function setHidden(element, hidden) {
  if (!element) return;
  element.hidden = hidden;
  element.setAttribute('aria-hidden', String(hidden));
}

function setScreen(screen) {
  for (const [id, name] of [['screen-title', 'title'], ['screen-chapter', 'chapter'], ['screen-ending', 'ending']]) {
    setHidden(byId(id), screen !== name);
  }
  const hud = byId('hud');
  if (hud) setHidden(hud, screen === 'title');
}

function renderStats() {
  for (const [stat] of STAT_META) {
    const output = byId(`stat-${stat}`);
    if (!output) continue;
    output.textContent = String(state.stats[stat]);
    const card = output.closest('.stat-card');
    output.classList.remove('stat-up', 'stat-down');
    if (card) {
      card.classList.remove('stat-up', 'stat-down');
      const recent = state.lastFeedback.find((line) => line.startsWith(`${STAT_META.find(([key]) => key === stat)[1]} `));
      if (recent) {
        const direction = recent.includes('−') ? 'stat-down' : 'stat-up';
        card.classList.add(direction);
        output.classList.add(direction);
      }
    }
  }
  const flags = byId('status-flags');
  if (!flags) return;
  flags.replaceChildren();
  for (const [key, value] of Object.entries(state.flags)) {
    const active = typeof value === 'boolean' ? value : value !== 'none' && value !== 'mixed' && value !== 'hold';
    if (!active && !['musterStrength', 'siegeStrategy'].includes(key)) continue;
    const pill = document.createElement('span');
    pill.className = 'flag-pill';
    pill.textContent = `${FLAG_LABELS[key] || key}: ${typeof value === 'boolean' ? 'Yes' : value}`;
    flags.append(pill);
  }
}

function renderFeedback() {
  const banner = byId('feedback-banner');
  if (!banner) return;
  const hasFeedback = Boolean(state.lastChoiceSummary || state.lastFeedback.length);
  setHidden(banner, !hasFeedback);
  const summary = byId('feedback-summary');
  if (summary) summary.textContent = state.lastChoiceSummary;
  const deltas = byId('feedback-deltas');
  if (!deltas) return;
  deltas.replaceChildren();
  for (const line of state.lastFeedback) {
    const pill = document.createElement('span');
    pill.className = `delta-pill ${line.includes('−') ? 'delta-neg' : 'delta-pos'}`;
    pill.textContent = line;
    deltas.append(pill);
  }
}

function renderProse(target, blocks) {
  if (!target) return;
  target.replaceChildren();
  for (const paragraph of resolveBlocks(blocks, state)) {
    const p = document.createElement('p');
    p.textContent = paragraph;
    target.append(p);
  }
}

function renderChapter() {
  const chapter = chapters[state.chapterId];
  if (!chapter) {
    state.chapterId = 'ch1';
    state.screen = 'chapter';
    saveState(state);
    return renderChapter();
  }
  setScreen('chapter');
  const setText = (id, value) => { const el = byId(id); if (el) el.textContent = value || ''; };
  setText('chapter-kicker', `CHAPTER ${chapter.roman || chapter.number}`);
  setText('chapter-title', chapter.title);
  setText('chapter-subtitle', chapter.subtitle);
  setText('choice-prompt', chapter.prompt);
  renderProse(byId('chapter-prose'), chapter.blocks);
  renderFeedback();
  const list = byId('choices-list');
  if (list) {
    list.replaceChildren();
    for (const choice of chapter.choices || []) {
      if (choice.when && !choice.when(state)) continue;
      const locked = Boolean(choice.requires && !checkRequires(state, choice.requires));
      const button = document.createElement('button');
      button.type = 'button';
      button.className = `choice-btn${locked ? ' is-locked' : ''}`;
      button.disabled = locked;
      const gate = document.createElement('span');
      gate.className = 'choice-gate';
      gate.textContent = choice.requires ? `[${formatRequires(choice.requires)}]` : '';
      const label = document.createElement('span');
      label.className = 'choice-label';
      label.textContent = choice.label || '';
      const detail = document.createElement('span');
      detail.className = 'choice-detail';
      detail.textContent = choice.detail || '';
      const note = document.createElement('span');
      note.className = 'choice-lock-note';
      note.textContent = locked ? `Requires ${formatRequires(choice.requires)}. Your current ${formatCurrent(choice.requires, state)}.` : '';
      button.append(gate, label, detail, note);
      button.addEventListener('click', () => {
        if (!applyChoice(state, chapter, choice.id)) return;
        if (state.screen === 'chapter') {
          const nextChapter = chapters[state.chapterId];
          if (nextChapter?.onEnter) nextChapter.onEnter(state);
        }
        saveState(state);
        render();
      });
      list.append(button);
    }
  }
  renderStats();
}

function formatCurrent(req, currentState) {
  const list = Array.isArray(req) ? req : [req];
  return list.map(({ stat }) => `${STAT_META.find(([key]) => key === stat)?.[1] || stat} ${currentState.stats[stat]}`).join(' · ');
}

function renderEnding() {
  const ending = endings[state.endingId] || endings.warden;
  state.endingId = ending.id;
  setScreen('ending');
  const setText = (id, value) => { const el = byId(id); if (el) el.textContent = value || ''; };
  setText('ending-badge', ending.badge);
  setText('ending-title', ending.title);
  setText('ending-subtitle', ending.subtitle);
  renderProse(byId('ending-prose'), ending.blocks);
  const endingStats = byId('ending-stats');
  if (endingStats) endingStats.textContent = STAT_META.map(([key, label]) => `${label} ${state.stats[key]}`).join(' · ');
  const endingFlags = byId('ending-flags');
  if (endingFlags) {
    endingFlags.replaceChildren();
    for (const [key, value] of Object.entries(state.flags)) {
      const active = typeof value === 'boolean' ? value : value !== 'none' && value !== 'mixed' && value !== 'hold';
      if (!active) continue;
      const pill = document.createElement('span');
      pill.className = 'flag-pill';
      pill.textContent = `${FLAG_LABELS[key] || key}: ${typeof value === 'boolean' ? 'Yes' : value}`;
      endingFlags.append(pill);
    }
  }
  renderStats();
}

function updateResume() {
  const resume = byId('btn-resume');
  const hasSave = state.screen !== 'title';
  setHidden(resume, !hasSave);
  const meta = byId('resume-meta');
  if (meta) {
    const chapter = chapters[state.chapterId];
    meta.textContent = state.screen === 'ending' ? `Continue at ${endings[state.endingId]?.title || 'your ending'}` : `Continue ${chapter ? `Chapter ${chapter.roman}: ${chapter.title}` : 'your story'}`;
  }
}

function render() {
  updateResume();
  if (state.screen === 'chapter') renderChapter();
  else if (state.screen === 'ending') renderEnding();
  else { setScreen('title'); renderStats(); }
}

function startNew() {
  state = createInitialState();
  state.screen = 'chapter';
  chapters.ch1?.onEnter?.(state);
  saveState(state);
  render();
}

function resume() {
  if (state.screen === 'title') return startNew();
  render();
}

function restart() {
  closeRestartDialog();
  clearState();
  state = createInitialState();
  render();
}

function openRestartDialog() {
  const dialog = byId('restart-dialog') || byId('restart-modal');
  if (dialog?.showModal) dialog.showModal();
  else if (dialog) { dialog.hidden = false; dialog.classList.add('is-open'); }
}

function closeRestartDialog() {
  const dialog = byId('restart-dialog') || byId('restart-modal');
  if (dialog?.close && dialog.open) dialog.close();
  else if (dialog) { dialog.hidden = true; dialog.classList.remove('is-open'); }
}

byId('btn-start')?.addEventListener('click', startNew);
byId('btn-resume')?.addEventListener('click', resume);
byId('btn-restart-top')?.addEventListener('click', openRestartDialog);
byId('btn-restart')?.addEventListener('click', openRestartDialog);
byId('btn-restart-confirm')?.addEventListener('click', restart);
byId('btn-restart-cancel')?.addEventListener('click', closeRestartDialog);
byId('btn-restart-yes')?.addEventListener('click', restart);
byId('btn-restart-no')?.addEventListener('click', closeRestartDialog);
document.querySelectorAll('[data-restart-confirm]').forEach((button) => button.addEventListener('click', restart));
document.querySelectorAll('[data-restart-cancel]').forEach((button) => button.addEventListener('click', closeRestartDialog));

const statsToggle = byId('btn-stats-toggle');
statsToggle?.addEventListener('click', () => {
  const panel = byId('stat-panel');
  if (!panel) return;
  const collapsed = panel.classList.toggle('is-collapsed');
  statsToggle.setAttribute('aria-expanded', String(!collapsed));
});

render();
