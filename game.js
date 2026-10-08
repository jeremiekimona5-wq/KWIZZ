/**
 * ⚡ KWIZZ — Moteur de Jeu Arcade Gamifié ⚡
 * 11 Questions par thème sélectionnées selon la difficulté choisie (Facile, Moyen, Hardcore)
 * Audio Rétro WebAudio + GSAP + Vies + Streak Combos
 */

// 🔊 SYNTHÉTISEUR ARCADE 8-BIT (Web Audio API)
class ArcadeSound {
    constructor() {
        this.ctx = null;
    }

    init() {
        if (!this.ctx) {
            this.ctx = new (window.AudioContext || window.webkitAudioContext)();
            // Master gain + compresseur : effets plus forts sans saturation
            this.master = this.ctx.createGain();
            this.master.gain.value = 0.9;
            this.comp = this.ctx.createDynamicsCompressor();
            this.master.connect(this.comp);
            this.comp.connect(this.ctx.destination);
        }
        if (this.ctx.state === 'suspended') {
            this.ctx.resume();
        }
    }

    // Son de succès : arpège ascendant 8-bit joyeux
    playSuccess(combo = 1) {
        this.init();
        const baseFreq = Math.min(520 + (combo * 60), 1100);
        const now = this.ctx.currentTime;

        const osc1 = this.ctx.createOscillator();
        const osc2 = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc1.type = 'triangle';
        osc2.type = 'sine';

        osc1.frequency.setValueAtTime(baseFreq, now);
        osc1.frequency.setValueAtTime(baseFreq * 1.25, now + 0.08);
        osc1.frequency.setValueAtTime(baseFreq * 1.5, now + 0.16);

        osc2.frequency.setValueAtTime(baseFreq * 2, now + 0.16);

        gain.gain.setValueAtTime(0.55, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.38);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(this.master);

        osc1.start(now);
        osc2.start(now + 0.16);
        osc1.stop(now + 0.38);
        osc2.stop(now + 0.38);
    }

    // Son d'erreur : Buzzer rétro moqueur avec distorsion descendante
    playError() {
        this.init();
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.linearRampToValueAtTime(80, now + 0.35);

        gain.gain.setValueAtTime(0.6, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);

        osc.connect(gain);
        gain.connect(this.master);

        osc.start(now);
        osc.stop(now + 0.4);
    }

    // Clic tactile
    playClick() {
        this.init();
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'square';
        osc.frequency.setValueAtTime(450, now);
        osc.frequency.exponentialRampToValueAtTime(120, now + 0.05);

        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.05);

        osc.connect(gain);
        gain.connect(this.master);

        osc.start(now);
        osc.stop(now + 0.05);
    }

    // Tic-tac d'urgence chrono
    playTick() {
        this.init();
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(850, now);

        gain.gain.setValueAtTime(0.35, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + 0.06);

        osc.connect(gain);
        gain.connect(this.master);

        osc.start(now);
        osc.stop(now + 0.06);
    }

    // Fanfare de Victoire
    playVictory() {
        this.init();
        const notes = [440, 554, 659, 880];
        notes.forEach((freq, i) => {
            const now = this.ctx.currentTime + (i * 0.12);
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(freq, now);
            gain.gain.setValueAtTime(0.5, now);
            gain.gain.exponentialRampToValueAtTime(0.001, now + 0.35);
            osc.connect(gain);
            gain.connect(this.master);
            osc.start(now);
            osc.stop(now + 0.35);
        });
    }
}

const sound = new ArcadeSound();

// 🛡️ GUARD GSAP — le jeu fonctionne même si le CDN est bloqué / hors-ligne
if (typeof gsap === 'undefined') {
    window.gsap = {
        to: (target, opts) => { if (opts && typeof opts.onComplete === 'function') opts.onComplete(); },
        fromTo: (target, from, to) => { if (to && typeof to.onComplete === 'function') to.onComplete(); },
        set: () => {}
    };
}

// 🌍 SYSTÈME DE LANGUES (FR / EN) — paramètre sauvegardé en localStorage
const I18N = {
    fr: {
        doc_title: '⚡ KWIZZ — Arcade Battle ⚡',
        menu_badge: 'ARCADE MODE',
        menu_title: 'CHOISIS TON DÉFI',
        diff_easy: '🟢 FACILE (15s)',
        diff_medium: '🟡 MOYEN (10s)',
        diff_hard: '🔴 HARDCORE (6s)',
        cat_sport: 'SPORT',
        cat_cinema: 'CINÉMA',
        cat_tech: 'DEV / TECH',
        cat_histoire: 'HISTOIRE',
        cat_science: 'SCIENCES',
        cat_musique: 'MUSIQUE',
        cat_culture: 'CULTURE',
        cat_gastronomie: 'FOOD',
        hud_high_title: 'Meilleur score enregistré',
        mode_title: 'Changer le mode clair / sombre',
        lang_title: 'Changer de langue / Switch language',
        loading: 'Chargement de la question...',
        question_of: (n, total) => `QUESTION ${n} / ${total}`,
        combo: (n) => `🔥 COMBO x${n}!`,
        points: (p) => `+${p} PTS!`,
        rank_ko: 'K.O. - GAME OVER',
        rank_s: 'S-RANG : LÉGENDAIRE !',
        rank_a: 'A-RANG : CHAMPION !',
        rank_b: 'B-RANG : APPRENTI !',
        score_details: (c, total, hi) => `${c} / ${total} Bonnes réponses • High Score: ${hi} PTS`,
        result_badge: (icon, cat) => `${icon} ${cat}`,
        restart: '🔄 REJOUER',
        menu: '🏠 MENU',
        share_title: '🔥 DÉFIE TES AMIS !',
        share_wa: '💬 WhatsApp',
        share_x: '𝕏 Partager',
        share_tg: '✈️ Telegram',
        share_fb: '📘 Facebook',
        share_copy: '📋 Copier Score',
        share_more: '📲 Plus',
        toast_copy: 'Score copié dans le presse-papier ! 🎯',
        toast_share_err: 'Partage impossible sur cet appareil 😕',
        daily_title: '⚡ QUIZ DU JOUR',
        daily_sub: 'Même défi pour tous • 10s / question',
        daily_cta: 'JOUER ➜',
        daily_todo: 'Pas encore joué aujourd\'hui',
        daily_done: (score, correct) => `✅ Déjà joué : ${score} pts (${correct}/11)`,
        joker_title: 'Joker 50/50 — élimine 2 mauvaises réponses (1 par partie)',
        menu_badges: '🎖️ MES BADGES',
        badges_empty: 'Joue pour débloquer tes badges !',
        badges_unlocked: '🎖️ Nouveaux badges débloqués :',
        diff_label: { easy: 'FACILE', medium: 'MOYEN', hard: 'HARDCORE' },
        share_text: (score, c, total, cat, diff) => `⚡ J'ai marqué ${score} pts sur KWIZZ — ${c}/${total} en ${cat} (${diff}) ! Peux-tu battre mon score ? 🎮`
    },
    en: {
        doc_title: '⚡ KWIZZ — Arcade Battle ⚡',
        menu_badge: 'ARCADE MODE',
        menu_title: 'CHOOSE YOUR CHALLENGE',
        diff_easy: '🟢 EASY (15s)',
        diff_medium: '🟡 MEDIUM (10s)',
        diff_hard: '🔴 HARDCORE (6s)',
        cat_sport: 'SPORT',
        cat_cinema: 'CINEMA',
        cat_tech: 'DEV / TECH',
        cat_histoire: 'HISTORY',
        cat_science: 'SCIENCE',
        cat_musique: 'MUSIC',
        cat_culture: 'CULTURE',
        cat_gastronomie: 'FOOD',
        hud_high_title: 'Best recorded score',
        mode_title: 'Toggle light / dark mode',
        lang_title: 'Switch language / Changer de langue',
        loading: 'Loading question...',
        question_of: (n, total) => `QUESTION ${n} / ${total}`,
        combo: (n) => `🔥 COMBO x${n}!`,
        points: (p) => `+${p} PTS!`,
        rank_ko: 'K.O. - GAME OVER',
        rank_s: 'S-RANK: LEGENDARY!',
        rank_a: 'A-RANK: CHAMPION!',
        rank_b: 'B-RANK: APPRENTICE!',
        score_details: (c, total, hi) => `${c} / ${total} Correct answers • High Score: ${hi} PTS`,
        result_badge: (icon, cat) => `${icon} ${cat}`,
        restart: '🔄 REPLAY',
        menu: '🏠 MENU',
        share_title: '🔥 CHALLENGE YOUR FRIENDS!',
        share_wa: '💬 WhatsApp',
        share_x: '𝕏 Share',
        share_tg: '✈️ Telegram',
        share_fb: '📘 Facebook',
        share_copy: '📋 Copy Score',
        share_more: '📲 More',
        toast_copy: 'Score copied to clipboard! 🎯',
        toast_share_err: 'Sharing not available on this device 😕',
        daily_title: '⚡ DAILY QUIZ',
        daily_sub: 'Same challenge for everyone • 10s / question',
        daily_cta: 'PLAY ➜',
        daily_todo: 'Not played yet today',
        daily_done: (score, correct) => `✅ Already played: ${score} pts (${correct}/11)`,
        joker_title: '50/50 Joker — removes 2 wrong answers (1 per game)',
        menu_badges: '🎖️ MY BADGES',
        badges_empty: 'Play to unlock badges!',
        badges_unlocked: '🎖️ New badges unlocked:',
        diff_label: { easy: 'EASY', medium: 'MEDIUM', hard: 'HARDCORE' },
        share_text: (score, c, total, cat, diff) => `⚡ I scored ${score} pts on KWIZZ — ${c}/${total} in ${cat} (${diff})! Can you beat my score? 🎮`
    }
};

// 🏷️ Métadonnées des catégories (icônes des thèmes)
const CAT_META = {
    sport: { icon: '⚽' },
    cinema: { icon: '🎬' },
    tech: { icon: '👾' },
    histoire: { icon: '🏰' },
    science: { icon: '🧪' },
    musique: { icon: '🎸' },
    culture: { icon: '📚' },
    gastronomie: { icon: '🍕' }
};

// 🔀 Mélange unbiased (Fisher-Yates)
function shuffleArray(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// 🌱 RNG SEEDÉ — Quiz du Jour : même thème + mêmes questions pour tous, chaque jour
function seedFromString(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 16777619);
    }
    return h >>> 0;
}

function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
        a |= 0; a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}

function seededShuffle(arr, rng) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(rng() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

// 📅 Tirage du jour : thème imposé + 11 questions (4 faciles / 4 moyennes / 3 difficiles)
function selectDailyQuestions(dateKey) {
    const rng = mulberry32(seedFromString('kwizz-' + dateKey));
    const categories = Object.keys(QUESTIONS_DB);
    const category = categories[Math.floor(rng() * categories.length)];
    const catData = QUESTIONS_DB[category];

    const pools = {
        easy: seededShuffle(catData.easy || [], rng),
        medium: seededShuffle(catData.medium || [], rng),
        hard: seededShuffle(catData.hard || [], rng)
    };

    const plan = ['easy', 'easy', 'easy', 'easy', 'medium', 'medium', 'medium', 'medium', 'hard', 'hard', 'hard'];
    const cursors = { easy: 0, medium: 0, hard: 0 };
    const seen = new Set();
    const selected = [];

    const pickFrom = (level) => {
        const pool = pools[level];
        while (cursors[level] < pool.length) {
            const q = pool[cursors[level]++];
            if (!seen.has(q.q)) {
                seen.add(q.q);
                selected.push(q);
                return true;
            }
        }
        return false;
    };

    for (const level of plan) {
        if (selected.length >= 11) break;
        pickFrom(level);
    }
    for (const level of ['easy', 'medium', 'hard']) {
        while (selected.length < 11 && cursors[level] < pools[level].length) {
            if (!pickFrom(level)) break;
        }
        if (selected.length >= 11) break;
    }

    return { category, questions: seededShuffle(selected, rng) };
}

function getDailyStatus() {
    try {
        return JSON.parse(localStorage.getItem('kwizz_daily_' + getTodayKey()) || 'null');
    } catch (e) { return null; }
}

// 🎖️ BADGES / SUCCÈS
const BADGES = [
    { id: 'first_game', icon: '🎯', fr: 'Première Partie', en: 'First Game', test: () => true },
    { id: 'combo3', icon: '🔥', fr: 'Combo x3', en: 'Combo x3', test: (c) => c.maxStreak >= 3 },
    { id: 'combo5', icon: '⚡', fr: 'Combo x5', en: 'Combo x5', test: (c) => c.maxStreak >= 5 },
    { id: 'perfect', icon: '👑', fr: 'Sans Faute', en: 'Flawless', test: (c) => c.correctCount === c.total && c.total > 0 },
    { id: 'thousander', icon: '💎', fr: 'Millier', en: '1000+ Club', test: (c) => c.score >= 1000 },
    { id: 'explorer', icon: '🏅', fr: 'Explorateur', en: 'Explorer', test: (c) => c.playedThemes.length >= 8 },
    { id: 'daily', icon: '📅', fr: 'Quotidien', en: 'Daily Player', test: (c) => c.daily },
    { id: 'joker_win', icon: '💡', fr: 'Astucieux', en: 'Shrewd', test: (c) => c.jokerUsed && c.correctCount >= 7 }
];

function loadBadges() {
    try { return JSON.parse(localStorage.getItem('kwizz_badges') || '{}'); }
    catch (e) { return {}; }
}

function saveBadges(b) {
    localStorage.setItem('kwizz_badges', JSON.stringify(b));
}

function getPlayedThemes() {
    try { return JSON.parse(localStorage.getItem('kwizz_played_themes') || '[]'); }
    catch (e) { return []; }
}

function checkBadges(ctx) {
    const owned = loadBadges();
    const newly = [];
    for (const badge of BADGES) {
        if (!owned[badge.id] && badge.test(ctx)) {
            owned[badge.id] = true;
            newly.push(badge);
        }
    }
    if (newly.length) saveBadges(owned);
    return newly;
}

function renderBadgeStrip() {
    const owned = loadBadges();
    const strip = document.getElementById('badge-strip');
    if (!strip) return;
    const unlocked = BADGES.filter(b => owned[b.id]);
    strip.innerHTML = unlocked.length
        ? unlocked.map(b => `<span class="badge-chip" title="${lang === 'fr' ? b.fr : b.en}">${b.icon}</span>`).join('')
        : `<span class="badge-chip empty" title="${t('badges_empty')}">🎖️</span>`;
}

let lang = localStorage.getItem('kwizz_lang') || 'fr';

// Traduction : t('clé') ou t('clé', args...) pour les chaînes dynamiques
function t(key, ...args) {
    const dict = I18N[lang] || I18N.fr;
    const val = dict[key] !== undefined ? dict[key] : I18N.fr[key];
    if (typeof val === 'function') return val(...args);
    return val !== undefined ? val : key;
}

// Applique la langue à tout le UI (éléments data-i18n / data-i18n-title)
function applyI18n() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        el.title = t(el.getAttribute('data-i18n-title'));
    });
    document.documentElement.lang = lang;
    document.title = t('doc_title');
    const langBtn = document.getElementById('toggle-lang');
    if (langBtn) langBtn.textContent = lang === 'fr' ? '🌐 FR' : '🌐 EN';
}

// 🔔 Notification toast
function showToast(msg) {
    dom.toastMsg.textContent = msg;
    dom.toastMsg.classList.add('show');
    setTimeout(() => dom.toastMsg.classList.remove('show'), 2200);
}

// 🎮 ÉTAT DU JEU
let gameState = {
    category: 'sport',
    difficulty: 'easy',
    difficultyTime: 15, // secondes
    questions: [],
    currentIndex: 0,
    score: 0,
    correctCount: 0,
    lives: 3,
    streak: 0,
    timer: null,
    timeLeft: 15,
    isAnswered: false,
    daily: false,
    dailyDate: null,
    maxStreak: 0,
    jokers: 1,
    jokerUsed: false,
    highScore: parseInt(localStorage.getItem('kwizz_high_score') || '0', 10)
};

// ⏳ Délai de transition entre les questions (verrou de double-réponse)
const NEXT_DELAY = 850;

// 📌 SÉLECTEURS DU DOM
const dom = {
    html: document.documentElement,
    globalHighScore: document.getElementById('global-high-score'),
    modeToggle: document.getElementById('toggle-mode'),
    langToggle: document.getElementById('toggle-lang'),
    logoHome: document.getElementById('logo-home'),
    
    // Écrans
    menuArea: document.getElementById('menu-area'),
    gameArea: document.getElementById('game-area'),
    resultArea: document.getElementById('result-area'),

    // Gameplay
    diffButtons: document.querySelectorAll('.diff-btn'),
    catCards: document.querySelectorAll('.cat-card'),
    qCounter: document.getElementById('q-counter'),
    questionTitle: document.getElementById('question-title'),
    optionsContainer: document.getElementById('options-container'),
    timerBar: document.getElementById('timer-bar'),
    liveScore: document.getElementById('live-score'),
    comboBadge: document.getElementById('combo-badge'),
    catPillIcon: document.getElementById('cat-pill-icon'),
    catPillName: document.getElementById('cat-pill-name'),
    dailyCard: document.getElementById('daily-card'),
    dailyIcon: document.getElementById('daily-icon'),
    dailyStatus: document.getElementById('daily-status'),
    badgeStrip: document.getElementById('badge-strip'),
    jokerBtn: document.getElementById('joker-btn'),
    jokerCount: document.getElementById('joker-count'),
    lives: [
        document.getElementById('heart-1'),
        document.getElementById('heart-2'),
        document.getElementById('heart-3')
    ],

    // Résultat
    categoryBadgeEnd: document.getElementById('category-badge-end'),
    rankBadge: document.getElementById('rank-badge'),
    rankTitle: document.getElementById('rank-title'),
    finalScore: document.getElementById('final-score'),
    scoreDetails: document.getElementById('score-details'),
    badgesEnd: document.getElementById('badges-end'),
    restartBtn: document.getElementById('restart-btn'),
    menuBtn: document.getElementById('menu-btn'),

    // Partage Réseaux Sociaux
    shareWhatsapp: document.getElementById('share-whatsapp'),
    shareTwitter: document.getElementById('share-twitter'),
    shareTelegram: document.getElementById('share-telegram'),
    shareFacebook: document.getElementById('share-fb'),
    shareNative: document.getElementById('share-native'),
    shareCopy: document.getElementById('share-copy'),
    toastMsg: document.getElementById('toast-msg')
};

// Initialisation du High Score
dom.globalHighScore.textContent = gameState.highScore;

// Applique la langue sauvegardée au démarrage
applyI18n();
updateDailyCard();
renderBadgeStrip();
updateJokerBtn();

// 🌓 DARK / LIGHT MODE SWITCHER
dom.modeToggle.addEventListener('click', () => {
    sound.playClick();
    const currentMode = dom.html.getAttribute('data-mode');
    const newMode = currentMode === 'dark' ? 'light' : 'dark';
    dom.html.setAttribute('data-mode', newMode);
});

// 🌐 PARAMÈTRE : CHANGEMENT DE LANGUE (FR / EN)
dom.langToggle.addEventListener('click', () => {
    sound.playClick();
    lang = lang === 'fr' ? 'en' : 'fr';
    localStorage.setItem('kwizz_lang', lang);
    applyI18n();
});

// 📅 QUIZ DU JOUR : même défi pour tous (tirage seedé par la date)
dom.dailyCard.addEventListener('click', () => {
    sound.playClick();
    const dateKey = getTodayKey();
    const daily = selectDailyQuestions(dateKey);
    gameState.dailyDate = dateKey;
    gameState.category = daily.category;
    dom.html.setAttribute('data-theme', daily.category);
    gsap.to(dom.menuArea, {
        scale: 0.95,
        opacity: 0,
        duration: 0.25,
        onComplete: () => startBattle(daily.questions)
    });
});

// 💡 JOKER 50/50 : élimine 2 mauvaises réponses (1 par partie)
dom.jokerBtn.addEventListener('click', () => {
    if (gameState.jokers <= 0 || gameState.isAnswered) return;
    sound.playClick();
    gameState.jokers--;
    gameState.jokerUsed = true;
    updateJokerBtn();

    const q = gameState.questions[gameState.currentIndex];
    const activeButtons = [...dom.optionsContainer.querySelectorAll('.opt-btn:not(.eliminated)')];
    const wrongButtons = activeButtons.filter(b => b.dataset.text !== q.a);
    shuffleArray(wrongButtons).slice(0, 2).forEach(b => {
        b.classList.add('eliminated');
        b.disabled = true;
    });
});

// Logo retour au menu
dom.logoHome.addEventListener('click', () => {
    sound.playClick();
    showMenu();
});

// SÉLECTION DE DIFFICULTÉ
dom.diffButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        sound.playClick();
        dom.diffButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        gameState.difficultyTime = parseInt(btn.getAttribute('data-time'), 10);
        gameState.difficulty = btn.getAttribute('data-diff');
    });
});

// 🎯 SÉLECTION DES 11 QUESTIONS SELON LA DIFFICULTÉ (sans doublons, avec repli)
function select11Questions(category, difficulty) {
    const catData = QUESTIONS_DB[category];
    if (!catData) return [];

    const pools = {
        easy: shuffleArray(catData.easy || []),
        medium: shuffleArray(catData.medium || []),
        hard: shuffleArray(catData.hard || [])
    };

    // Répartition cible : ordre de priorité des niveaux sur les 11 questions
    const plans = {
        easy: ['easy', 'easy', 'easy', 'easy', 'easy', 'easy', 'easy', 'medium', 'medium', 'medium', 'medium'],
        medium: ['medium', 'medium', 'medium', 'medium', 'medium', 'medium', 'easy', 'easy', 'easy', 'hard', 'hard'],
        hard: ['hard', 'hard', 'hard', 'hard', 'hard', 'medium', 'medium', 'medium', 'medium', 'medium', 'easy']
    };
    const plan = plans[difficulty] || plans.easy;

    const cursors = { easy: 0, medium: 0, hard: 0 };
    const seen = new Set();
    const selected = [];

    const pickFrom = (level) => {
        const pool = pools[level];
        while (cursors[level] < pool.length) {
            const q = pool[cursors[level]++];
            if (!seen.has(q.q)) {
                seen.add(q.q);
                selected.push(q);
                return true;
            }
        }
        return false;
    };

    // 1) Tirage selon la répartition cible
    for (const level of plan) {
        if (selected.length >= 11) break;
        pickFrom(level);
    }

    // 2) Repli : complète avec les questions restantes (aucun doublon possible)
    for (const level of ['easy', 'medium', 'hard']) {
        while (selected.length < 11 && cursors[level] < pools[level].length) {
            if (!pickFrom(level)) break;
        }
        if (selected.length >= 11) break;
    }

    // 3) Mélange final
    return shuffleArray(selected);
}

// SÉLECTION DE CATÉGORIE & LANCEMENT
dom.catCards.forEach(card => {
    card.addEventListener('click', () => {
        sound.playClick();
        const cat = card.getAttribute('data-cat');
        gameState.category = cat;
        dom.html.setAttribute('data-theme', cat);

        gsap.to(dom.menuArea, {
            scale: 0.95,
            opacity: 0,
            duration: 0.25,
            onComplete: startBattle
        });
    });
});

// 🚀 DÉMARRAGE DU JEU (11 QUESTIONS — ou le défi du jour)
function startBattle(dailyQuestions = null) {
    dom.menuArea.style.display = 'none';
    dom.resultArea.style.display = 'none';
    dom.gameArea.style.display = 'block';

    gameState.daily = !!dailyQuestions;
    gameState.currentIndex = 0;
    gameState.score = 0;
    gameState.correctCount = 0;
    gameState.lives = 3;
    gameState.streak = 0;
    gameState.maxStreak = 0;
    gameState.jokers = 1;
    gameState.jokerUsed = false;
    gameState.isAnswered = false;

    if (dailyQuestions) {
        // Défi du jour : questions imposées + rythme fixe de 10s
        gameState.questions = dailyQuestions;
        gameState.difficultyTime = 10;
    } else {
        // Sélectionne 11 questions en fonction du thème et de la difficulté
        gameState.questions = select11Questions(gameState.category, gameState.difficulty);
    }

    // Réinitialise les 3 cœurs
    dom.lives.forEach(heart => {
        heart.textContent = '❤️';
        heart.style.opacity = '1';
        heart.style.transform = 'scale(1)';
    });

    dom.liveScore.textContent = '0';
    dom.comboBadge.style.display = 'none';

    // Pillule du thème en cours (icône + nom traduit)
    const meta = CAT_META[gameState.category] || { icon: '🎮' };
    dom.catPillIcon.textContent = meta.icon;
    dom.catPillName.textContent = t('cat_' + gameState.category);

    updateJokerBtn();

    gsap.fromTo(dom.gameArea, 
        { scale: 0.9, opacity: 0 }, 
        { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.4)", clearProps: "all" }
    );

    loadNextQuestion();
}

// 🎯 CHARGEMENT D'UNE QUESTION
function loadNextQuestion() {
    clearInterval(gameState.timer);
    gameState.isAnswered = false;
    dom.gameArea.style.opacity = '1';

    const q = gameState.questions[gameState.currentIndex];
    const totalQ = gameState.questions.length;
    dom.qCounter.textContent = t('question_of', gameState.currentIndex + 1, totalQ);
    dom.questionTitle.textContent = q.q;

    gsap.fromTo(dom.questionTitle, { y: -8, opacity: 0 }, { y: 0, opacity: 1, duration: 0.2, clearProps: "all" });

    // Génération des 4 boutons d'options 3D
    dom.optionsContainer.innerHTML = '';
    const letters = ['A', 'B', 'C', 'D'];
    const shuffledOptions = shuffleArray(q.options);

    shuffledOptions.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'opt-btn';
        btn.dataset.text = opt;
        btn.innerHTML = `
            <span class="opt-letter">${letters[idx]}</span>
            <span>${opt}</span>
        `;
        btn.addEventListener('click', () => handleAnswer(opt, q.a, btn));
        dom.optionsContainer.appendChild(btn);

        gsap.fromTo(btn, 
            { y: 12, opacity: 0 },
            { 
                y: 0, 
                opacity: 1, 
                duration: 0.2, 
                delay: idx * 0.04, 
                ease: "power2.out",
                clearProps: "all"
            }
        );
    });

    startQuestionTimer();
}

// ⏱️ GESTION DU TIMER ARCADE
function startQuestionTimer() {
    gameState.timeLeft = gameState.difficultyTime;
    dom.timerBar.classList.remove('panic');
    dom.timerBar.style.width = '100%';

    const totalSeconds = gameState.difficultyTime;
    const intervalMs = 100;
    let remainingMs = totalSeconds * 1000;

    gameState.timer = setInterval(() => {
        remainingMs -= intervalMs;
        gameState.timeLeft = Math.max(0, remainingMs / 1000);
        const percent = Math.max(0, (remainingMs / (totalSeconds * 1000)) * 100);
        dom.timerBar.style.width = `${percent}%`;

        // Alerte panique sous 35% de temps restant
        if (percent < 35 && !dom.timerBar.classList.contains('panic')) {
            dom.timerBar.classList.add('panic');
        }

        // Bips de stress dans les 3 dernières secondes
        if (remainingMs <= 3000 && remainingMs % 1000 < 100 && remainingMs > 0) {
            sound.playTick();
        }

        if (remainingMs <= 0) {
            clearInterval(gameState.timer);
            timeOutAnswer();
        }
    }, intervalMs);
}

// 💥 TEMPS ÉCOULÉ
function timeOutAnswer() {
    if (gameState.isAnswered) return;
    gameState.isAnswered = true;
    sound.playError();
    triggerScreenShake();

    const correctAns = gameState.questions[gameState.currentIndex].a;
    highlightCorrectOption(correctAns);
    loseLife();
}

// ⚡ VÉRIFICATION DE LA RÉPONSE
function handleAnswer(selected, correct, clickedBtn) {
    if (gameState.isAnswered) return;
    gameState.isAnswered = true;
    clearInterval(gameState.timer);

    const allButtons = dom.optionsContainer.querySelectorAll('.opt-btn');
    allButtons.forEach(b => b.disabled = true);

    if (selected === correct) {
        // RÉUSSITE 🌟 (+ bonus de rapidité ⚡)
        clickedBtn.classList.add('correct');
        gameState.correctCount++;
        gameState.streak++;
        gameState.maxStreak = Math.max(gameState.maxStreak, gameState.streak);

        const timeBonus = Math.round(gameState.timeLeft * 5);
        const streakBonus = gameState.streak > 1 ? (gameState.streak * 50) : 0;
        const points = 100 + streakBonus + timeBonus;
        gameState.score += points;

        sound.playSuccess(gameState.streak);
        showFloatingScore(clickedBtn, t('points', points) + (timeBonus > 0 ? ' ⚡' : ''));

        if (gameState.streak >= 2) {
            dom.comboBadge.textContent = t('combo', gameState.streak);
            dom.comboBadge.style.display = 'inline-block';
            gsap.fromTo(dom.comboBadge, { scale: 0.6 }, { scale: 1, duration: 0.2, ease: "back.out(2)" });
        }

        dom.liveScore.textContent = gameState.score;
        proceedToNext();
    } else {
        // ERREUR ❌
        clickedBtn.classList.add('wrong');
        sound.playError();
        triggerScreenShake();
        gameState.streak = 0;
        dom.comboBadge.style.display = 'none';

        highlightCorrectOption(correct);
        loseLife();
    }
}

function highlightCorrectOption(correctText) {
    const allButtons = dom.optionsContainer.querySelectorAll('.opt-btn');
    allButtons.forEach(b => {
        // Correspondance EXACTE (évite les faux positifs sur sous-chaîne)
        if (b.dataset.text === correctText) {
            b.classList.add('correct');
        }
    });
}

function loseLife() {
    gameState.lives--;
    const heartToBreak = dom.lives[gameState.lives];
    if (heartToBreak) {
        gsap.to(heartToBreak, {
            scale: 1.4,
            duration: 0.15,
            yoyo: true,
            repeat: 1,
            onComplete: () => {
                heartToBreak.textContent = '🖤';
                heartToBreak.style.opacity = '0.35';
            }
        });
    }

    if (gameState.lives <= 0) {
        setTimeout(endBattle, NEXT_DELAY);
    } else {
        proceedToNext();
    }
}

function proceedToNext() {
    setTimeout(() => {
        gameState.currentIndex++;
        if (gameState.currentIndex < gameState.questions.length && gameState.lives > 0) {
            gsap.to(dom.gameArea, {
                opacity: 0.4,
                duration: 0.15,
                onComplete: () => {
                    loadNextQuestion();
                    gsap.to(dom.gameArea, { opacity: 1, duration: 0.2, clearProps: "all" });
                }
            });
        } else {
            endBattle();
        }
    }, NEXT_DELAY);
}

// 💫 POPUP DE SCORE FLOTTANT
function showFloatingScore(targetElement, text) {
    const rect = targetElement.getBoundingClientRect();
    const popup = document.createElement('div');
    popup.className = 'floating-points';
    popup.textContent = text;
    popup.style.left = `${rect.left + rect.width / 2 - 40}px`;
    popup.style.top = `${rect.top}px`;
    document.body.appendChild(popup);

    gsap.fromTo(popup, 
        { y: 0, opacity: 1, scale: 0.7 },
        { 
            y: -50, 
            opacity: 0, 
            scale: 1.3, 
            duration: 0.8, 
            ease: "power2.out",
            onComplete: () => popup.remove() 
        }
    );
}

// 📳 TREMBLEMENT D'ÉCRAN
function triggerScreenShake() {
    dom.gameArea.classList.add('screen-shake');
    setTimeout(() => dom.gameArea.classList.remove('screen-shake'), 400);
}

// 🏆 FIN DU COMBAT & RANG ARCADE (SUR 11 QUESTIONS)
function endBattle() {
    clearInterval(gameState.timer);

    gsap.to(dom.gameArea, {
        scale: 0.95,
        opacity: 0,
        duration: 0.25,
        onComplete: () => {
            dom.gameArea.style.display = 'none';
            dom.resultArea.style.display = 'block';

            // Sauvegarde meilleur score
            if (gameState.score > gameState.highScore) {
                gameState.highScore = gameState.score;
                localStorage.setItem('kwizz_high_score', gameState.highScore.toString());
                dom.globalHighScore.textContent = gameState.highScore;
            }

            // 📅 Sauvegarde du défi du jour (meilleur score de la journée)
            if (gameState.daily) {
                const prev = getDailyStatus();
                if (!prev || gameState.score > prev.score) {
                    localStorage.setItem('kwizz_daily_' + gameState.dailyDate, JSON.stringify({
                        score: gameState.score,
                        correct: gameState.correctCount,
                        date: gameState.dailyDate
                    }));
                }
            }

            // 🎖️ Thèmes explorés + badges
            const playedThemes = new Set([...getPlayedThemes(), gameState.category]);
            localStorage.setItem('kwizz_played_themes', JSON.stringify([...playedThemes]));

            const newlyBadges = checkBadges({
                correctCount: gameState.correctCount,
                total: gameState.questions.length,
                score: gameState.score,
                maxStreak: gameState.maxStreak,
                playedThemes: [...playedThemes],
                daily: gameState.daily,
                jokerUsed: gameState.jokerUsed
            });

            if (newlyBadges.length) {
                dom.badgesEnd.textContent = t('badges_unlocked') + ' ' +
                    newlyBadges.map(b => `${b.icon} ${lang === 'fr' ? b.fr : b.en}`).join(' • ');
                dom.badgesEnd.style.display = 'block';
            } else {
                dom.badgesEnd.style.display = 'none';
            }

            // Badge du thème en cours + Rang Arcade
            const endMeta = CAT_META[gameState.category] || { icon: '🎮' };
            dom.categoryBadgeEnd.textContent = t('result_badge', endMeta.icon, t('cat_' + gameState.category));

            let rankEmoji = '🎖️';
            let rankText = t('rank_b');

            if (gameState.lives <= 0) {
                rankEmoji = '💀';
                rankText = t('rank_ko');
            } else if (gameState.correctCount >= 10) {
                rankEmoji = '👑';
                rankText = t('rank_s');
                sound.playVictory();
            } else if (gameState.correctCount >= 7) {
                rankEmoji = '🏆';
                rankText = t('rank_a');
                sound.playVictory();
            } else {
                rankEmoji = '🎖️';
                rankText = t('rank_b');
            }

            dom.rankBadge.textContent = rankEmoji;
            dom.rankTitle.textContent = rankText;
            dom.finalScore.textContent = gameState.score;
            dom.scoreDetails.textContent = t('score_details', gameState.correctCount, gameState.questions.length, gameState.highScore);

            gsap.fromTo(dom.resultArea,
                { scale: 0.85, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)", clearProps: "all" }
            );
        }
    });
}

// BOUTONS REJOUER ET MENU
dom.restartBtn.addEventListener('click', () => {
    sound.playClick();
    startBattle();
});

dom.menuBtn.addEventListener('click', () => {
    sound.playClick();
    showMenu();
});

// 📣 PARTAGE RÉSEAUX SOCIAUX (score + thème + difficulté)
function buildShareText() {
    const total = gameState.questions.length;
    const diffLabels = t('diff_label');
    return t('share_text', gameState.score, gameState.correctCount, total,
        t('cat_' + gameState.category), diffLabels[gameState.difficulty] || gameState.difficulty);
}

dom.shareWhatsapp.addEventListener('click', () => {
    sound.playClick();
    window.open(`https://wa.me/?text=${encodeURIComponent(buildShareText())}`, '_blank', 'noopener');
});

dom.shareTwitter.addEventListener('click', () => {
    sound.playClick();
    window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(buildShareText())}`, '_blank', 'noopener');
});

dom.shareTelegram.addEventListener('click', () => {
    sound.playClick();
    window.open(`https://t.me/share/url?text=${encodeURIComponent(buildShareText())}`, '_blank', 'noopener');
});

dom.shareFacebook.addEventListener('click', () => {
    sound.playClick();
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(location.href)}&quote=${encodeURIComponent(buildShareText())}`, '_blank', 'noopener');
});

dom.shareCopy.addEventListener('click', async () => {
    sound.playClick();
    const text = buildShareText();
    try {
        await navigator.clipboard.writeText(text);
        showToast(t('toast_copy'));
    } catch (e) {
        // Fallback navigateurs anciens / contexte non sécurisé
        const ta = document.createElement('textarea');
        ta.value = text;
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); showToast(t('toast_copy')); }
        catch (e2) { showToast(t('toast_share_err')); }
        ta.remove();
    }
});

dom.shareNative.addEventListener('click', async () => {
    sound.playClick();
    if (navigator.share) {
        try {
            await navigator.share({ title: 'KWIZZ', text: buildShareText() });
        } catch (e) { /* annulé par l'utilisateur */ }
    } else {
        showToast(t('toast_share_err'));
    }
});

// Masque le partage natif si le navigateur ne le supporte pas
if (!navigator.share && dom.shareNative) {
    dom.shareNative.style.display = 'none';
}

// 📅 État de la carte Quiz du Jour (thème du jour + statut)
function updateDailyCard() {
    const dateKey = getTodayKey();
    const daily = selectDailyQuestions(dateKey);
    const meta = CAT_META[daily.category] || { icon: '🎮' };
    dom.dailyIcon.textContent = meta.icon;

    const status = getDailyStatus();
    if (status) {
        dom.dailyStatus.textContent = t('daily_done', status.score, status.correct);
        dom.dailyCard.classList.add('done');
    } else {
        dom.dailyStatus.textContent = t('daily_todo');
        dom.dailyCard.classList.remove('done');
    }
}

// 💡 Compteur du joker 50/50
function updateJokerBtn() {
    dom.jokerCount.textContent = gameState.jokers;
    dom.jokerBtn.classList.toggle('exhausted', gameState.jokers <= 0);
}

function showMenu() {
    clearInterval(gameState.timer);
    updateDailyCard();
    renderBadgeStrip();
    gsap.to([dom.gameArea, dom.resultArea], {
        opacity: 0,
        duration: 0.2,
        onComplete: () => {
            dom.gameArea.style.display = 'none';
            dom.resultArea.style.display = 'none';
            dom.menuArea.style.display = 'block';
            gsap.fromTo(dom.menuArea, { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, clearProps: "all" });
        }
    });
}
