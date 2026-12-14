(() => {
  'use strict';

  const STORE_KEY = 'dutch-steps-progress-v1';
  const topics = [
    ['Pronouns', '3-4', 'foundation'], ['De- and het-words', '5-6', 'foundation'], ['Present tense', '7-9', 'foundation'],
    ['Modal verbs', '10', 'foundation'], ['Imperfectum: regular verbs', '11', 'foundation'], ['Past participles', '12-13', 'foundation'],
    ['Future', '14', 'foundation'], ['Zou(den)', '15-16', 'range'], ['Passive voice', '17-18', 'range'], ['Separable verbs', '19', 'foundation'],
    ['Position verbs', '20-21', 'range'], ['Sentence structure', '22-23', 'foundation'], ['Om te and aan het', '24', 'range'],
    ['Double infinitive', '25', 'range'], ['Er-constructions', '26-28', 'foundation'], ['Negation', '29-30', 'foundation'],
    ['Rejet and conjunctions', '31-32', 'foundation'], ['Relative clauses', '33-34', 'range'], ['Adjectives', '35', 'foundation'],
    ['Doen and maken', '36-37', 'nuance'], ['Tips and tricks', '38-41', 'nuance']
  ];
  const skills = [
    ['reading', 'Reading everyday Dutch'], ['listening', 'Following spoken Dutch'], ['speaking', 'Speaking without preparing'],
    ['writing', 'Writing a connected paragraph'], ['grammar', 'Grammar confidence'], ['repair', 'Keeping a conversation going']
  ];
  const questions = [
    { prompt: 'Ik ___ vandaag weinig tijd. (hebben)', type: 'select', options: ['Choose…', 'heb', 'ben', 'had'], answer: 'heb', topic: 'Present tense' },
    { prompt: 'Gisteren ___ ik tot acht uur. (werken)', type: 'select', options: ['Choose…', 'werkte', 'werk', 'werken'], answer: 'werkte', topic: 'Past tense' },
    { prompt: 'Morgen ___ mijn broer bij ons eten. (komen)', type: 'select', options: ['Choose…', 'komt', 'kom', 'kwam'], answer: 'komt', topic: 'Word order' },
    { prompt: 'We willen vanavond thuis ___. (blijven)', type: 'select', options: ['Choose…', 'blijven', 'blijft', 'gebleven'], answer: 'blijven', topic: 'Modals' },
    { prompt: 'Ik heb mijn sleutels ___ gevonden. Choose: niet / geen', type: 'select', options: ['Choose…', 'niet', 'geen'], answer: 'niet', topic: 'Negation' },
    { prompt: 'Combine with omdat: “Ik blijf thuis. Ik ben ziek.”', type: 'text', answer: 'omdat ik ziek ben', topic: 'Subordinate clauses', match: value => /omdat/.test(value) && /ik ziek ben/.test(value) },
    { prompt: 'Het boek ___ ik gisteren kocht, is interessant.', type: 'select', options: ['Choose…', 'dat', 'die', 'wie'], answer: 'dat', topic: 'Relative clauses' },
    { prompt: 'Ik werk bij de gemeente. Ik werk ___ al drie jaar.', type: 'select', options: ['Choose…', 'er', 'daarom', 'het'], answer: 'er', topic: 'Er-constructions' },
    { prompt: 'Make this passive: “De technicus repareert de lift.”', type: 'text', answer: 'De lift wordt door de technicus gerepareerd.', topic: 'Passive voice', match: value => /de lift/.test(value) && /wordt/.test(value) && /gerepareerd/.test(value) },
    { prompt: 'Als ik meer tijd ___, zou ik vaker Nederlands oefenen. (hebben)', type: 'select', options: ['Choose…', 'had', 'heb', 'zou hebben'], answer: 'had', topic: 'Hypothetical language' }
  ];
  const roadmap = [
    { n: '01', tag: 'Start here', title: 'Find your B1 starting point', body: 'Spot what is already reliable after A2 and what needs a little repair before adding complexity.', items: ['Complete the baseline check without notes', 'Take Brulingua’s placement assessment if you can access it', 'Make a short list of the three most useful gaps'], exit: 'You have a realistic weekly rhythm and a short priority list.', current: true },
    { n: '02', tag: 'B1 foundations', title: 'Make everyday Dutch dependable', body: 'Strengthen common grammar and use it in everyday conversations without translating every sentence.', items: ['Tell clear stories about past events and plans', 'Use main-clause and subordinate-clause word order', 'Give reasons, opinions, and follow-up questions', 'Write connected short texts and revise recurring errors'], exit: 'You can explain, describe, and keep a conversation moving with mostly reliable word order.' },
    { n: '03', tag: 'Build toward B2', title: 'Express more complex ideas', body: 'Grow your range, understand longer material, and make complex sentences easier to produce.', items: ['Use conditionals, passives, relative clauses, and er-patterns', 'Summarize, compare, justify, and explain cause and effect', 'Listen to longer Belgian Dutch material and retell it', 'Prepare short presentations and respond to counterarguments'], exit: 'You can structure a longer text or explanation; errors rarely block understanding.' },
    { n: '04', tag: 'Keep growing', title: 'Move toward confident fluency', body: 'Build speed, flexibility, and natural interaction in the situations that matter to you.', items: ['Speak regularly and practise repairing misunderstandings', 'Explore authentic Belgian Dutch voices and topics', 'Learn useful phrases in context and reuse them', 'Adjust tone for casual, neutral, and formal situations'], exit: 'Dutch feels less effortful across the social, daily, and work or study situations you choose.' }
  ];

  const blankState = () => ({
    version: 1, weeklyTarget: 4, goalContext: '', chapterStatus: {}, sessions: [],
    baseline: null, skillRatings: {}, reviewCards: []
  });
  let state = loadState();
  let activeFilter = 'all';
  let toastTimer;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORE_KEY) || 'null');
      return saved && saved.version === 1 ? { ...blankState(), ...saved } : blankState();
    } catch { return blankState(); }
  }
  function saveState() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
    catch { showToast('Could not save in this browser. Export a backup to keep your work.'); }
  }
  function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
  }
  function showToast(message) {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }
  function setView(name) {
    document.querySelectorAll('.view').forEach(view => view.classList.toggle('active', view.id === `view-${name}`));
    document.querySelectorAll('.nav-item').forEach(button => button.classList.toggle('active', button.dataset.view === name));
    if (name === 'home') renderHome();
    if (name === 'grammar') renderTopics();
    if (name === 'baseline') renderBaseline();
    if (name === 'progress') renderProgress();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function weekStart(date) {
    const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const day = (d.getDay() + 6) % 7;
    d.setDate(d.getDate() - day);
    return d;
  }
  function sessionsThisWeek() {
    const start = weekStart(new Date());
    return state.sessions.filter(item => {
      const d = new Date(`${item.date}T00:00:00`);
      return !Number.isNaN(d.getTime()) && d >= start;
    }).length;
  }
  function totalMinutes() { return state.sessions.reduce((sum, item) => sum + (Number(item.minutes) || 0), 0); }
  function dateKey(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
  function platformSummary(platform) {
    const sessions = state.sessions.filter(item => item.focus === `${platform} lesson`);
    const dates = [...new Set(sessions.map(item => item.date).filter(date => /^\d{4}-\d{2}-\d{2}$/.test(date || '')))].sort();
    const today = new Date();
    const todayKey = dateKey(today);
    const yesterday = new Date(today.getFullYear(), today.getMonth(), today.getDate() - 1);
    const yesterdayKey = dateKey(yesterday);
    const dateSet = new Set(dates);
    let current = 0;
    let cursor = null;
    if (dateSet.has(todayKey)) cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    else if (dateSet.has(yesterdayKey)) cursor = yesterday;
    while (cursor && dateSet.has(dateKey(cursor))) {
      current += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
    let best = 0;
    let run = 0;
    let previous = null;
    dates.forEach(key => {
      const date = new Date(`${key}T00:00:00`);
      if (previous) {
        const diff = Math.round((date - previous) / 86400000);
        run = diff === 1 ? run + 1 : 1;
      } else run = 1;
      best = Math.max(best, run);
      previous = date;
    });
    const weekStartDate = weekStart(today);
    const weekMinutes = sessions.filter(item => {
      const d = new Date(`${item.date}T00:00:00`);
      return !Number.isNaN(d.getTime()) && d >= weekStartDate;
    }).reduce((sum, item) => sum + (Number(item.minutes) || 0), 0);
    const weekDays = [];
    for (let offset = 0; offset < 7; offset += 1) {
      const day = new Date(weekStartDate.getFullYear(), weekStartDate.getMonth(), weekStartDate.getDate() + offset);
      weekDays.push({ key: dateKey(day), label: ['M', 'T', 'W', 'T', 'F', 'S', 'S'][offset] });
    }
    return {
      sessions: sessions.length,
      minutes: sessions.reduce((sum, item) => sum + (Number(item.minutes) || 0), 0),
      weekMinutes,
      current,
      best,
      today: dateSet.has(todayKey),
      weekDays: weekDays.map(day => ({ ...day, done: dateSet.has(day.key) }))
    };
  }
  function habitMessage(summary, platform) {
    if (summary.today) return 'Today is logged. Nice work!';
    if (summary.current > 0) return `Log today to keep your ${summary.current}-day streak going.`;
    if (summary.weekDays.some(day => day.done)) return 'You have momentum this week. Add a short session today.';
    return `Start your ${platform} rhythm with 10 focused minutes.`;
  }
  function renderQuickTracker(platform, summary) {
    const key = platform.toLowerCase();
    const week = document.getElementById(`${key}-week-days`);
    week.innerHTML = summary.weekDays.map(day => `<span class="habit-day ${day.done ? 'done' : ''} ${day.key === dateKey(new Date()) ? 'today' : ''}" aria-label="${day.key}: ${day.done ? 'practice logged' : 'no practice logged'}"><span>${day.label}</span><i>${day.done ? '✓' : '·'}</i></span>`).join('');
    document.getElementById(`${key}-habit-message`).textContent = habitMessage(summary, platform);
    document.querySelectorAll(`[data-quick-log="${platform}"]`).forEach(button => {
      button.disabled = summary.today;
      if (button.classList.contains('today-habit-button')) button.textContent = summary.today ? 'Logged today ✓' : 'Log today';
      else button.textContent = summary.today ? 'Done today ✓' : `Log today’s ${platform}`;
    });
    const compactCard = document.querySelector(`[data-today-platform="${platform}"]`);
    if (compactCard) {
      compactCard.querySelector('[data-today-streak]').textContent = summary.current;
      compactCard.querySelector('[data-today-week]').textContent = summary.weekMinutes;
      compactCard.classList.toggle('is-logged', summary.today);
    }
  }
  function secureCount() { return topics.filter((_, i) => state.chapterStatus[i] === 'secure').length; }
  function renderHome() {
    const count = sessionsThisWeek();
    const target = Math.max(1, Number(state.weeklyTarget) || 4);
    document.getElementById('week-count').textContent = count;
    document.getElementById('week-target').textContent = target;
    const percent = Math.min(100, Math.round(count / target * 100));
    document.getElementById('week-percent').textContent = `${percent}%`;
    document.querySelector('.week-ring').style.setProperty('--week-progress', `${percent}%`);
    document.getElementById('rhythm-message').textContent = count >= target ? 'Lovely work. Keep the rhythm gentle next week.' : count ? 'Nice momentum. One more focused session adds up.' : 'Start with one short session this week.';
    ['Duolingo', 'Brulingua'].forEach(platform => {
      const summary = platformSummary(platform);
      const key = platform.toLowerCase();
      document.getElementById(`${key}-streak`).textContent = summary.current;
      document.getElementById(`${key}-minutes`).textContent = summary.minutes;
      document.getElementById(`${key}-week`).textContent = summary.weekMinutes;
      document.getElementById(`${key}-best`).textContent = summary.best;
      renderQuickTracker(platform, summary);
    });
    const date = document.getElementById('today-date');
    if (date) date.textContent = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'short', day: 'numeric' }).format(new Date()).toUpperCase();
    renderLearningLoop();
  }
  function quickLog(focus, minutes) {
    const platform = ['Duolingo', 'Brulingua'].includes(focus) ? focus : null;
    if (platform && platformSummary(platform).today) {
      showToast(`${platform} is already logged for today.`);
      return;
    }
    const duration = Math.max(1, Math.min(600, Number(minutes) || 15));
    state.sessions.push({
      date: dateKey(new Date()), minutes: duration,
      focus: platform ? `${platform} lesson` : focus,
      note: platform ? 'Daily check-in' : `Quick ${focus.toLowerCase()} practice`,
      error: '', next: ''
    });
    saveState(); renderHome(); renderProgress();
    showToast(`${platform || focus} logged. Lekker bezig!`);
  }
  function dueReviewCards() {
    const today = dateKey(new Date());
    return (state.reviewCards || []).filter(card => (card.dueDate || today) <= today).sort((a, b) => (a.dueDate || '').localeCompare(b.dueDate || ''));
  }
  function renderLearningLoop() {
    const due = dueReviewCards();
    const host = document.getElementById('recall-card-host');
    const current = due[0];
    document.getElementById('recall-due-count').textContent = `${due.length} due`;
    document.getElementById('recall-deck-count').textContent = `${(state.reviewCards || []).length} saved`;
    host.innerHTML = current ? `<div class="recall-card"><span class="recall-kicker">RECALL WITHOUT LOOKING</span><p class="recall-prompt">${escapeHtml(current.prompt)}</p><button class="button button-outline" data-reveal-review="${escapeHtml(current.id)}">Show answer</button><div class="recall-answer" id="recall-answer" hidden><p>${escapeHtml(current.answer)}</p><div class="recall-ratings"><button class="button button-quiet" data-rate-review="again" data-review-id="${escapeHtml(current.id)}">Not yet · review tomorrow</button><button class="button button-primary" data-rate-review="good" data-review-id="${escapeHtml(current.id)}">Remembered</button></div></div></div>` : `<div class="recall-empty"><strong>${(state.reviewCards || []).length ? 'You are clear for today.' : 'Build your first recall card.'}</strong><span>${(state.reviewCards || []).length ? 'Your next saved prompt will return when it is due.' : 'Save a Dutch phrase or grammar cue in Progress log, then retrieve it before checking the answer.'}</span><button class="button button-outline" data-go="progress">${(state.reviewCards || []).length ? 'View review deck' : 'Create a recall card'}</button></div>`;
    const todayFocus = ['Reading', 'Listening', 'Speaking', 'Writing'];
    let doneCount = 0;
    todayFocus.forEach(focus => {
      const done = state.sessions.some(item => item.date === dateKey(new Date()) && item.focus === focus);
      if (done) doneCount += 1;
      document.querySelectorAll(`[data-loop-status="${focus.toLowerCase()}"]`).forEach(status => {
        status.textContent = done ? 'Done ✓' : 'Next';
        status.classList.toggle('done', done);
      });
    });
    document.getElementById('daily-skills-count').textContent = `${doneCount} / 4 done`;
    document.getElementById('daily-skills-progress').style.width = `${doneCount * 25}%`;
  }
  function mountCompactHome() {
    const home = document.getElementById('view-home');
    const more = document.getElementById('today-more');
    const keepForMore = new Set(['spaced-recall-panel', 'home-columns', 'free-resources', 'tip-banner', 'home-extras']);
    [...home.children].forEach(child => {
      if (child.classList.contains('today-home') || child === more) return;
      if ([...child.classList].some(className => keepForMore.has(className))) more.append(child);
      else child.remove();
    });
  }
  function rateReviewCard(id, rating) {
    const card = (state.reviewCards || []).find(item => item.id === id);
    if (!card) return;
    const today = new Date();
    if (rating === 'again') card.interval = 1;
    else card.interval = card.interval >= 7 ? 14 : card.interval >= 3 ? 7 : card.interval >= 1 ? 3 : 1;
    card.dueDate = dateKey(new Date(today.getFullYear(), today.getMonth(), today.getDate() + card.interval));
    card.reviews = (Number(card.reviews) || 0) + 1;
    card.lastReviewed = dateKey(today);
    saveState(); renderLearningLoop();
    showToast(rating === 'again' ? 'Saved for another try tomorrow.' : `Nice retrieval. Next review in ${card.interval} day${card.interval === 1 ? '' : 's'}.`);
  }
  function renderRoadmap() {
    document.getElementById('roadmap-list').innerHTML = roadmap.map((phase, i) => `<article class="panel roadmap-card ${phase.current ? 'current' : ''}">
      <div class="phase-number">${phase.n}</div><div class="phase-content"><div class="phase-heading"><h2>${phase.title}</h2><span class="phase-tag">${phase.tag}</span></div>
      <p class="phase-body">${phase.body}</p><ul class="phase-list">${phase.items.map(item => `<li>${item}</li>`).join('')}</ul><div class="phase-exit"><strong>Progress signal:</strong> ${phase.exit}</div></div>
      ${i === 0 ? '<button class="phase-action" data-go="baseline">Start check →</button>' : ''}</article>`).join('');
  }
  function renderTopics() {
    const grid = document.getElementById('topic-grid');
    grid.innerHTML = topics.map(([title, pages, group], i) => {
      const status = state.chapterStatus[i] || 'new';
      const options = [['new', 'Not started'], ['practising', 'Practising'], ['review', 'Review again'], ['secure', 'Secure']];
      return `<article class="topic-card" data-group="${group}" data-index="${i}" ${activeFilter !== 'all' && group !== activeFilter ? 'hidden' : ''}>
        <span class="topic-num">${String(i + 1).padStart(2, '0')}</span><div><div class="topic-title">${escapeHtml(title)}</div><div class="topic-page">Booklet pp. ${pages} · ${group === 'foundation' ? 'Foundation' : group === 'range' ? 'Build range' : 'Nuance'}</div></div>
        <label class="sr-only" for="topic-status-${i}">Status for ${escapeHtml(title)}</label><select id="topic-status-${i}" class="topic-select" data-topic-status="${i}">${options.map(([value, label]) => `<option value="${value}" ${status === value ? 'selected' : ''}>${label}</option>`).join('')}</select>
      </article>`;
    }).join('');
    document.querySelectorAll('.filter-button').forEach(button => button.classList.toggle('active', button.dataset.filter === activeFilter));
  }
  function renderBaseline() {
    document.getElementById('quiz-questions').innerHTML = questions.map((question, i) => {
      const value = state.baseline?.answers?.[i] || '';
      const control = question.type === 'select'
        ? `<select id="answer-${i}" name="answer-${i}" data-answer="${i}" aria-label="Answer ${i + 1}">${question.options.map((option, j) => `<option value="${j ? escapeHtml(option) : ''}" ${value === option ? 'selected' : ''}>${escapeHtml(option)}</option>`).join('')}</select>`
        : `<input id="answer-${i}" name="answer-${i}" data-answer="${i}" type="text" value="${escapeHtml(value)}" placeholder="Write your answer" aria-label="Answer ${i + 1}">`;
      const wasMarked = state.baseline?.submitted;
      return `<div class="question"><span class="question-number">${String(i + 1).padStart(2, '0')}</span><div><label for="answer-${i}">${escapeHtml(question.prompt)}</label>${control}${wasMarked ? `<div class="answer-feedback ${state.baseline.correct?.[i] ? 'good' : 'needs-review'}">${state.baseline.correct?.[i] ? '✓ Looks right' : `Review: ${escapeHtml(question.answer)}`}</div>` : ''}</div></div>`;
    }).join('');
    document.getElementById('baseline-writing').value = state.baseline?.writing || '';
    document.getElementById('goal-context').value = state.goalContext || '';
    document.getElementById('minutes-target').value = String(state.weeklyTarget || 4);
    document.getElementById('skill-ratings').innerHTML = skills.map(([id, label]) => `<div class="rating-row"><label for="rating-${id}">${label}</label><select id="rating-${id}" data-rating="${id}"><option value="">—</option>${[1, 2, 3, 4, 5].map(n => `<option value="${n}" ${String(state.skillRatings[id] || '') === String(n) ? 'selected' : ''}>${n}</option>`).join('')}</select></div>`).join('');
    updateWordCount();
    renderBaselineResult();
  }
  function updateWordCount() {
    const words = document.getElementById('baseline-writing').value.trim().split(/\s+/).filter(Boolean).length;
    document.getElementById('word-count').textContent = `${words} ${words === 1 ? 'word' : 'words'}`;
  }
  function normalize(value) { return String(value || '').toLowerCase().trim().replace(/[.,!?;:]/g, '').replace(/\s+/g, ' '); }
  function renderBaselineResult() {
    const target = document.getElementById('baseline-result');
    if (!state.baseline?.submitted) { target.innerHTML = ''; return; }
    const score = (state.baseline.correct || []).filter(Boolean).length;
    target.innerHTML = `<div class="result-card"><strong>Check complete: ${score} / ${questions.length} prompts</strong><p>This is a snapshot of a few grammar points, not a level score. Use the missed items and your writing sample to choose what to practise next.</p><div class="result-review">${questions.map((q, i) => `<span>${state.baseline.correct[i] ? '✓' : '↻'} ${escapeHtml(q.topic)}${state.baseline.correct[i] ? '' : ` — ${escapeHtml(q.answer)}`}</span>`).join('')}</div><p>For feedback on your writing and priorities, use the AI coach prompt in this app.</p></div>`;
  }
  function renderProgress() {
    document.getElementById('weekly-target').value = String(state.weeklyTarget || 4);
    document.getElementById('target-count').textContent = state.weeklyTarget || 4;
    document.getElementById('history-count').textContent = `${state.sessions.length} ${state.sessions.length === 1 ? 'entry' : 'entries'}`;
    const history = document.getElementById('session-history');
    if (!state.sessions.length) {
      history.innerHTML = '<div class="empty-state">Your first session is a small win. Add one above when you are ready.</div>';
      return;
    }
    history.innerHTML = [...state.sessions].map((item, index) => ({ item, index })).sort((a, b) => b.item.date.localeCompare(a.item.date) || b.index - a.index).slice(0, 20).map(({ item, index }) => {
      const date = new Date(`${item.date}T00:00:00`);
      const day = Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString(undefined, { day: '2-digit' });
      const month = Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString(undefined, { month: 'short' });
      return `<article class="session-entry"><div class="session-date-chip">${escapeHtml(month)}<strong>${escapeHtml(day)}</strong></div><div><h3>${escapeHtml(item.focus)} · ${escapeHtml(item.minutes)} min</h3><p>${escapeHtml(item.note || 'Practice session')}</p>${item.error ? `<p><strong>Review:</strong> ${escapeHtml(item.error)}</p>` : ''}${item.next ? `<p><strong>Next:</strong> ${escapeHtml(item.next)}</p>` : ''}</div><button class="delete-session" data-delete-session="${index}" aria-label="Delete this session">×</button></article>`;
    }).join('');
  }
  function exportData() {
    const blob = new Blob([JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2)], { type: 'application/json' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `dutch-steps-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(link.href);
    showToast('Backup downloaded. Keep it somewhere safe.');
  }
  function importData(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!parsed || parsed.version !== 1 || !Array.isArray(parsed.sessions) || typeof parsed.chapterStatus !== 'object') throw new Error('Unexpected format');
        state = { ...blankState(), ...parsed, exportedAt: undefined };
        saveState();
        renderAll();
        showToast('Backup imported.');
      } catch { showToast('That file is not a Dutch Steps backup.'); }
    };
    reader.readAsText(file);
  }
  function renderAll() { renderRoadmap(); renderHome(); renderTopics(); renderBaseline(); renderProgress(); renderLearningLoop(); }

  function coachContext() {
    const reviewTopics = topics.map(([title], i) => ({ title, status: state.chapterStatus[i] || 'new' })).filter(item => item.status !== 'secure').slice(0, 8);
    const missed = state.baseline?.submitted ? questions.filter((_, i) => !state.baseline.correct?.[i]).map(item => item.topic) : [];
    const recent = [...state.sessions].slice(-5).reverse().map(item => `${item.date}: ${item.focus}, ${item.minutes} min${item.note ? ` - ${item.note}` : ''}${item.error ? `; recurring error: ${item.error}` : ''}`).join('\n') || 'No sessions logged yet.';
    const duolingo = platformSummary('Duolingo');
    const brulingua = platformSummary('Brulingua');
    const ratings = skills.map(([id, label]) => state.skillRatings[id] ? `${label}: ${state.skillRatings[id]}/5` : null).filter(Boolean).join('; ') || 'No self-ratings recorded yet.';
    return `Learner goal: progress through an A2-to-B2 path toward confident fluency in Belgian Dutch. Use the baseline and self-ratings below to calibrate; do not assume a precise current CEFR level.\nSelf-ratings: ${ratings}\nDaily practice (manually logged): Duolingo ${duolingo.current}-day current streak, ${duolingo.minutes} total minutes; Brulingua ${brulingua.current}-day current streak, ${brulingua.minutes} total minutes.\nTopics to revisit: ${reviewTopics.map(item => `${item.title} (${item.status})`).join(', ') || 'none marked'}\nBaseline topics missed: ${[...new Set(missed)].join(', ') || 'baseline not completed or no missed items'}\nRecent sessions:\n${recent}`;
  }
  function makeCoachPrompt(kind) {
    const context = coachContext();
    if (kind === 'writing') return `You are my Dutch writing coach. Use the learner context below. I will paste a Dutch text after this prompt. First mark the important errors, then give a natural Belgian Dutch rewrite, explain at most three recurring patterns in plain English, and finish with a short retrieval exercise. Keep my intended meaning. Do not overcorrect acceptable regional wording.\n\n${context}\n\nMy text:\n[Paste 100-150 words here]`;
    return `You are my interactive Dutch tutor. Use the learner context below to create a focused 10-minute practice on the highest-value gap. Ask exactly one question at a time, wait for my answer, then give concise feedback and one corrected example before continuing. Keep instructions simple, use Belgian Dutch examples, and do not reveal the answer before I try. At the end, summarize my recurring error and give me three sentences to retrieve tomorrow.\n\n${context}`;
  }
  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch { /* fall through to selection-based copying */ }
    const helper = document.createElement('textarea');
    helper.value = text;
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    let copied = false;
    try { copied = document.execCommand('copy'); } catch { copied = false; }
    helper.remove();
    return copied;
  }
  async function prepareCoachPrompt(kind) {
    const prompt = makeCoachPrompt(kind);
    document.getElementById('coach-prompt').textContent = prompt;
    const preview = document.getElementById('coach-preview');
    preview.open = true;
    const copied = await copyText(prompt);
    showToast(copied ? 'AI coach prompt copied. Paste it into this learning chat.' : 'Prompt ready below. Select and copy it into this learning chat.');
  }
  function linkedinDraft() {
    const hosted = /^https?:$/.test(location.protocol) && !['localhost', '127.0.0.1'].includes(location.hostname);
    const url = hosted ? `${location.origin}${location.pathname}` : '[Add the deployed app URL here]';
    return `I built Dutch Steps, a mobile-first Dutch learning companion that turns grammar resources and daily practice into a clear path from A2 toward B2.\n\nIt brings together a balanced four-skill daily routine, optional spaced-retrieval deck, 21-topic grammar map, BRUZZ reading and listening links, free resource hub, Duolingo and Brulingua habit tracking, and an offline-capable PWA. Its AI coaching flow builds personalized prompts from a learner’s goals, practice history, and recurring errors.\n\nThe app is built with vanilla JavaScript, HTML, and CSS. Learner data stays in browser storage; the AI coach prepares context for an AI assistant rather than sending private progress to an app server.\n\nTry it: ${url}\n\n#LanguageLearning #AI #Dutch`;
  }
  async function prepareLinkedInPost() {
    const draft = linkedinDraft();
    const textArea = document.getElementById('share-draft');
    textArea.value = draft;
    document.getElementById('share-draft-wrap').hidden = false;
    window.open('https://www.linkedin.com/feed/', '_blank', 'noopener,noreferrer');
    await copyText(draft);
    showToast('Post draft copied. Review it in LinkedIn before publishing.');
  }

  document.addEventListener('click', event => {
    const nav = event.target.closest('[data-view]');
    if (nav) { setView(nav.dataset.view); return; }
    const go = event.target.closest('[data-go]');
    if (go) { setView(go.dataset.go); return; }
    const coach = event.target.closest('[data-coach]');
    if (coach) { prepareCoachPrompt(coach.dataset.coach); return; }
    const quickLogButton = event.target.closest('[data-quick-log]');
    if (quickLogButton) {
      const duration = quickLogButton.dataset.defaultMinutes || document.getElementById('today-minutes')?.value || document.getElementById('quick-log-minutes')?.value || 15;
      quickLog(quickLogButton.dataset.quickLog, duration); return;
    }
    const revealReview = event.target.closest('[data-reveal-review]');
    if (revealReview) { document.getElementById('recall-answer').hidden = false; revealReview.hidden = true; return; }
    const rateReview = event.target.closest('[data-rate-review]');
    if (rateReview) { rateReviewCard(rateReview.dataset.reviewId, rateReview.dataset.rateReview); return; }
    const filter = event.target.closest('[data-filter]');
    if (filter) { activeFilter = filter.dataset.filter; renderTopics(); return; }
    const remove = event.target.closest('[data-delete-session]');
    if (remove) {
      const index = Number(remove.dataset.deleteSession);
      state.sessions.splice(index, 1); saveState(); renderHome(); renderProgress(); showToast('Session removed.'); return;
    }
    if (event.target.closest('#export-button, #top-export, #data-export')) { exportData(); return; }
    if (event.target.closest('#linkedin-share')) { prepareLinkedInPost(); return; }
    if (event.target.closest('#import-button, #data-import')) { document.getElementById('import-file').click(); return; }
    if (event.target.closest('#clear-data')) {
      if (confirm('Clear all Dutch Steps data saved in this browser? Export a backup first if you may want it later.')) {
        state = blankState(); saveState(); renderAll(); showToast('Saved data cleared.');
      }
      return;
    }
    if (event.target.closest('.dismiss-tip')) event.target.closest('.tip-banner').remove();
  });
  document.addEventListener('change', event => {
    const topic = event.target.closest('[data-topic-status]');
    if (topic) { state.chapterStatus[topic.dataset.topicStatus] = topic.value; saveState(); renderHome(); showToast('Topic status saved.'); return; }
    const rating = event.target.closest('[data-rating]');
    if (rating) { state.skillRatings[rating.dataset.rating] = rating.value; saveState(); return; }
    if (event.target.id === 'weekly-target' || event.target.id === 'minutes-target') {
      state.weeklyTarget = Number(event.target.value) || 4; saveState(); renderHome();
      const targetCount = document.getElementById('target-count'); if (targetCount) targetCount.textContent = state.weeklyTarget;
    }
  });
  document.getElementById('baseline-writing').addEventListener('input', updateWordCount);
  document.getElementById('goal-context').addEventListener('change', event => { state.goalContext = event.target.value; saveState(); });
  document.getElementById('baseline-form').addEventListener('submit', event => {
    event.preventDefault();
    const answers = questions.map((question, i) => document.querySelector(`[data-answer="${i}"]`).value.trim());
    const correct = questions.map((question, i) => question.match ? question.match(normalize(answers[i])) : normalize(answers[i]) === normalize(question.answer));
    const ratings = {};
    skills.forEach(([id]) => { ratings[id] = document.getElementById(`rating-${id}`).value; });
    state.skillRatings = ratings;
    state.baseline = { answers, correct, writing: document.getElementById('baseline-writing').value.trim(), submitted: true, date: new Date().toISOString().slice(0, 10) };
    state.goalContext = document.getElementById('goal-context').value.trim();
    state.weeklyTarget = Number(document.getElementById('minutes-target').value) || 4;
    saveState(); renderBaseline(); showToast('Baseline saved in this browser.');
  });
  document.getElementById('session-form').addEventListener('submit', event => {
    event.preventDefault();
    const session = {
      date: document.getElementById('session-date').value,
      minutes: Number(document.getElementById('session-minutes').value),
      focus: document.getElementById('session-focus').value,
      note: document.getElementById('session-note').value.trim(),
      error: document.getElementById('session-error').value.trim(),
      next: document.getElementById('session-next').value.trim()
    };
    state.sessions.push(session); saveState();
    document.getElementById('session-note').value = '';
    document.getElementById('session-error').value = '';
    document.getElementById('session-next').value = '';
    renderProgress(); renderHome(); showToast('Session logged. Lekker bezig!');
  });
  document.getElementById('review-card-form').addEventListener('submit', event => {
    event.preventDefault();
    const prompt = document.getElementById('review-prompt').value.trim();
    const answer = document.getElementById('review-answer').value.trim();
    if (!prompt || !answer) return;
    state.reviewCards = state.reviewCards || [];
    state.reviewCards.push({ id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, prompt, answer, dueDate: dateKey(new Date()), interval: 0, reviews: 0 });
    saveState(); event.target.reset(); renderLearningLoop();
    showToast('Recall card saved. Try retrieving it tomorrow.');
  });
  document.getElementById('import-file').addEventListener('change', event => { importData(event.target.files[0]); event.target.value = ''; });
  document.getElementById('session-date').value = new Date().toLocaleDateString('en-CA');
  mountCompactHome();
  renderAll();
  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(() => {}));
  }
})();
