/**
 * ⚡ KWIZZ — Moteur de Jeu Arcade Gamifié ⚡
 * 11 Questions par thème sélectionnées selon la difficulté choisie (Facile, Moyen, Hardcore)
 * Audio Rétro WebAudio + GSAP + Vies + Streak Combos
 */

// 💾 STOCKAGE SÉCURISÉ (compatible iframe itch.io / navigation privée)
const safeStorage = (() => {
    const memory = new Map();
    return {
        getItem(key) {
            try {
                return window.localStorage.getItem(key);
            } catch (e) {
                return memory.has(key) ? memory.get(key) : null;
            }
        },
        setItem(key, value) {
            memory.set(key, String(value));
            try {
                window.localStorage.setItem(key, String(value));
            } catch (e) {}
        }
    };
})();

// 🔊 SYNTHÉTISEUR ARCADE 8-BIT (Web Audio API)
class ArcadeSound {
    constructor() {
        this.ctx = null;
        this.activeNodes = [];
        this.muted = safeStorage.getItem('kwizz_muted') === 'true';
    }

    setMuted(muted) {
        this.muted = Boolean(muted);
        safeStorage.setItem('kwizz_muted', this.muted ? 'true' : 'false');
        if (this.muted) {
            this.stopAll();
        }
    }

    init() {
        if (this.muted) return false;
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
        return true;
    }

    track(node) {
        this.activeNodes.push(node);
        node.onended = () => {
            const idx = this.activeNodes.indexOf(node);
            if (idx > -1) this.activeNodes.splice(idx, 1);
        };
        return node;
    }

    stopAll() {
        if (!this.activeNodes) return;
        this.activeNodes.forEach(node => {
            try { node.stop(); } catch (e) {}
            try { node.disconnect(); } catch (e) {}
        });
        this.activeNodes = [];
    }

    scheduleNote(freq, startTime, duration, type = 'triangle', maxGain = 0.35) {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, startTime);

        gain.gain.setValueAtTime(0.001, startTime);
        gain.gain.linearRampToValueAtTime(maxGain, startTime + 0.02);
        gain.gain.setValueAtTime(maxGain, startTime + Math.max(0.02, duration - 0.04));
        gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);

        osc.connect(gain);
        gain.connect(this.master);

        osc.start(startTime);
        osc.stop(startTime + duration);
        this.track(osc);
    }

    // Son de succès : arpège ascendant 8-bit joyeux
    playSuccess(combo = 1) {
        if (!this.init()) return;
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
        this.track(osc1);
        this.track(osc2);
    }

    // Son d'erreur : Buzzer rétro moqueur avec distorsion descendante
    playError() {
        if (!this.init()) return;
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
        this.track(osc);
    }

    // Clic tactile
    playClick() {
        if (!this.init()) return;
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
        this.track(osc);
    }

    // Tic-tac d'urgence chrono
    playTick() {
        if (!this.init()) return;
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
        this.track(osc);
    }

    // 👑 MUSIQUE DE VICTOIRE : fanfare entraînante 8-bit
    playVictoryMusic() {
        if (!this.init()) return;
        this.stopAll();
        const now = this.ctx.currentTime + 0.05;

        const melody = [
            { f: 523.25, t: 0.00, d: 0.12 }, // C5
            { f: 523.25, t: 0.14, d: 0.12 }, // C5
            { f: 523.25, t: 0.28, d: 0.12 }, // C5
            { f: 523.25, t: 0.42, d: 0.26 }, // C5 tenu
            { f: 415.30, t: 0.70, d: 0.20 }, // G#4
            { f: 466.16, t: 0.92, d: 0.20 }, // A#4
            { f: 523.25, t: 1.14, d: 0.22 }, // C5
            { f: 466.16, t: 1.38, d: 0.14 }, // A#4
            { f: 523.25, t: 1.54, d: 0.65 }  // C5 final victorieux
        ];

        melody.forEach(n => {
            this.scheduleNote(n.f, now + n.t, n.d, 'triangle', 0.4);
            this.scheduleNote(n.f * 1.5, now + n.t, n.d, 'sine', 0.18);
            this.scheduleNote(n.f / 2, now + n.t, n.d, 'square', 0.12);
        });
    }

    // Rétro-compatibilité
    playVictory() {
        this.playVictoryMusic();
    }

    // 💀 MUSIQUE DE DÉFAITE : mélodie mélancolique rétro Game Over
    playDefeatMusic() {
        if (!this.init()) return;
        this.stopAll();
        const now = this.ctx.currentTime + 0.05;

        const notes = [
            { f: 293.66, t: 0.00, d: 0.22, wave: 'sawtooth' }, // D4
            { f: 277.18, t: 0.24, d: 0.22, wave: 'sawtooth' }, // C#4
            { f: 261.63, t: 0.48, d: 0.24, wave: 'sawtooth' }, // C4
            { f: 246.94, t: 0.74, d: 0.45, wave: 'triangle' }, // B3
            // Chute finale sombre
            { f: 196.00, t: 1.25, d: 0.24, wave: 'sawtooth' }, // G3
            { f: 185.00, t: 1.51, d: 0.24, wave: 'sawtooth' }, // F#3
            { f: 174.61, t: 1.77, d: 0.26, wave: 'sawtooth' }, // F3
            { f: 130.81, t: 2.05, d: 0.75, wave: 'triangle' }  // C3 profond
        ];

        notes.forEach(n => {
            this.scheduleNote(n.f, now + n.t, n.d, n.wave, 0.35);
            if (n.t >= 1.25) {
                this.scheduleNote(n.f / 2, now + n.t, n.d, 'sine', 0.22);
            }
        });
    }

    // 🔥 MUSIQUE NOUVEAU RECORD : fanfare royale éclatante avec arpège ascendant
    playRecordMusic() {
        if (!this.init()) return;
        this.stopAll();
        const now = this.ctx.currentTime + 0.05;

        // Arpège ascendant rapide (montée d'énergie)
        const arpeggio = [
            { f: 261.63, t: 0.00 }, // C4
            { f: 329.63, t: 0.07 }, // E4
            { f: 392.00, t: 0.14 }, // G4
            { f: 523.25, t: 0.21 }, // C5
            { f: 659.25, t: 0.28 }, // E5
            { f: 783.99, t: 0.35 }, // G5
            { f: 1046.50, t: 0.42 } // C6
        ];
        arpeggio.forEach(n => {
            this.scheduleNote(n.f, now + n.t, 0.14, 'triangle', 0.38);
            this.scheduleNote(n.f * 2, now + n.t, 0.10, 'sine', 0.22);
        });

        // Fanfare d'accords majeurs triomphants
        const chords = [
            { fs: [523.25, 659.25, 783.99], t: 0.60, d: 0.18 },
            { fs: [587.33, 698.46, 880.00], t: 0.80, d: 0.18 },
            { fs: [659.25, 783.99, 987.77], t: 1.00, d: 0.18 },
            { fs: [783.99, 987.77, 1174.66], t: 1.22, d: 0.24 },
            { fs: [1046.50, 1318.51, 1567.98], t: 1.50, d: 0.85 }
        ];

        chords.forEach(c => {
            c.fs.forEach(freq => {
                this.scheduleNote(freq, now + c.t, c.d, 'triangle', 0.28);
                this.scheduleNote(freq / 2, now + c.t, c.d, 'square', 0.10);
            });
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
        doc_title: 'KWIZZ — Arcade Battle',
        menu_badge: 'ARCADE MODE',
        menu_title: 'CHOISIS TON DÉFI',
        diff_easy: 'FACILE (15s)',
        diff_medium: 'MOYEN (10s)',
        diff_hard: 'HARDCORE (6s)',
        cat_sport: 'SPORT',
        cat_cinema: 'CINÉMA',
        cat_tech: 'DEV / TECH',
        cat_histoire: 'HISTOIRE',
        cat_science: 'SCIENCES',
        cat_musique: 'MUSIQUE',
        cat_culture: 'CULTURE',
        cat_gastronomie: 'FOOD',
        hud_high_title: 'Meilleur score enregistré',
        sound_title: 'Activer ou couper le son',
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
        rank_record: 'RECORD BATTU ! 👑',
        new_record_tag: 'NOUVEAU RECORD',
        score_details: (c, total, hi) => `${c} / ${total} Bonnes réponses • High Score: ${hi} PTS`,
        result_badge: (icon, cat) => `${icon} ${cat}`,
        restart: 'REJOUER',
        menu: 'MENU',
        forfeit: 'ABANDONNER',
        forfeit_title: 'Abandonner la partie en cours',
        forfeit_modal_title: 'ABANDONNER LA PARTIE ?',
        forfeit_cancel: 'CONTINUER',
        forfeit_confirm: 'ABANDONNER',
        confirm_abandon: 'Es-tu sûr de vouloir abandonner la partie en cours ?',
        share_title: 'DÉFIE TES AMIS',
        share_wa: 'WhatsApp',
        share_x: 'Partager',
        share_tg: 'Telegram',
        share_fb: 'Facebook',
        share_copy: 'Copier Score',
        share_more: 'Plus',
        toast_copy: 'Score copié dans le presse-papier !',
        toast_share_err: 'Partage impossible sur cet appareil',
        daily_title: 'QUIZ DU JOUR',
        daily_sub: 'Même défi pour tous • 10s / question',
        daily_cta: 'JOUER',
        daily_todo: 'Pas encore joué aujourd\'hui',
        daily_done: (score, correct) => `Déjà joué : ${score} pts (${correct}/11)`,
        joker_title: 'Joker 50/50 — élimine 2 mauvaises réponses (1 par partie)',
        menu_badges: 'MES BADGES',
        badges_empty: 'Joue pour débloquer tes badges !',
        badges_unlocked: '🎖️ Nouveaux badges débloqués :',
        diff_label: { easy: 'FACILE', medium: 'MOYEN', hard: 'HARDCORE' },
        share_text: (score, c, total, cat, diff) => `⚡ J'ai marqué ${score} pts sur KWIZZ — ${c}/${total} en ${cat} (${diff}) ! Peux-tu battre mon score ? 🎮`
    },
    en: {
        doc_title: 'KWIZZ — Arcade Battle',
        menu_badge: 'ARCADE MODE',
        menu_title: 'CHOOSE YOUR CHALLENGE',
        diff_easy: 'EASY (15s)',
        diff_medium: 'MEDIUM (10s)',
        diff_hard: 'HARDCORE (6s)',
        cat_sport: 'SPORT',
        cat_cinema: 'CINEMA',
        cat_tech: 'DEV / TECH',
        cat_histoire: 'HISTORY',
        cat_science: 'SCIENCE',
        cat_musique: 'MUSIC',
        cat_culture: 'CULTURE',
        cat_gastronomie: 'FOOD',
        hud_high_title: 'Best recorded score',
        sound_title: 'Toggle sound on or off',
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
        rank_record: 'RECORD BROKEN! 👑',
        new_record_tag: 'NEW RECORD',
        score_details: (c, total, hi) => `${c} / ${total} Correct answers • High Score: ${hi} PTS`,
        result_badge: (icon, cat) => `${icon} ${cat}`,
        restart: 'REPLAY',
        menu: 'MENU',
        forfeit: 'FORFEIT',
        forfeit_title: 'Abandon current battle',
        forfeit_modal_title: 'FORFEIT THIS MATCH?',
        forfeit_cancel: 'KEEP PLAYING',
        forfeit_confirm: 'FORFEIT',
        confirm_abandon: 'Are you sure you want to forfeit this game?',
        share_title: 'CHALLENGE YOUR FRIENDS',
        share_wa: 'WhatsApp',
        share_x: 'Share',
        share_tg: 'Telegram',
        share_fb: 'Facebook',
        share_copy: 'Copy Score',
        share_more: 'More',
        toast_copy: 'Score copied to clipboard!',
        toast_share_err: 'Sharing not available on this device',
        daily_title: 'DAILY QUIZ',
        daily_sub: 'Same challenge for everyone • 10s / question',
        daily_cta: 'PLAY',
        daily_todo: 'Not played yet today',
        daily_done: (score, correct) => `Already played: ${score} pts (${correct}/11)`,
        joker_title: '50/50 Joker — removes 2 wrong answers (1 per game)',
        menu_badges: 'MY BADGES',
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

function getQuestionsDB() {
    return (lang === 'en' && typeof QUESTIONS_DB_EN !== 'undefined') ? QUESTIONS_DB_EN : QUESTIONS_DB;
}

// 📅 Tirage du jour : thème imposé + 11 questions (4 faciles / 4 moyennes / 3 difficiles)
function selectDailyQuestions(dateKey) {
    const db = getQuestionsDB();
    const rng = mulberry32(seedFromString('kwizz-' + dateKey));
    const categories = Object.keys(db);
    const category = categories[Math.floor(rng() * categories.length)];
    const catData = db[category];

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
        return JSON.parse(safeStorage.getItem('kwizz_daily_' + getTodayKey()) || 'null');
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
    try { return JSON.parse(safeStorage.getItem('kwizz_badges') || '{}'); }
    catch (e) { return {}; }
}

function saveBadges(b) {
    safeStorage.setItem('kwizz_badges', JSON.stringify(b));
}

function getPlayedThemes() {
    try { return JSON.parse(safeStorage.getItem('kwizz_played_themes') || '[]'); }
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

let lang = safeStorage.getItem('kwizz_lang') || 'fr';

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
    const langLabel = document.getElementById('lang-label');
    if (langLabel) langLabel.textContent = lang === 'fr' ? 'FR' : 'EN';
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
    remainingMs: 15000,
    isAnswered: false,
    daily: false,
    dailyDate: null,
    maxStreak: 0,
    jokers: 1,
    jokerUsed: false,
    highScore: parseInt(safeStorage.getItem('kwizz_high_score') || '0', 10)
};

// ⏳ Délai de transition entre les questions (verrou de double-réponse)
const NEXT_DELAY = 850;

// 📌 SÉLECTEURS DU DOM
const dom = {
    html: document.documentElement,
    globalHighScore: document.getElementById('global-high-score'),
    soundToggle: document.getElementById('toggle-sound'),
    soundIconOn: document.getElementById('sound-icon-on'),
    soundIconOff: document.getElementById('sound-icon-off'),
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
    forfeitBtn: document.getElementById('forfeit-btn'),
    forfeitModal: document.getElementById('forfeit-modal'),
    forfeitCancel: document.getElementById('forfeit-cancel'),
    forfeitConfirm: document.getElementById('forfeit-confirm'),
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

function updateSoundUI() {
    if (!dom.soundToggle) return;
    dom.soundToggle.setAttribute('aria-pressed', sound.muted ? 'true' : 'false');
    if (dom.soundIconOn) dom.soundIconOn.classList.toggle('hidden', sound.muted);
    if (dom.soundIconOff) dom.soundIconOff.classList.toggle('hidden', !sound.muted);
}
updateSoundUI();

// 🔊 MUTE / UNMUTE AUDIO
dom.soundToggle.addEventListener('click', () => {
    sound.setMuted(!sound.muted);
    updateSoundUI();
    if (!sound.muted) sound.playClick();
});

// 🌓 DARK / LIGHT MODE SWITCHER (persistance safeStorage)
const savedMode = safeStorage.getItem('kwizz_mode');
if (savedMode === 'light' || savedMode === 'dark') {
    dom.html.setAttribute('data-mode', savedMode);
}

dom.modeToggle.addEventListener('click', () => {
    sound.playClick();
    const currentMode = dom.html.getAttribute('data-mode');
    const newMode = currentMode === 'dark' ? 'light' : 'dark';
    dom.html.setAttribute('data-mode', newMode);
    safeStorage.setItem('kwizz_mode', newMode);
});

// 🌐 PARAMÈTRE : CHANGEMENT DE LANGUE (FR / EN)
dom.langToggle.addEventListener('click', () => {
    sound.playClick();
    lang = lang === 'fr' ? 'en' : 'fr';
    safeStorage.setItem('kwizz_lang', lang);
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

// 🏳️ ABANDONNER EN PLEINE PARTIE (modale accessible sans confirm natif)
function openForfeitModal() {
    if (gameState.isAnswered || !dom.forfeitModal) return;
    pauseTimer();
    dom.forfeitModal.classList.remove('hidden');
    dom.forfeitModal.classList.add('flex');
    if (dom.forfeitCancel) dom.forfeitCancel.focus();
}

function closeForfeitModal(resume = true) {
    if (!dom.forfeitModal) return;
    dom.forfeitModal.classList.add('hidden');
    dom.forfeitModal.classList.remove('flex');
    if (resume && !gameState.isAnswered) {
        resumeTimer();
    }
    if (dom.forfeitBtn) dom.forfeitBtn.focus();
}

dom.forfeitBtn.addEventListener('click', () => {
    if (gameState.isAnswered) return;
    sound.playClick();
    openForfeitModal();
});

dom.forfeitCancel.addEventListener('click', () => {
    sound.playClick();
    closeForfeitModal(true);
});

dom.forfeitConfirm.addEventListener('click', () => {
    sound.playClick();
    closeForfeitModal(false);
    clearInterval(gameState.timer);
    gameState.lives = 0;
    endBattle();
});

dom.forfeitModal.addEventListener('click', (e) => {
    if (e.target === dom.forfeitModal) {
        closeForfeitModal(true);
    }
});

// ⌨️ RACCOURCIS CLAVIER EN JEU (1-4 / A-D pour répondre, J pour Joker, Échap pour abandon/fermer)
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const modalOpen = dom.forfeitModal && !dom.forfeitModal.classList.contains('hidden');

    if (e.key === 'Escape') {
        if (modalOpen) {
            e.preventDefault();
            closeForfeitModal(true);
            return;
        }
        if (dom.gameArea.style.display !== 'none' && !gameState.isAnswered) {
            e.preventDefault();
            openForfeitModal();
        }
        return;
    }

    if (modalOpen) return;

    if (dom.gameArea.style.display !== 'none' && !gameState.isAnswered) {
        const key = e.key.toLowerCase();
        const keyMap = { '1': 0, '2': 1, '3': 2, '4': 3, 'a': 0, 'b': 1, 'c': 2, 'd': 3 };
        if (key in keyMap) {
            const buttons = dom.optionsContainer.querySelectorAll('.opt-btn');
            const targetBtn = buttons[keyMap[key]];
            if (targetBtn && !targetBtn.disabled && !targetBtn.classList.contains('eliminated')) {
                e.preventDefault();
                targetBtn.click();
            }
        } else if (key === 'j') {
            if (gameState.jokers > 0) {
                e.preventDefault();
                dom.jokerBtn.click();
            }
        }
    }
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
    const catData = getQuestionsDB()[category];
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
    sound.stopAll();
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
        { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(1.4)", clearProps: "transform,opacity" }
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
        btn.type = 'button';
        btn.className = 'opt-btn';
        btn.dataset.text = opt;
        btn.setAttribute('aria-label', `${letters[idx]}: ${opt}`);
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
    gameState.remainingMs = totalSeconds * 1000;

    clearInterval(gameState.timer);
    resumeTimer();
}

function pauseTimer() {
    clearInterval(gameState.timer);
    gameState.timer = null;
}

function resumeTimer() {
    if (gameState.isAnswered || gameState.timer || gameState.remainingMs <= 0) return;
    const totalSeconds = gameState.difficultyTime;
    const intervalMs = 100;

    gameState.timer = setInterval(() => {
        gameState.remainingMs -= intervalMs;
        gameState.timeLeft = Math.max(0, gameState.remainingMs / 1000);
        const percent = Math.max(0, (gameState.remainingMs / (totalSeconds * 1000)) * 100);
        dom.timerBar.style.width = `${percent}%`;

        // Alerte panique sous 35% de temps restant
        if (percent < 35 && !dom.timerBar.classList.contains('panic')) {
            dom.timerBar.classList.add('panic');
        }

        // Bips de stress dans les 3 dernières secondes
        if (gameState.remainingMs <= 3000 && gameState.remainingMs % 1000 < 100 && gameState.remainingMs > 0) {
            sound.playTick();
        }

        if (gameState.remainingMs <= 0) {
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
                    gsap.to(dom.gameArea, { opacity: 1, duration: 0.2, clearProps: "opacity" });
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
            const previousHighScore = gameState.highScore;
            const isNewHighScore = gameState.score > previousHighScore && gameState.score > 0;
            if (isNewHighScore) {
                gameState.highScore = gameState.score;
                safeStorage.setItem('kwizz_high_score', gameState.highScore.toString());
                dom.globalHighScore.textContent = gameState.highScore;
            }

            // 📅 Sauvegarde du défi du jour (meilleur score de la journée)
            if (gameState.daily) {
                const prev = getDailyStatus();
                if (!prev || gameState.score > prev.score) {
                    safeStorage.setItem('kwizz_daily_' + gameState.dailyDate, JSON.stringify({
                        score: gameState.score,
                        correct: gameState.correctCount,
                        date: gameState.dailyDate
                    }));
                }
            }

            // 🎖️ Thèmes explorés + badges
            const playedThemes = new Set([...getPlayedThemes(), gameState.category]);
            safeStorage.setItem('kwizz_played_themes', JSON.stringify([...playedThemes]));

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
                // 💀 PERDU : Musique de Défaite rétro
                rankEmoji = '💀';
                rankText = t('rank_ko');
                sound.playDefeatMusic();
            } else if (isNewHighScore) {
                // 🔥 NOUVEAU RECORD BATTU : Musique Royale de Record
                if (gameState.correctCount >= 10) {
                    rankEmoji = '👑';
                    rankText = t('rank_s');
                } else if (gameState.correctCount >= 7) {
                    rankEmoji = '🏆';
                    rankText = t('rank_a');
                } else {
                    rankEmoji = '⚡';
                    rankText = t('rank_record');
                }
                sound.playRecordMusic();
            } else {
                // 👑 GAGNÉ : Musique entraînante de Victoire
                if (gameState.correctCount >= 10) {
                    rankEmoji = '👑';
                    rankText = t('rank_s');
                } else if (gameState.correctCount >= 7) {
                    rankEmoji = '🏆';
                    rankText = t('rank_a');
                } else {
                    rankEmoji = '🎖️';
                    rankText = t('rank_b');
                }
                sound.playVictoryMusic();
            }

            dom.rankBadge.textContent = rankEmoji;
            dom.rankTitle.textContent = rankText;
            dom.finalScore.textContent = gameState.score;

            if (isNewHighScore && gameState.lives > 0) {
                dom.scoreDetails.textContent = `🔥 ${t('new_record_tag')} ! • ` + t('score_details', gameState.correctCount, gameState.questions.length, gameState.highScore);
            } else {
                dom.scoreDetails.textContent = t('score_details', gameState.correctCount, gameState.questions.length, gameState.highScore);
            }

            gsap.fromTo(dom.resultArea,
                { scale: 0.85, opacity: 0 },
                { scale: 1, opacity: 1, duration: 0.45, ease: "back.out(1.6)", clearProps: "transform,opacity" }
            );
        }
    });
}

// BOUTONS REJOUER ET MENU
dom.restartBtn.addEventListener('click', () => {
    sound.playClick();
    if (gameState.daily && gameState.dailyDate) {
        const daily = selectDailyQuestions(gameState.dailyDate);
        startBattle(daily.questions);
    } else {
        startBattle();
    }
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
    sound.stopAll();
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
            gsap.fromTo(dom.menuArea, { scale: 0.95, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, clearProps: "transform,opacity" });
        }
    });
}
