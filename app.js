// ============================================
// SATs Grind — Ethan's Study Hub — App Engine
// ============================================

// ---- STATE ----
const STORAGE_KEY = 'sats-grind-state';
const DEFAULT_STATE = {
    xp: 0,
    level: 1,
    streak: 0,
    bestStreak: 0,
    lastStudyDate: null,
    totalAnswered: 0,
    totalCorrect: 0,
    perfectQuizzes: 0,
    bestRunInSession: 0,
    topicsTried: [],
    topicStats: {},
    achievements: [],
    activity: [],
    wrongQuestions: [],
    theme: 'dark'
};

let state = loadState();
let currentQuiz = null;  // { subject, topic, questions, index, correct, xpEarned, sessionRun }

// ---- PERSISTENCE ----
function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
            const s = JSON.parse(raw);
            // merge with defaults for new fields
            return Object.assign({}, DEFAULT_STATE, s);
        }
    } catch (e) { console.warn('State load failed', e); }
    return Object.assign({}, DEFAULT_STATE);
}

function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); }
    catch (e) { console.warn('State save failed', e); }
}

// ---- XP & LEVELLING ----
function xpForLevel(lvl) { return lvl * 100; }

function addXP(amount) {
    state.xp += amount;
    while (state.xp >= xpForLevel(state.level)) {
        state.xp -= xpForLevel(state.level);
        state.level++;
        showToast('Level Up! You\'re now Level ' + state.level + ' 🚀');
    }
    saveState();
}

// ---- STREAK ----
function updateStreak() {
    const today = new Date().toISOString().slice(0, 10);
    if (state.lastStudyDate === today) return;

    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (state.lastStudyDate === yesterday) {
        state.streak++;
    } else if (state.lastStudyDate !== today) {
        state.streak = 1;
    }
    state.lastStudyDate = today;
    if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    saveState();
}

// ---- NAVIGATION ----
function navigateTo(page) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));

    const el = document.getElementById('page-' + page);
    if (el) el.classList.add('active');

    const btn = document.querySelector('.nav-btn[data-page="' + page + '"]');
    if (btn) btn.classList.add('active');

    // refresh page data
    if (page === 'dashboard') refreshDashboard();
    else if (page === 'subjects') refreshSubjects();
    else if (page === 'review') refreshReview();
    else if (page === 'achievements') refreshAchievements();
    else if (page === 'stats') refreshStats();

    window.scrollTo(0, 0);
}

// ---- THEME ----
function toggleTheme() {
    const html = document.documentElement;
    const current = html.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    document.getElementById('theme-icon').textContent = next === 'dark' ? '☀️' : '🌙';
    state.theme = next;
    saveState();
}

// ---- TOAST ----
function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(t._timeout);
    t._timeout = setTimeout(() => t.classList.add('hidden'), 2500);
}

// ---- ACHIEVEMENT POPUP ----
function showAchievementPopup(ach) {
    document.getElementById('achievement-icon').textContent = ach.icon;
    document.getElementById('achievement-title').textContent = ach.name;
    document.getElementById('achievement-desc').textContent = ach.desc;
    document.getElementById('achievement-popup').classList.remove('hidden');
}

function closeAchievement() {
    document.getElementById('achievement-popup').classList.add('hidden');
}

function checkAchievements() {
    const newOnes = [];
    ACHIEVEMENTS.forEach(a => {
        if (!state.achievements.includes(a.id) && a.check(state)) {
            state.achievements.push(a.id);
            newOnes.push(a);
        }
    });
    saveState();
    if (newOnes.length > 0) {
        // show the first new one
        showAchievementPopup(newOnes[0]);
    }
}

// ---- DASHBOARD ----
function refreshDashboard() {
    const hour = new Date().getHours();
    let greeting = 'Let\'s get it 💪';
    if (hour < 12) greeting = 'Morning grind time ☀️';
    else if (hour < 17) greeting = 'Afternoon session 🔥';
    else greeting = 'Evening study vibes 🌙';
    document.getElementById('dash-greeting').textContent = greeting;

    document.getElementById('dash-xp').textContent = state.xp;
    document.getElementById('dash-level').textContent = state.level;
    document.getElementById('dash-streak').textContent = state.streak;

    const needed = xpForLevel(state.level);
    document.getElementById('xp-current').textContent = state.xp;
    document.getElementById('xp-needed').textContent = needed;
    document.getElementById('next-level').textContent = state.level + 1;
    document.getElementById('xp-bar-fill').style.width = Math.min(100, (state.xp / needed) * 100) + '%';

    // recent activity
    const container = document.getElementById('recent-activity');
    if (state.activity.length === 0) {
        container.innerHTML = '<p class="empty-state">No activity yet — let\'s get started! 💪</p>';
    } else {
        const recent = state.activity.slice(-5).reverse();
        container.innerHTML = recent.map(a => {
            const ago = timeAgo(a.time);
            return '<div class="activity-item"><span class="activity-icon">' + a.icon +
                '</span><div class="activity-text">' + a.text +
                '</div><span class="activity-time">' + ago + '</span></div>';
        }).join('');
    }
}

function timeAgo(ts) {
    const diff = Date.now() - ts;
    const mins = Math.floor(diff / 60000);
    if (mins < 1) return 'just now';
    if (mins < 60) return mins + 'm ago';
    const hrs = Math.floor(mins / 60);
    if (hrs < 24) return hrs + 'h ago';
    const days = Math.floor(hrs / 24);
    return days + 'd ago';
}

// ---- SUBJECTS ----
function refreshSubjects() {
    ['maths', 'reading', 'gps'].forEach(subject => {
        const container = document.getElementById(subject + '-topics');
        const topics = QUESTIONS[subject];
        container.innerHTML = Object.keys(topics).map(topic => {
            const qs = topics[topic];
            const key = subject + ':' + topic;
            const stats = state.topicStats[key] || { answered: 0, correct: 0 };
            const pct = stats.answered > 0 ? Math.round((stats.correct / stats.answered) * 100) : 0;
            return '<div class="topic-card" onclick="startTopicQuiz(\'' + subject + '\', \'' + escapeAttr(topic) + '\')">' +
                '<div class="topic-card-name">' + escapeHTML(topic) + '</div>' +
                '<div class="topic-card-progress">' +
                '<div class="topic-progress-bar"><div class="topic-progress-fill" style="width:' + pct + '%"></div></div>' +
                '<span class="topic-card-count">' + stats.answered + '/' + qs.length + '</span>' +
                '</div></div>';
        }).join('');
    });
}

function escapeHTML(s) { return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function escapeAttr(s) { return s.replace(/'/g, "\\'").replace(/"/g, '&quot;'); }

// ---- QUIZ ENGINE ----
function startQuickQuiz(subject) {
    // pick 10 random questions across all topics in that subject
    const all = [];
    const topics = QUESTIONS[subject];
    Object.keys(topics).forEach(t => {
        topics[t].forEach(q => {
            all.push(Object.assign({ _topic: t }, q));
        });
    });
    const shuffled = shuffle(all).slice(0, 10);
    beginQuiz(subject, 'Quick Mix', shuffled);
}

function startTopicQuiz(subject, topic) {
    const qs = QUESTIONS[subject][topic];
    if (!qs || qs.length === 0) return;
    const shuffled = shuffle(qs.slice()).slice(0, 10);
    const tagged = shuffled.map(q => Object.assign({ _topic: topic }, q));
    beginQuiz(subject, topic, tagged);
}

function startReviewQuiz() {
    if (state.wrongQuestions.length === 0) return;
    const qs = shuffle(state.wrongQuestions.slice()).slice(0, 10);
    beginQuiz('review', 'Review', qs);
}

function beginQuiz(subject, topic, questions) {
    currentQuiz = {
        subject: subject,
        topic: topic,
        questions: questions,
        index: 0,
        correct: 0,
        xpEarned: 0,
        sessionRun: 0
    };

    // track topic tried
    if (subject !== 'review') {
        const key = subject + ':' + topic;
        if (!state.topicsTried.includes(key)) {
            state.topicsTried.push(key);
            saveState();
        }
    }

    updateStreak();
    navigateToQuiz();
    renderQuestion();
}

function navigateToQuiz() {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
    document.getElementById('page-quiz').classList.add('active');
    window.scrollTo(0, 0);
}

function renderQuestion() {
    const quiz = currentQuiz;
    const q = quiz.questions[quiz.index];
    const total = quiz.questions.length;

    document.getElementById('quiz-progress-text').textContent = (quiz.index + 1) + ' / ' + total;
    document.getElementById('quiz-progress-fill').style.width = ((quiz.index + 1) / total * 100) + '%';
    document.getElementById('quiz-xp').textContent = '+' + quiz.xpEarned + ' XP';
    document.getElementById('question-number').textContent = 'Question ' + (quiz.index + 1);
    document.getElementById('question-text').textContent = q.q;

    // reading passage
    const passageContainer = document.getElementById('reading-passage-container');
    if (q.passage && PASSAGES[q.passage]) {
        passageContainer.classList.remove('hidden');
        passageContainer.classList.remove('collapsed');
        document.getElementById('reading-passage').textContent = PASSAGES[q.passage];
        document.getElementById('toggle-passage-btn').textContent = 'Hide Passage';
    } else {
        passageContainer.classList.add('hidden');
    }

    // answer area
    const area = document.getElementById('answer-area');
    if (q.type === 'mc') {
        const letters = ['A', 'B', 'C', 'D'];
        area.innerHTML = '<div class="mc-options">' +
            q.options.map((opt, i) =>
                '<button class="mc-option" data-index="' + i + '" onclick="selectMC(this, ' + i + ')">' +
                '<span class="mc-letter">' + letters[i] + '</span>' +
                '<span>' + escapeHTML(opt) + '</span></button>'
            ).join('') + '</div>';
    } else {
        area.innerHTML = '<input type="text" class="short-answer-input" id="short-input" placeholder="Type your answer..." autocomplete="off" onkeydown="if(event.key===\'Enter\')submitAnswer()">';
        // focus the input after a short delay for animation
        setTimeout(() => {
            const inp = document.getElementById('short-input');
            if (inp) inp.focus();
        }, 100);
    }

    // reset feedback & buttons
    document.getElementById('feedback-area').classList.add('hidden');
    document.getElementById('feedback-area').classList.remove('correct', 'incorrect');
    document.getElementById('submit-btn').classList.remove('hidden');
    document.getElementById('next-btn').classList.add('hidden');
}

function selectMC(el, index) {
    // don't allow re-select after submit
    if (el.classList.contains('disabled')) return;
    document.querySelectorAll('.mc-option').forEach(o => o.classList.remove('selected'));
    el.classList.add('selected');
}

function togglePassage() {
    const container = document.getElementById('reading-passage-container');
    const btn = document.getElementById('toggle-passage-btn');
    container.classList.toggle('collapsed');
    btn.textContent = container.classList.contains('collapsed') ? 'Show Passage' : 'Hide Passage';
}

function submitAnswer() {
    const quiz = currentQuiz;
    const q = quiz.questions[quiz.index];
    let userAnswer = null;
    let isCorrect = false;

    if (q.type === 'mc') {
        const selected = document.querySelector('.mc-option.selected');
        if (!selected) {
            showToast('Pick an answer first! 👆');
            return;
        }
        userAnswer = parseInt(selected.getAttribute('data-index'));
        isCorrect = (userAnswer === q.answer);

        // disable all options and show correct/incorrect
        document.querySelectorAll('.mc-option').forEach((o, i) => {
            o.classList.add('disabled');
            if (i === q.answer) o.classList.add('correct');
            if (i === userAnswer && !isCorrect) o.classList.add('incorrect');
        });
    } else {
        const input = document.getElementById('short-input');
        if (!input) return;
        userAnswer = input.value.trim();
        if (!userAnswer) {
            showToast('Type an answer! ✏️');
            return;
        }
        const acceptList = q.accept || [String(q.answer)];
        isCorrect = acceptList.some(a => a.toLowerCase() === userAnswer.toLowerCase());

        input.classList.add(isCorrect ? 'correct' : 'incorrect');
        input.disabled = true;
    }

    // XP
    const xpGain = isCorrect ? 10 : 2; // always get a bit for trying
    quiz.xpEarned += xpGain;
    addXP(xpGain);

    // track stats
    state.totalAnswered++;
    if (isCorrect) {
        state.totalCorrect++;
        quiz.correct++;
        quiz.sessionRun++;
        if (quiz.sessionRun > state.bestRunInSession) state.bestRunInSession = quiz.sessionRun;
    } else {
        quiz.sessionRun = 0;
        // save wrong question for review
        const wrongEntry = Object.assign({}, q, { _subject: quiz.subject, _topic: q._topic || quiz.topic });
        // don't duplicate
        const exists = state.wrongQuestions.some(w => w.q === q.q);
        if (!exists) state.wrongQuestions.push(wrongEntry);
    }

    // topic stats
    const topicKey = (quiz.subject === 'review' ? (q._subject || 'review') : quiz.subject) + ':' + (q._topic || quiz.topic);
    if (!state.topicStats[topicKey]) state.topicStats[topicKey] = { answered: 0, correct: 0 };
    state.topicStats[topicKey].answered++;
    if (isCorrect) state.topicStats[topicKey].correct++;

    // if they got a review question right, remove from wrong list
    if (isCorrect && quiz.subject === 'review') {
        state.wrongQuestions = state.wrongQuestions.filter(w => w.q !== q.q);
    }

    saveState();

    // feedback
    const fb = document.getElementById('feedback-area');
    fb.classList.remove('hidden', 'correct', 'incorrect');
    fb.classList.add(isCorrect ? 'correct' : 'incorrect');
    document.getElementById('feedback-icon').textContent = isCorrect ? '✅' : '💡';
    document.getElementById('feedback-text').textContent = isCorrect ?
        randomPraise() : 'Not quite!';
    document.getElementById('feedback-explanation').textContent = q.explanation || '';

    document.getElementById('submit-btn').classList.add('hidden');
    document.getElementById('next-btn').classList.remove('hidden');
    document.getElementById('quiz-xp').textContent = '+' + quiz.xpEarned + ' XP';

    checkAchievements();
}

function randomPraise() {
    const phrases = ['Nailed it! 🔥', 'Easy work 💪', 'Big brain energy 🧠', 'Clean! ✨',
        'Let\'s gooo! 🚀', 'On fire! 🔥', 'Smashed it! 💥', 'Too easy 😤', 'W! 🏆'];
    return phrases[Math.floor(Math.random() * phrases.length)];
}

function nextQuestion() {
    const quiz = currentQuiz;
    quiz.index++;
    if (quiz.index >= quiz.questions.length) {
        finishQuiz();
    } else {
        renderQuestion();
        window.scrollTo(0, 0);
    }
}

function finishQuiz() {
    const quiz = currentQuiz;
    const total = quiz.questions.length;
    const pct = Math.round((quiz.correct / total) * 100);

    // perfect quiz?
    if (quiz.correct === total && total >= 5) {
        state.perfectQuizzes = (state.perfectQuizzes || 0) + 1;
    }

    // add activity
    const icons = { maths: '🔢', reading: '📖', gps: '✏️', review: '🔄' };
    state.activity.push({
        icon: icons[quiz.subject] || '📚',
        text: '<strong>' + escapeHTML(quiz.topic) + '</strong> — ' + quiz.correct + '/' + total + ' (' + pct + '%)',
        time: Date.now()
    });
    // keep activity trimmed
    if (state.activity.length > 20) state.activity = state.activity.slice(-20);

    saveState();
    checkAchievements();

    // show complete page
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-quiz-complete').classList.add('active');

    let icon = '🎉';
    let title = 'Session Complete!';
    let subtitle = 'Keep pushing, every rep counts!';
    if (pct === 100) { icon = '💎'; title = 'FLAWLESS!'; subtitle = 'Not a single mistake. Absolute legend.'; }
    else if (pct >= 80) { icon = '🔥'; title = 'Beast Mode!'; subtitle = 'You\'re smashing it!'; }
    else if (pct >= 60) { icon = '💪'; title = 'Solid Work!'; subtitle = 'Getting stronger every session.'; }
    else if (pct >= 40) { icon = '📈'; title = 'Building Up!'; subtitle = 'Review the ones you missed and come back stronger.'; }
    else { icon = '🏋️'; title = 'Keep Grinding!'; subtitle = 'Every mistake is a lesson. Hit Review mode!'; }

    document.getElementById('complete-icon').textContent = icon;
    document.getElementById('complete-title').textContent = title;
    document.getElementById('complete-subtitle').textContent = subtitle;
    document.getElementById('complete-correct').textContent = quiz.correct;
    document.getElementById('complete-total').textContent = total;
    document.getElementById('complete-xp').textContent = quiz.xpEarned;

    window.scrollTo(0, 0);
}

function exitQuiz() {
    currentQuiz = null;
    navigateTo('dashboard');
}

// ---- REVIEW ----
function refreshReview() {
    const container = document.getElementById('review-content');
    if (state.wrongQuestions.length === 0) {
        container.innerHTML = '<p class="empty-state">No wrong answers to review — you\'re killing it! 💎</p>';
        return;
    }

    let html = '<p style="padding:0 0 12px;color:var(--text-muted);font-size:0.9rem;">' +
        state.wrongQuestions.length + ' question' + (state.wrongQuestions.length !== 1 ? 's' : '') + ' to review</p>';

    state.wrongQuestions.slice(0, 10).forEach(q => {
        const correctText = q.type === 'mc' ? q.options[q.answer] : (q.accept ? q.accept[0] : String(q.answer));
        html += '<div class="review-item">' +
            '<div class="review-question">' + escapeHTML(q.q) + '</div>' +
            '<div class="review-answer right">✅ ' + escapeHTML(correctText) + '</div>' +
            '<div style="font-size:0.8rem;color:var(--text-dim);margin-top:4px;">' + escapeHTML(q.explanation || '') + '</div>' +
            '</div>';
    });

    html += '<div class="review-btn"><button class="btn btn-primary" onclick="startReviewQuiz()">Practice These 🔄</button></div>';
    container.innerHTML = html;
}

// ---- ACHIEVEMENTS ----
function refreshAchievements() {
    const container = document.getElementById('achievements-list');
    container.innerHTML = ACHIEVEMENTS.map(a => {
        const unlocked = state.achievements.includes(a.id);
        return '<div class="achievement-card ' + (unlocked ? 'unlocked' : 'locked') + '">' +
            '<div class="achievement-emoji">' + a.icon + '</div>' +
            '<div class="achievement-name">' + escapeHTML(a.name) + '</div>' +
            '<div class="achievement-desc">' + escapeHTML(a.desc) + '</div>' +
            '</div>';
    }).join('');
}

// ---- STATS ----
function refreshStats() {
    document.getElementById('stats-total-q').textContent = state.totalAnswered;
    const acc = state.totalAnswered > 0 ? Math.round((state.totalCorrect / state.totalAnswered) * 100) : 0;
    document.getElementById('stats-accuracy').textContent = acc + '%';
    document.getElementById('stats-best-streak').textContent = state.bestStreak;

    renderSubjectChart();
    renderDailyChart();
    renderTopicBreakdown();
}

function renderSubjectChart() {
    const canvas = document.getElementById('subject-chart');
    const ctx = canvas.getContext('2d');

    // calculate per-subject accuracy
    const subjects = ['maths', 'reading', 'gps'];
    const labels = ['Maths', 'Reading', 'GPS'];
    const data = subjects.map(subj => {
        let answered = 0, correct = 0;
        Object.keys(state.topicStats).forEach(key => {
            if (key.startsWith(subj + ':')) {
                answered += state.topicStats[key].answered;
                correct += state.topicStats[key].correct;
            }
        });
        return answered > 0 ? Math.round((correct / answered) * 100) : 0;
    });

    drawBarChart(ctx, canvas, labels, data, ['#3b82f6', '#10b981', '#f59e0b']);
}

function renderDailyChart() {
    const canvas = document.getElementById('daily-chart');
    const ctx = canvas.getContext('2d');

    // count questions answered per day from activity timestamps
    const days = [];
    const counts = [];
    for (let i = 6; i >= 0; i--) {
        const d = new Date(Date.now() - i * 86400000);
        const dateStr = d.toISOString().slice(0, 10);
        const dayLabel = d.toLocaleDateString('en-GB', { weekday: 'short' });
        days.push(dayLabel);

        // count from activity (rough — each activity line represents a quiz)
        let count = 0;
        state.activity.forEach(a => {
            const aDate = new Date(a.time).toISOString().slice(0, 10);
            if (aDate === dateStr) {
                // extract total from text like "5/10"
                const match = a.text.match(/(\d+)\/(\d+)/);
                if (match) count += parseInt(match[2]);
            }
        });
        counts.push(count);
    }

    drawBarChart(ctx, canvas, days, counts, ['#8b5cf6']);
}

function drawBarChart(ctx, canvas, labels, data, colors) {
    // simple canvas bar chart — no Chart.js dependency
    const dpr = window.devicePixelRatio || 1;
    const w = canvas.parentElement.clientWidth - 40;
    const h = 160;
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.scale(dpr, dpr);
    ctx.clearRect(0, 0, w, h);

    const max = Math.max(...data, 1);
    const barW = Math.min(40, (w - 20) / labels.length - 10);
    const gap = (w - barW * labels.length) / (labels.length + 1);
    const chartTop = 10;
    const chartBottom = h - 28;
    const chartH = chartBottom - chartTop;

    // get text color from CSS variable
    const style = getComputedStyle(document.documentElement);
    const textColor = style.getPropertyValue('--text-muted').trim() || '#888';
    const dimColor = style.getPropertyValue('--text-dim').trim() || '#555';

    labels.forEach((label, i) => {
        const x = gap + i * (barW + gap);
        const barH = (data[i] / max) * chartH;
        const y = chartBottom - barH;

        // bar
        const color = colors.length === 1 ? colors[0] : (colors[i] || colors[0]);
        ctx.fillStyle = color;
        ctx.beginPath();
        const r = 4;
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + barW - r, y);
        ctx.quadraticCurveTo(x + barW, y, x + barW, y + r);
        ctx.lineTo(x + barW, chartBottom);
        ctx.lineTo(x, chartBottom);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.fill();

        // value above bar
        ctx.fillStyle = textColor;
        ctx.font = '600 11px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText(data[i] + (colors.length > 1 ? '%' : ''), x + barW / 2, y - 4);

        // label below
        ctx.fillStyle = dimColor;
        ctx.font = '500 10px Inter, sans-serif';
        ctx.fillText(label, x + barW / 2, h - 6);
    });
}

function renderTopicBreakdown() {
    const container = document.getElementById('topic-breakdown');
    const keys = Object.keys(state.topicStats);
    if (keys.length === 0) {
        container.innerHTML = '<p class="empty-state">Start studying to see topic stats 📊</p>';
        return;
    }

    container.innerHTML = keys.sort().map(key => {
        const s = state.topicStats[key];
        const pct = s.answered > 0 ? Math.round((s.correct / s.answered) * 100) : 0;
        const display = key.replace(':', ' → ');
        return '<div class="topic-row">' +
            '<span class="topic-row-name">' + escapeHTML(display) + '</span>' +
            '<span class="topic-row-stat">' + s.correct + '/' + s.answered + ' (' + pct + '%)</span>' +
            '</div>';
    }).join('');
}

// ---- HELPERS ----
function shuffle(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
}

// ---- INIT ----
(function init() {
    // apply saved theme
    if (state.theme === 'light') {
        document.documentElement.setAttribute('data-theme', 'light');
        document.getElementById('theme-icon').textContent = '🌙';
    }

    // check streak on load — reset if broken
    const today = new Date().toISOString().slice(0, 10);
    const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
    if (state.lastStudyDate && state.lastStudyDate !== today && state.lastStudyDate !== yesterday) {
        state.streak = 0;
        saveState();
    }

    refreshDashboard();
})();
