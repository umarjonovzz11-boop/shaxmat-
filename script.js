// ======================== KO'P TILLILIK (i18n: UZ / RU / EN) ========================
const I18N = {
    uz: {
        appTitle: "Shaxmat & Shashka Arena",
        headerSubtitle: "1–10 Level Bot • Do'st bilan 1v1",
        soundLabel: "Ovoz",
        menuSubtitle: "O'yin turini, rejimni va qiyinchilik darajasini tanlang",
        lblGameType: "1. O'yin turi",
        chess: "Shaxmat",
        checkers: "Shashka",
        russianCheckers: "Ruscha Shashka",
        lblGameMode: "2. O'yin rejimi",
        modeBot: "Bot bilan",
        modeFriend: "Do'st bilan (1v1)",
        lblBotLevel: "Bot darajasi",
        levelPrefix: "Level",
        lvlMin: "1 (Eng oson)",
        lvlMid: "5 (O'rtacha)",
        lvlMax: "10 (Master)",
        lblRoomCode: "Xona kodi (Room ID)",
        roomPlaceholder: "Masalan: 777 yoki ali-vali",
        roomHelp: "Bir xil kod kiritib ikkita oyna/tabda real-vaqtda (BroadcastChannel) yoki bitta qurilmada navbatma-navbat 1v1 o'ynashingiz mumkin.",
        btnStart: "O'yinni boshlash",
        roomPrefix: "Xona",
        friendBlack: "Do'st (Qora)",
        youWhite: "Siz (Oq)",
        p1White: "O'yinchi 1 (Oq)",
        yourTurn: "Sizning navbatingiz",
        botTurn: "Bot navbati",
        turnBadge: "Navbat",
        botThinking: "Bot o'ylamoqda...",
        statusHeading: "Holat",
        statusStarted: "O'yin boshlandi. Oqlar yuradi.",
        whiteTurnMsg: "Oqlar navbati.",
        blackTurnMsg: "Qoralar navbati.",
        checkMsg: (c) => `${c === 'w' ? 'Oqlarga' : 'Qoralarga'} SHAX!`,
        mustCaptureMsg: (c) => `${c === 'w' ? 'Oqlar' : 'Qoralar'}: Urish majburiy!`,
        mustCaptureHint: "Urish majburiy! Urish mumkin bo'lgan toshni tanlang.",
        multiJumpMsg: "Ketma-ket urish! Yana uring.",
        checkersRuleHint: "💡 <strong>Ruscha shashka:</strong> Urish majburiy! Oddiy tosh orqaga ham ura oladi, damka uzoqdan yuradi va uradi.",
        btnUndo: "↩️ Yurishni bekor qilish",
        btnRestart: "🔄 Qayta boshlash",
        btnBackMenu: "🏠 Menyuga qaytish",
        promoTitle: "Dona tanlang",
        promoDesc: "Piyoda oxirgi qatorga yetdi",
        checkmateTitle: "SHAX VA MAT!",
        stalemateTitle: "PAT (Durang)",
        stalemateDesc: "Yurish qolmagani sababli o'yin durang bilan tugadi.",
        victoryTitle: "G'ALABA!",
        blackWinner: "Qoralar (Bot/Do'st)",
        whiteWinner: "Oqlar (Siz)",
        chessWinDesc: (w) => `${w} g'alaba qozondi!`,
        checkersWinDesc: (w) => `${w} shashkada g'alaba qozondi!`,
        btnPlayAgain: "Qayta o'ynash",
        btnMenu: "Menyu",
        levels: {
            1: "Eng oson", 2: "Juda oson", 3: "Oson", 4: "O'rtachadan past", 5: "O'rtacha",
            6: "Sal qiyin", 7: "Qiyin", 8: "Juda qiyin", 9: "Eng qiyin", 10: "Master (Grandmaster)"
        }
    },
    ru: {
        appTitle: "Шахматы & Шашки Арена",
        headerSubtitle: "Бот 1–10 уровня • С другом 1v1",
        soundLabel: "Звук",
        menuSubtitle: "Выберите игру, режим и уровень сложности",
        lblGameType: "1. Тип игры",
        chess: "Шахматы",
        checkers: "Шашки",
        russianCheckers: "Русские шашки",
        lblGameMode: "2. Режим игры",
        modeBot: "С ботом",
        modeFriend: "С другом (1v1)",
        lblBotLevel: "Уровень бота",
        levelPrefix: "Уровень",
        lvlMin: "1 (Очень легкий)",
        lvlMid: "5 (Средний)",
        lvlMax: "10 (Мастер)",
        lblRoomCode: "Код комнаты (Room ID)",
        roomPlaceholder: "Например: 777 или ali-vali",
        roomHelp: "Введите одинаковый код в двух окнах/вкладках для игры в реальном времени (BroadcastChannel) или играйте вдвоем на одном устройстве.",
        btnStart: "Начать игру",
        roomPrefix: "Комната",
        friendBlack: "Друг (Черные)",
        youWhite: "Вы (Белые)",
        p1White: "Игрок 1 (Белые)",
        yourTurn: "Ваш ход",
        botTurn: "Ход бота",
        turnBadge: "Ход",
        botThinking: "Бот думает...",
        statusHeading: "Статус",
        statusStarted: "Игра началась. Ходят белые.",
        whiteTurnMsg: "Ход белых.",
        blackTurnMsg: "Ход черных.",
        checkMsg: (c) => `${c === 'w' ? 'Белым' : 'Черным'} ШАХ!`,
        mustCaptureMsg: (c) => `${c === 'w' ? 'Белые' : 'Черные'}: Бить обязательно!`,
        mustCaptureHint: "Бить обязательно! Выберите шашку, которой можно побить.",
        multiJumpMsg: "Серийное взятие! Бейте дальше.",
        checkersRuleHint: "💡 <strong>Русские шашки:</strong> Взятие обязательно! Обычная шашка бьет и назад, дамка ходит и бьет на любое расстояние.",
        btnUndo: "↩️ Отменить ход",
        btnRestart: "🔄 Начать заново",
        btnBackMenu: "🏠 В меню",
        promoTitle: "Выберите фигуру",
        promoDesc: "Пешка достигла последней линии",
        checkmateTitle: "ШАХ И МАТ!",
        stalemateTitle: "ПАТ (Ничья)",
        stalemateDesc: "Нет доступных ходов — игра завершилась вничью.",
        victoryTitle: "ПОБЕДА!",
        blackWinner: "Черные (Бот/Друг)",
        whiteWinner: "Белые (Вы)",
        chessWinDesc: (w) => `${w} одержали победу!`,
        checkersWinDesc: (w) => `${w} победили в шашках!`,
        btnPlayAgain: "Играть снова",
        btnMenu: "Меню",
        levels: {
            1: "Очень легкий", 2: "Легкий", 3: "Простой", 4: "Ниже среднего", 5: "Средний",
            6: "Выше среднего", 7: "Сложный", 8: "Очень сложный", 9: "Эксперт", 10: "Мастер (Гроссмейстер)"
        }
    },
    en: {
        appTitle: "Chess & Checkers Arena",
        headerSubtitle: "Level 1–10 Bot • 1v1 with Friend",
        soundLabel: "Sound",
        menuSubtitle: "Choose your game, mode, and difficulty level",
        lblGameType: "1. Game Type",
        chess: "Chess",
        checkers: "Checkers",
        russianCheckers: "Russian Checkers",
        lblGameMode: "2. Game Mode",
        modeBot: "Play vs Bot",
        modeFriend: "Play vs Friend (1v1)",
        lblBotLevel: "Bot Difficulty",
        levelPrefix: "Level",
        lvlMin: "1 (Very Easy)",
        lvlMid: "5 (Medium)",
        lvlMax: "10 (Master)",
        lblRoomCode: "Room Code (Room ID)",
        roomPlaceholder: "Example: 777 or room-1",
        roomHelp: "Enter the same code in two tabs/windows to play in real time (BroadcastChannel), or take turns on the same device.",
        btnStart: "Start Game",
        roomPrefix: "Room",
        friendBlack: "Friend (Black)",
        youWhite: "You (White)",
        p1White: "Player 1 (White)",
        yourTurn: "Your turn",
        botTurn: "Bot's turn",
        turnBadge: "Turn",
        botThinking: "Bot is thinking...",
        statusHeading: "Status",
        statusStarted: "Game started. White to move.",
        whiteTurnMsg: "White's turn.",
        blackTurnMsg: "Black's turn.",
        checkMsg: (c) => `${c === 'w' ? 'White' : 'Black'} is in CHECK!`,
        mustCaptureMsg: (c) => `${c === 'w' ? 'White' : 'Black'}: Capture is mandatory!`,
        mustCaptureHint: "Capture is mandatory! Select a piece that can capture.",
        multiJumpMsg: "Multi-jump! Capture again.",
        checkersRuleHint: "💡 <strong>Russian Checkers:</strong> Capture is mandatory! Men can capture backward, and kings fly diagonally.",
        btnUndo: "↩️ Undo Move",
        btnRestart: "🔄 New Game",
        btnBackMenu: "🏠 Back to Menu",
        promoTitle: "Promote Pawn",
        promoDesc: "Your pawn reached the last rank",
        checkmateTitle: "CHECKMATE!",
        stalemateTitle: "STALEMATE (Draw)",
        stalemateDesc: "No legal moves left — the game ends in a draw.",
        victoryTitle: "VICTORY!",
        blackWinner: "Black (Bot/Friend)",
        whiteWinner: "White (You)",
        chessWinDesc: (w) => `${w} won the game!`,
        checkersWinDesc: (w) => `${w} won at checkers!`,
        btnPlayAgain: "Play Again",
        btnMenu: "Menu",
        levels: {
            1: "Very Easy", 2: "Easy", 3: "Beginner", 4: "Casual", 5: "Medium",
            6: "Challenging", 7: "Hard", 8: "Very Hard", 9: "Expert", 10: "Master (Grandmaster)"
        }
    }
};

let currentLang = localStorage.getItem('arena_lang') || 'uz';
if (!I18N[currentLang]) currentLang = 'uz';
function t(key) { return I18N[currentLang][key] ?? key; }

function setLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    localStorage.setItem('arena_lang', lang);
    document.documentElement.lang = lang;
    applyTranslations();
}

function applyTranslations() {
    const setText = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
    setText('headerTitle', t('appTitle'));
    setText('headerSubtitle', t('headerSubtitle'));
    setText('soundLabel', t('soundLabel'));
    setText('menuTitle', t('appTitle'));
    setText('menuSubtitle', t('menuSubtitle'));
    setText('lblGameType', t('lblGameType'));
    setText('txtGameChess', t('chess'));
    setText('txtGameCheckers', t('checkers'));
    setText('lblGameMode', t('lblGameMode'));
    setText('txtModeBot', t('modeBot'));
    setText('txtModeFriend', t('modeFriend'));
    setText('lblBotLevel', t('lblBotLevel'));
    setText('lblLvlMin', t('lvlMin'));
    setText('lblLvlMid', t('lvlMid'));
    setText('lblLvlMax', t('lvlMax'));
    setText('lblRoomCode', t('lblRoomCode'));
    const roomInput = document.getElementById('roomCodeInput');
    if (roomInput) roomInput.placeholder = t('roomPlaceholder');
    setText('lblRoomHelp', t('roomHelp'));
    setText('btnStartGame', t('btnStart'));
    setText('lblStatusHeading', t('statusHeading'));
    const hintEl = document.getElementById('checkersRuleHint');
    if (hintEl) hintEl.innerHTML = t('checkersRuleHint');
    setText('btnUndo', t('btnUndo'));
    setText('btnRestart', t('btnRestart'));
    setText('btnBackMenu', t('btnBackMenu'));
    setText('promoTitle', t('promoTitle'));
    setText('promoDesc', t('promoDesc'));
    setText('btnPlayAgain', t('btnPlayAgain'));
    setText('btnGameOverMenu', t('btnMenu'));
    setText('gameTypeBadge', gameType === 'chess' ? `♞ ${t('chess')}` : `⛀ ${t('russianCheckers')}`);
    document.title = t('appTitle');

    document.querySelectorAll('.lang-btn').forEach(btn => {
        if (btn.dataset.lang === currentLang) {
            btn.className = 'lang-btn px-2.5 py-1 rounded-lg text-xs font-bold transition bg-amber-500 text-slate-950 shadow';
        } else {
            btn.className = 'lang-btn px-2.5 py-1 rounded-lg text-xs font-bold transition text-slate-300 hover:bg-white/10';
        }
    });

    updateBotLevelUI(botLevel);
    if (gameMode === 'friend') {
        const roomBadge = document.getElementById('roomBadge');
        if (roomBadge && roomCode) roomBadge.textContent = `${t('roomPrefix')}: ${roomCode}`;
        setText('blackPlayerName', t('friendBlack'));
        setText('whitePlayerName', t('p1White'));
    } else {
        setText('blackPlayerName', `Bot (Lvl ${botLevel}: ${I18N[currentLang].levels[botLevel]})`);
        setText('whitePlayerName', t('youWhite'));
    }
    if (botBusy) {
        setText('botThinkingText', `${t('botThinking')} (${t('levelPrefix')} ${botLevel})`);
    }
    updateStatusUI();
}

// ======================== SOZLAMALAR VA KONSTANTALAR ========================
const CHESS_GLYPHS = {
    w: { K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙' },
    b: { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟' }
};
const PIECE_VALUES = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };

let gameType = 'chess';
let gameMode = 'bot';
let botLevel = 5;
let roomCode = '';
let soundEnabled = true;

let board = [];
let turn = 'w';
let selected = null;
let legalMoves = [];
let lastMove = null;
let gameOver = false;
let botBusy = false;
let botTimer = null;
let historyStack = [];
let capturedByWhite = [];
let capturedByBlack = [];
let broadcastChannel = null;
let isAnimating = false;

let castlingRights = { wK: true, wQ: true, bK: true, bQ: true };
let enPassantTarget = null;
let pendingPromotion = null;
let forcedJumpPiece = null;

// ======================== OVOZ EFFEKTLARI (Web Audio API) ========================
let audioCtx = null;
function playSound(type = 'move') {
    if (!soundEnabled) return;
    try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        const now = audioCtx.currentTime;
        if (type === 'capture') {
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(220, now);
            osc.frequency.exponentialRampToValueAtTime(80, now + 0.12);
            gain.gain.setValueAtTime(0.28, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.13);
            osc.start(now); osc.stop(now + 0.13);
        } else if (type === 'check') {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(520, now);
            osc.frequency.setValueAtTime(660, now + 0.08);
            gain.gain.setValueAtTime(0.2, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.25);
            osc.start(now); osc.stop(now + 0.25);
        } else {
            osc.type = 'sine';
            osc.frequency.setValueAtTime(320, now);
            osc.frequency.exponentialRampToValueAtTime(140, now + 0.07);
            gain.gain.setValueAtTime(0.18, now);
            gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
            osc.start(now); osc.stop(now + 0.08);
        }
    } catch (e) {}
}

function toggleSound() {
    soundEnabled = !soundEnabled;
    document.getElementById('soundIcon').textContent = soundEnabled ? '🔊' : '🔇';
}

// ======================== DARK / LIGHT MODE ========================
let currentTheme = localStorage.getItem('arena_theme') || 'dark';
function applyTheme() {
    const isLight = currentTheme === 'light';
    document.body.classList.toggle('light-mode', isLight);
    const icon = document.getElementById('themeIcon');
    const label = document.getElementById('themeLabel');
    if (icon) icon.textContent = isLight ? '☀️' : '🌙';
    if (label) label.textContent = isLight ? 'Light' : 'Dark';
}
function toggleTheme() {
    currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('arena_theme', currentTheme);
    applyTheme();
}
applyTheme();

function selectGameType(type) {
    gameType = type;
    const cBtn = document.getElementById('btnGameChess');
    const kBtn = document.getElementById('btnGameCheckers');
    if (type === 'chess') {
        cBtn.className = 'p-4 rounded-2xl border-2 border-amber-400 bg-amber-500/20 flex flex-col items-center gap-1.5 transition hover:scale-[1.02]';
        kBtn.className = 'p-4 rounded-2xl border-2 border-white/10 bg-white/5 flex flex-col items-center gap-1.5 transition hover:scale-[1.02]';
    } else {
        kBtn.className = 'p-4 rounded-2xl border-2 border-amber-400 bg-amber-500/20 flex flex-col items-center gap-1.5 transition hover:scale-[1.02]';
        cBtn.className = 'p-4 rounded-2xl border-2 border-white/10 bg-white/5 flex flex-col items-center gap-1.5 transition hover:scale-[1.02]';
    }
}

function selectMode(mode) {
    gameMode = mode;
    const bBtn = document.getElementById('btnModeBot');
    const fBtn = document.getElementById('btnModeFriend');
    const bPanel = document.getElementById('botSettingsPanel');
    const fPanel = document.getElementById('friendSettingsPanel');
    if (mode === 'bot') {
        bBtn.className = 'p-3.5 rounded-2xl border-2 border-amber-400 bg-amber-500/20 font-bold text-sm flex items-center justify-center gap-2 transition';
        fBtn.className = 'p-3.5 rounded-2xl border-2 border-white/10 bg-white/5 font-bold text-sm flex items-center justify-center gap-2 transition';
        bPanel.classList.remove('hidden');
        fPanel.classList.add('hidden');
    } else {
        fBtn.className = 'p-3.5 rounded-2xl border-2 border-amber-400 bg-amber-500/20 font-bold text-sm flex items-center justify-center gap-2 transition';
        bBtn.className = 'p-3.5 rounded-2xl border-2 border-white/10 bg-white/5 font-bold text-sm flex items-center justify-center gap-2 transition';
        fPanel.classList.remove('hidden');
        bPanel.classList.add('hidden');
    }
}

function updateBotLevelUI(val) {
    botLevel = parseInt(val, 10);
    const lvlName = I18N[currentLang].levels[botLevel];
    document.getElementById('botLevelBadge').textContent = `${t('levelPrefix')} ${botLevel} — ${lvlName}`;
}

function generateRandomRoom() {
    const num = Math.floor(1000 + Math.random() * 9000);
    document.getElementById('roomCodeInput').value = `arena-${num}`;
}

function showMenu() {
    clearBotTimer();
    document.getElementById('gameScreen').classList.add('hidden');
    document.getElementById('menuScreen').classList.remove('hidden');
    closeGameOver();
}

function startGame() {
    if (gameMode === 'friend') {
        const inputVal = document.getElementById('roomCodeInput').value.trim();
        roomCode = inputVal || `arena-${Math.floor(100 + Math.random() * 900)}`;
        setupBroadcastChannel(roomCode);
    } else {
        roomCode = '';
        if (broadcastChannel) { broadcastChannel.close(); broadcastChannel = null; }
    }

    document.getElementById('menuScreen').classList.add('hidden');
    document.getElementById('gameScreen').classList.remove('hidden');
    document.getElementById('gameTypeBadge').textContent = gameType === 'chess' ? `♞ ${t('chess')}` : `⛀ ${t('russianCheckers')}`;
    document.getElementById('checkersRuleHint').classList.toggle('hidden', gameType !== 'checkers');

    const roomBadge = document.getElementById('roomBadge');
    if (gameMode === 'friend') {
        roomBadge.textContent = `${t('roomPrefix')}: ${roomCode}`;
        roomBadge.classList.remove('hidden');
        document.getElementById('blackPlayerName').textContent = t('friendBlack');
        document.getElementById('whitePlayerName').textContent = t('p1White');
    } else {
        roomBadge.classList.add('hidden');
        document.getElementById('blackPlayerName').textContent = `Bot (Lvl ${botLevel}: ${I18N[currentLang].levels[botLevel]})`;
        document.getElementById('whitePlayerName').textContent = t('youWhite');
    }

    restartGame();
}

function setupBroadcastChannel(code) {
    if (broadcastChannel) broadcastChannel.close();
    try {
        broadcastChannel = new BroadcastChannel(`shaxmat_shashka_${code}`);
        broadcastChannel.onmessage = (ev) => {
            const data = ev.data;
            if (!data || data.type !== 'sync') return;
            if (data.gameType !== gameType) return;
            board = data.board;
            turn = data.turn;
            lastMove = data.lastMove;
            castlingRights = data.castlingRights || castlingRights;
            enPassantTarget = data.enPassantTarget || null;
            capturedByWhite = data.capturedByWhite || [];
            capturedByBlack = data.capturedByBlack || [];
            forcedJumpPiece = data.forcedJumpPiece || null;
            selected = null;
            legalMoves = [];
            renderBoard();
            updateStatusUI();
        };
    } catch (e) {}
}

function syncToFriend() {
    if (gameMode !== 'friend' || !broadcastChannel) return;
    broadcastChannel.postMessage({
        type: 'sync',
        gameType,
        board,
        turn,
        lastMove,
        castlingRights,
        enPassantTarget,
        capturedByWhite,
        capturedByBlack,
        forcedJumpPiece
    });
}

// ======================== UMUMIY O'YIN BOSHQARUVI ========================
function clearBotTimer() {
    if (botTimer) { clearTimeout(botTimer); botTimer = null; }
    botBusy = false;
    document.getElementById('botThinkingBanner').classList.add('hidden');
}

function restartGame() {
    clearBotTimer();
    closeGameOver();
    turn = 'w';
    selected = null;
    legalMoves = [];
    lastMove = null;
    gameOver = false;
    historyStack = [];
    capturedByWhite = [];
    capturedByBlack = [];
    forcedJumpPiece = null;
    enPassantTarget = null;
    castlingRights = { wK: true, wQ: true, bK: true, bQ: true };

    if (gameType === 'chess') initChessBoard();
    else initCheckersBoard();

    renderBoard();
    updateStatusUI();
    syncToFriend();
}

function saveHistory() {
    historyStack.push({
        board: JSON.parse(JSON.stringify(board)),
        turn,
        lastMove: lastMove ? { ...lastMove } : null,
        castlingRights: { ...castlingRights },
        enPassantTarget: enPassantTarget ? { ...enPassantTarget } : null,
        capturedByWhite: [...capturedByWhite],
        capturedByBlack: [...capturedByBlack],
        forcedJumpPiece: forcedJumpPiece ? { ...forcedJumpPiece } : null
    });
    if (historyStack.length > 60) historyStack.shift();
}

function undoMove() {
    if (historyStack.length === 0 || pendingPromotion) return;
    clearBotTimer();
    let steps = (gameMode === 'bot' && turn === 'w' && historyStack.length >= 2) ? 2 : 1;
    let state = null;
    while (steps-- > 0 && historyStack.length > 0) {
        state = historyStack.pop();
    }
    if (!state) return;
    board = state.board;
    turn = state.turn;
    lastMove = state.lastMove;
    castlingRights = state.castlingRights;
    enPassantTarget = state.enPassantTarget;
    capturedByWhite = state.capturedByWhite;
    capturedByBlack = state.capturedByBlack;
    forcedJumpPiece = state.forcedJumpPiece;
    selected = null;
    legalMoves = [];
    gameOver = false;
    closeGameOver();
    renderBoard();
    updateStatusUI();
    syncToFriend();
}

function computeBotThinkDelay(movesCount, hasCapture) {
    const base = 700 + (botLevel * 240);
    const complexity = hasCapture ? 600 : (movesCount > 20 ? 450 : 150);
    const jitter = Math.random() * 900;
    return Math.min(5000, Math.max(800, Math.round(base + complexity + jitter)));
}

// ======================== TAXTANI CHIZISH ========================
function renderBoard() {
    const el = document.getElementById('board');
    el.innerHTML = '';
    const files = ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
    const checkPos = (gameType === 'chess' && isKingInCheck(turn, board)) ? findKing(turn, board) : null;

    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            const sq = document.createElement('div');
            const isLight = (r + c) % 2 === 0;
            sq.className = `square ${isLight ? 'sq-light' : 'sq-dark'}`;

            if (lastMove && ((lastMove.fr === r && lastMove.fc === c) || (lastMove.tr === r && lastMove.tc === c))) {
                sq.classList.add('last-move');
            }
            if (selected && selected.r === r && selected.c === c) {
                sq.classList.add('selected');
            }
            if (checkPos && checkPos.r === r && checkPos.c === c) {
                sq.classList.add('in-check');
            }

            if (c === 0) {
                const rl = document.createElement('span');
                rl.className = 'coord-label coord-rank';
                rl.textContent = 8 - r;
                sq.appendChild(rl);
            }
            if (r === 7) {
                const fl = document.createElement('span');
                fl.className = 'coord-label coord-file';
                fl.textContent = files[c];
                sq.appendChild(fl);
            }

            const piece = board[r][c];
            if (piece) {
                if (gameType === 'chess') {
                    const pDiv = document.createElement('div');
                    pDiv.className = `chess-piece ${piece.color === 'w' ? 'piece-white' : 'piece-black'}`;
                    pDiv.textContent = CHESS_GLYPHS[piece.color][piece.type];
                    sq.appendChild(pDiv);
                } else {
                    const pDiv = document.createElement('div');
                    pDiv.className = `checker-piece ${piece.color === 'w' ? 'checker-white' : 'checker-black'}`;
                    if (piece.king) {
                        const crown = document.createElement('span');
                        crown.className = 'checker-crown';
                        crown.textContent = '👑';
                        pDiv.appendChild(crown);
                    }
                    sq.appendChild(pDiv);
                }
            }

            const moveHere = legalMoves.find(m => m.tr === r && m.tc === c);
            if (moveHere) {
                const hint = document.createElement('div');
                hint.className = (moveHere.capture || (moveHere.captures && moveHere.captures.length > 0)) ? 'hint-capture' : 'hint-dot';
                sq.appendChild(hint);
            }

            sq.addEventListener('click', () => onSquareClick(r, c));
            el.appendChild(sq);
        }
    }

    document.getElementById('capturedByWhite').textContent = capturedByWhite.join(' ');
    document.getElementById('capturedByBlack').textContent = capturedByBlack.join(' ');
}

function updateStatusUI(customMsg) {
    const wInd = document.getElementById('whiteTurnIndicator');
    const bInd = document.getElementById('blackTurnIndicator');
    if (turn === 'w') {
        wInd.classList.remove('hidden');
        bInd.classList.add('hidden');
        wInd.textContent = gameMode === 'bot' ? t('yourTurn') : t('turnBadge');
    } else {
        wInd.classList.add('hidden');
        bInd.classList.remove('hidden');
        bInd.textContent = gameMode === 'bot' ? t('botTurn') : t('turnBadge');
    }

    if (customMsg) {
        document.getElementById('statusMessage').textContent = customMsg;
        return;
    }
    if (gameOver) return;
    if (!board || board.length !== 8) {
        document.getElementById('statusMessage').textContent = t('statusStarted');
        return;
    }

    if (gameType === 'chess') {
        if (isKingInCheck(turn, board)) {
            document.getElementById('statusMessage').textContent = t('checkMsg')(turn);
        } else {
            document.getElementById('statusMessage').textContent = turn === 'w' ? t('whiteTurnMsg') : t('blackTurnMsg');
        }
    } else {
        const caps = getAllCheckersCaptures(turn, board);
        if (caps.length > 0) {
            document.getElementById('statusMessage').textContent = t('mustCaptureMsg')(turn);
        } else {
            document.getElementById('statusMessage').textContent = turn === 'w' ? t('whiteTurnMsg') : t('blackTurnMsg');
        }
    }
}

function showGameOver(title, desc, icon = '🏆') {
    gameOver = true;
    clearBotTimer();
    document.getElementById('gameOverIcon').textContent = icon;
    document.getElementById('gameOverTitle').textContent = title;
    document.getElementById('gameOverDesc').textContent = desc;
    document.getElementById('gameOverModal').classList.remove('hidden');
}

function closeGameOver() {
    document.getElementById('gameOverModal').classList.add('hidden');
}

function onSquareClick(r, c) {
    if (gameOver || botBusy || pendingPromotion || isAnimating) return;
    if (gameMode === 'bot' && turn === 'b') return;

    if (gameType === 'chess') onChessClick(r, c);
    else onCheckersClick(r, c);
}

// ======================== SILLIQ YURISH ANIMATSIYASI ========================
function animatePieceMove(fr, fc, tr, tc, onComplete) {
    const boardEl = document.getElementById('board');
    if (!boardEl) { onComplete(); return; }
    const fromSq = boardEl.children[fr * 8 + fc];
    const toSq = boardEl.children[tr * 8 + tc];
    const origPiece = fromSq ? fromSq.querySelector('.chess-piece, .checker-piece') : null;

    if (!fromSq || !toSq || !origPiece) {
        onComplete();
        return;
    }

    isAnimating = true;
    const fromRect = fromSq.getBoundingClientRect();
    const toRect = toSq.getBoundingClientRect();

    const clone = origPiece.cloneNode(true);
    const wrapper = document.createElement('div');
    wrapper.className = 'flying-piece';
    wrapper.style.left = `${fromRect.left}px`;
    wrapper.style.top = `${fromRect.top}px`;
    wrapper.style.width = `${fromRect.width}px`;
    wrapper.style.height = `${fromRect.height}px`;
    wrapper.style.transform = 'translate3d(0px, 0px, 0px)';
    wrapper.appendChild(clone);
    document.body.appendChild(wrapper);

    origPiece.style.visibility = 'hidden';

    wrapper.getBoundingClientRect();
    const dx = toRect.left - fromRect.left;
    const dy = toRect.top - fromRect.top;
    requestAnimationFrame(() => {
        wrapper.style.transform = `translate3d(${dx}px, ${dy}px, 0px)`;
    });

    setTimeout(() => {
        wrapper.remove();
        if (origPiece) origPiece.style.visibility = '';
        isAnimating = false;
        onComplete();
    }, 460);
}

// ======================== SHAXMAT MANTIQI ========================
function initChessBoard() {
    board = Array.from({ length: 8 }, () => Array(8).fill(null));
    const back = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];
    for (let c = 0; c < 8; c++) {
        board[0][c] = { color: 'b', type: back[c] };
        board[1][c] = { color: 'b', type: 'P' };
        board[6][c] = { color: 'w', type: 'P' };
        board[7][c] = { color: 'w', type: back[c] };
    }
}

function onChessClick(r, c) {
    const move = legalMoves.find(m => m.tr === r && m.tc === c);
    if (selected && move) {
        executeChessMove(move, true);
        return;
    }
    const piece = board[r][c];
    if (piece && piece.color === turn) {
        selected = { r, c };
        legalMoves = getLegalChessMovesForPiece(r, c, board, castlingRights, enPassantTarget);
    } else {
        selected = null;
        legalMoves = [];
    }
    renderBoard();
}

function findKing(color, b) {
    if (!b || b.length !== 8) return null;
    for (let r = 0; r < 8; r++) {
        if (!b[r]) continue;
        for (let c = 0; c < 8; c++) {
            if (b[r][c] && b[r][c].color === color && b[r][c].type === 'K') return { r, c };
        }
    }
    return null;
}

function isSquareAttacked(tr, tc, byColor, b) {
    const pDir = byColor === 'w' ? 1 : -1;
    for (const dc of [-1, 1]) {
        const r = tr + pDir, c = tc + dc;
        if (r >= 0 && r < 8 && c >= 0 && c < 8 && b[r][c]?.color === byColor && b[r][c].type === 'P') return true;
    }
    const kJumps = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
    for (const [dr, dc] of kJumps) {
        const r = tr + dr, c = tc + dc;
        if (r >= 0 && r < 8 && c >= 0 && c < 8 && b[r][c]?.color === byColor && b[r][c].type === 'N') return true;
    }
    for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
            if (!dr && !dc) continue;
            const r = tr + dr, c = tc + dc;
            if (r >= 0 && r < 8 && c >= 0 && c < 8 && b[r][c]?.color === byColor && b[r][c].type === 'K') return true;
        }
    }
    const ortho = [[1,0],[-1,0],[0,1],[0,-1]];
    for (const [dr, dc] of ortho) {
        let r = tr + dr, c = tc + dc;
        while (r >= 0 && r < 8 && c >= 0 && c < 8) {
            const p = b[r][c];
            if (p) {
                if (p.color === byColor && (p.type === 'R' || p.type === 'Q')) return true;
                break;
            }
            r += dr; c += dc;
        }
    }
    const diag = [[1,1],[1,-1],[-1,1],[-1,-1]];
    for (const [dr, dc] of diag) {
        let r = tr + dr, c = tc + dc;
        while (r >= 0 && r < 8 && c >= 0 && c < 8) {
            const p = b[r][c];
            if (p) {
                if (p.color === byColor && (p.type === 'B' || p.type === 'Q')) return true;
                break;
            }
            r += dr; c += dc;
        }
    }
    return false;
}

function isKingInCheck(color, b) {
    const k = findKing(color, b);
    if (!k) return false;
    return isSquareAttacked(k.r, k.c, color === 'w' ? 'b' : 'w', b);
}

function getPseudoMovesForPiece(r, c, b, cr, ep) {
    const p = b[r][c];
    if (!p) return [];
    const moves = [];
    const opp = p.color === 'w' ? 'b' : 'w';

    if (p.type === 'P') {
        const dir = p.color === 'w' ? -1 : 1;
        const startRow = p.color === 'w' ? 6 : 1;
        if (r + dir >= 0 && r + dir < 8 && !b[r + dir][c]) {
            moves.push({ fr: r, fc: c, tr: r + dir, tc: c });
            if (r === startRow && !b[r + 2 * dir][c]) {
                moves.push({ fr: r, fc: c, tr: r + 2 * dir, tc: c, doublePush: true });
            }
        }
        for (const dc of [-1, 1]) {
            const nr = r + dir, nc = c + dc;
            if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
                if (b[nr][nc] && b[nr][nc].color === opp) {
                    moves.push({ fr: r, fc: c, tr: nr, tc: nc, capture: true });
                } else if (ep && ep.r === nr && ep.c === nc) {
                    moves.push({ fr: r, fc: c, tr: nr, tc: nc, capture: true, enPassant: true });
                }
            }
        }
    } else if (p.type === 'N') {
        for (const [dr, dc] of [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]]) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && b[nr][nc]?.color !== p.color) {
                moves.push({ fr: r, fc: c, tr: nr, tc: nc, capture: !!b[nr][nc] });
            }
        }
    } else if (p.type === 'B' || p.type === 'R' || p.type === 'Q') {
        const dirs = [];
        if (p.type !== 'B') dirs.push([1,0],[-1,0],[0,1],[0,-1]);
        if (p.type !== 'R') dirs.push([1,1],[1,-1],[-1,1],[-1,-1]);
        for (const [dr, dc] of dirs) {
            let nr = r + dr, nc = c + dc;
            while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
                if (!b[nr][nc]) {
                    moves.push({ fr: r, fc: c, tr: nr, tc: nc });
                } else {
                    if (b[nr][nc].color === opp) moves.push({ fr: r, fc: c, tr: nr, tc: nc, capture: true });
                    break;
                }
                nr += dr; nc += dc;
            }
        }
    } else if (p.type === 'K') {
        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                if (!dr && !dc) continue;
                const nr = r + dr, nc = c + dc;
                if (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && b[nr][nc]?.color !== p.color) {
                    moves.push({ fr: r, fc: c, tr: nr, tc: nc, capture: !!b[nr][nc] });
                }
            }
        }
        if (cr && !isSquareAttacked(r, c, opp, b)) {
            const row = p.color === 'w' ? 7 : 0;
            if (r === row && c === 4) {
                if (cr[p.color + 'K'] && !b[row][5] && !b[row][6] &&
                    !isSquareAttacked(row, 5, opp, b) && !isSquareAttacked(row, 6, opp, b)) {
                    moves.push({ fr: r, fc: c, tr: row, tc: 6, castle: 'K' });
                }
                if (cr[p.color + 'Q'] && !b[row][3] && !b[row][2] && !b[row][1] &&
                    !isSquareAttacked(row, 3, opp, b) && !isSquareAttacked(row, 2, opp, b)) {
                    moves.push({ fr: r, fc: c, tr: row, tc: 2, castle: 'Q' });
                }
            }
        }
    }
    return moves;
}

function applyMoveToClone(m, b) {
    const nb = b.map(row => row.map(cell => cell ? { ...cell } : null));
    const p = nb[m.fr][m.fc];
    nb[m.fr][m.fc] = null;
    if (m.enPassant) nb[m.fr][m.tc] = null;
    nb[m.tr][m.tc] = p;
    if (m.castle === 'K') { nb[m.tr][5] = nb[m.tr][7]; nb[m.tr][7] = null; }
    else if (m.castle === 'Q') { nb[m.tr][3] = nb[m.tr][0]; nb[m.tr][0] = null; }
    if (p.type === 'P' && (m.tr === 0 || m.tr === 7)) p.type = m.promo || 'Q';
    return nb;
}

function getLegalChessMovesForPiece(r, c, b, cr, ep) {
    const p = b[r][c];
    if (!p) return [];
    return getPseudoMovesForPiece(r, c, b, cr, ep).filter(m => !isKingInCheck(p.color, applyMoveToClone(m, b)));
}

function getAllLegalChessMoves(color, b, cr, ep) {
    const all = [];
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            if (b[r][c]?.color === color) all.push(...getLegalChessMovesForPiece(r, c, b, cr, ep));
        }
    }
    return all;
}

function executeChessMove(m, isHuman) {
    const p = board[m.fr][m.fc];
    if (isHuman && p.type === 'P' && (m.tr === 0 || m.tr === 7) && !m.promo) {
        pendingPromotion = m;
        showPromotionModal(p.color);
        return;
    }
    animatePieceMove(m.fr, m.fc, m.tr, m.tc, () => finalizeChessMove(m));
}

function finalizeChessMove(m) {
    const p = board[m.fr][m.fc];
    saveHistory();
    let captured = board[m.tr][m.tc];
    if (m.enPassant) { captured = board[m.fr][m.tc]; board[m.fr][m.tc] = null; }
    if (captured) {
        const glyph = CHESS_GLYPHS[captured.color][captured.type];
        if (turn === 'w') capturedByWhite.push(glyph);
        else capturedByBlack.push(glyph);
    }

    board[m.fr][m.fc] = null;
    board[m.tr][m.tc] = p;

    if (m.castle === 'K') { board[m.tr][5] = board[m.tr][7]; board[m.tr][7] = null; }
    else if (m.castle === 'Q') { board[m.tr][3] = board[m.tr][0]; board[m.tr][0] = null; }

    if (p.type === 'K') { castlingRights[p.color + 'K'] = false; castlingRights[p.color + 'Q'] = false; }
    if (m.fr === 7 && m.fc === 0) castlingRights.wQ = false;
    if (m.fr === 7 && m.fc === 7) castlingRights.wK = false;
    if (m.fr === 0 && m.fc === 0) castlingRights.bQ = false;
    if (m.fr === 0 && m.fc === 7) castlingRights.bK = false;

    enPassantTarget = m.doublePush ? { r: (m.fr + m.tr) / 2, c: m.fc } : null;
    if (p.type === 'P' && (m.tr === 0 || m.tr === 7)) p.type = m.promo || 'Q';

    lastMove = { fr: m.fr, fc: m.fc, tr: m.tr, tc: m.tc };
    selected = null;
    legalMoves = [];
    turn = turn === 'w' ? 'b' : 'w';

    const inCheck = isKingInCheck(turn, board);
    playSound(inCheck ? 'check' : (captured ? 'capture' : 'move'));

    renderBoard();
    syncToFriend();

    const nextMoves = getAllLegalChessMoves(turn, board, castlingRights, enPassantTarget);
    if (nextMoves.length === 0) {
        if (inCheck) {
            const winner = turn === 'w' ? t('blackWinner') : t('whiteWinner');
            showGameOver(t('checkmateTitle'), t('chessWinDesc')(winner), '👑');
        } else {
            showGameOver(t('stalemateTitle'), t('stalemateDesc'), '🤝');
        }
        return;
    }

    updateStatusUI();
    if (gameMode === 'bot' && turn === 'b' && !gameOver) triggerChessBot(nextMoves);
}

function showPromotionModal(color) {
    const box = document.getElementById('promotionChoices');
    box.innerHTML = '';
    ['Q', 'R', 'B', 'N'].forEach(type => {
        const btn = document.createElement('button');
        btn.className = 'p-3 rounded-2xl bg-white/10 hover:bg-amber-500/30 border border-white/15 text-4xl transition';
        btn.textContent = CHESS_GLYPHS[color][type];
        btn.onclick = () => {
            document.getElementById('promotionModal').classList.add('hidden');
            const m = { ...pendingPromotion, promo: type };
            pendingPromotion = null;
            executeChessMove(m, true);
        };
        box.appendChild(btn);
    });
    document.getElementById('promotionModal').classList.remove('hidden');
}

function evaluateChessBoard(b) {
    let score = 0;
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            const p = b[r][c];
            if (!p) continue;
            let val = PIECE_VALUES[p.type];
            const centerDist = Math.abs(3.5 - r) + Math.abs(3.5 - c);
            if (p.type === 'P' || p.type === 'N' || p.type === 'B') val += (4 - centerDist) * 10;
            score += p.color === 'b' ? val : -val;
        }
    }
    return score;
}

function minimaxChess(b, depth, alpha, beta, maximizing) {
    if (depth === 0) return evaluateChessBoard(b);
    const color = maximizing ? 'b' : 'w';
    const moves = getAllLegalChessMoves(color, b, { wK:false, wQ:false, bK:false, bQ:false }, null);
    if (moves.length === 0) {
        if (isKingInCheck(color, b)) return maximizing ? -15000 - depth : 15000 + depth;
        return 0;
    }
    if (maximizing) {
        let maxEval = -Infinity;
        for (const m of moves) {
            const evalScore = minimaxChess(applyMoveToClone(m, b), depth - 1, alpha, beta, false);
            maxEval = Math.max(maxEval, evalScore);
            alpha = Math.max(alpha, evalScore);
            if (beta <= alpha) break;
        }
        return maxEval;
    } else {
        let minEval = Infinity;
        for (const m of moves) {
            const evalScore = minimaxChess(applyMoveToClone(m, b), depth - 1, alpha, beta, true);
            minEval = Math.min(minEval, evalScore);
            beta = Math.min(beta, evalScore);
            if (beta <= alpha) break;
        }
        return minEval;
    }
}

function triggerChessBot(moves) {
    botBusy = true;
    const hasCapture = moves.some(m => m.capture);
    const delay = computeBotThinkDelay(moves.length, hasCapture);
    document.getElementById('botThinkingText').textContent = `${t('botThinking')} (${t('levelPrefix')} ${botLevel})`;
    document.getElementById('botThinkingBanner').classList.remove('hidden');

    botTimer = setTimeout(() => {
        let chosen = moves[0];
        if (botLevel <= 2) {
            chosen = moves[Math.floor(Math.random() * moves.length)];
        } else if (botLevel <= 4) {
            const scored = moves.map(m => ({
                m,
                s: evaluateChessBoard(applyMoveToClone(m, board)) + (Math.random() - 0.5) * 350
            })).sort((a, b) => b.s - a.s);
            chosen = scored[0].m;
        } else {
            const depth = botLevel >= 8 ? 2 : 1;
            const noise = Math.max(0, (10 - botLevel) * 28);
            const scored = moves.map(m => ({
                m,
                s: minimaxChess(applyMoveToClone(m, board), depth - 1, -Infinity, Infinity, false) + (Math.random() - 0.5) * noise
            })).sort((a, b) => b.s - a.s);
            chosen = scored[0].m;
        }

        botBusy = false;
        document.getElementById('botThinkingBanner').classList.add('hidden');
        executeChessMove(chosen, false);
    }, delay);
}

// ======================== RUSCHA SHASHKA MANTIQI ========================
function initCheckersBoard() {
    board = Array.from({ length: 8 }, () => Array(8).fill(null));
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            if ((r + c) % 2 === 1) {
                if (r < 3) board[r][c] = { color: 'b', king: false };
                else if (r > 4) board[r][c] = { color: 'w', king: false };
            }
        }
    }
}

function getPieceCaptures(r, c, b) {
    const p = b[r][c];
    if (!p) return [];
    const opp = p.color === 'w' ? 'b' : 'w';
    const dirs = [[1,1],[1,-1],[-1,1],[-1,-1]];
    const caps = [];

    if (!p.king) {
        for (const [dr, dc] of dirs) {
            const mr = r + dr, mc = c + dc;
            const tr = r + 2*dr, tc = c + 2*dc;
            if (tr >= 0 && tr < 8 && tc >= 0 && tc < 8) {
                if (b[mr][mc]?.color === opp && !b[tr][tc]) {
                    caps.push({ fr: r, fc: c, tr, tc, captures: [{ r: mr, c: mc }] });
                }
            }
        }
    } else {
        for (const [dr, dc] of dirs) {
            let nr = r + dr, nc = c + dc;
            let enemy = null;
            while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8) {
                if (!b[nr][nc]) {
                    if (enemy) caps.push({ fr: r, fc: c, tr: nr, tc: nc, captures: [enemy] });
                } else if (b[nr][nc].color === opp && !enemy) {
                    enemy = { r: nr, c: nc };
                } else {
                    break;
                }
                nr += dr; nc += dc;
            }
        }
    }
    return caps;
}

function getPieceSimpleMoves(r, c, b) {
    const p = b[r][c];
    if (!p) return [];
    const moves = [];
    if (!p.king) {
        const dr = p.color === 'w' ? -1 : 1;
        for (const dc of [-1, 1]) {
            const tr = r + dr, tc = c + dc;
            if (tr >= 0 && tr < 8 && tc >= 0 && tc < 8 && !b[tr][tc]) {
                moves.push({ fr: r, fc: c, tr, tc, captures: [] });
            }
        }
    } else {
        for (const [dr, dc] of [[1,1],[1,-1],[-1,1],[-1,-1]]) {
            let nr = r + dr, nc = c + dc;
            while (nr >= 0 && nr < 8 && nc >= 0 && nc < 8 && !b[nr][nc]) {
                moves.push({ fr: r, fc: c, tr: nr, tc: nc, captures: [] });
                nr += dr; nc += dc;
            }
        }
    }
    return moves;
}

function getAllCheckersCaptures(color, b) {
    const all = [];
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            if (b[r][c]?.color === color) all.push(...getPieceCaptures(r, c, b));
        }
    }
    return all;
}

function getAllCheckersMoves(color, b) {
    const caps = getAllCheckersCaptures(color, b);
    if (caps.length > 0) return caps;
    const moves = [];
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            if (b[r][c]?.color === color) moves.push(...getPieceSimpleMoves(r, c, b));
        }
    }
    return moves;
}

function onCheckersClick(r, c) {
    const move = legalMoves.find(m => m.tr === r && m.tc === c);
    if (selected && move) { executeCheckersMove(move); return; }
    if (forcedJumpPiece && (r !== forcedJumpPiece.r || c !== forcedJumpPiece.c)) return;
    const p = board[r][c];
    if (p && p.color === turn) {
        const allCaps = getAllCheckersCaptures(turn, board);
        if (allCaps.length > 0) {
            const pCaps = getPieceCaptures(r, c, board);
            if (pCaps.length > 0) { selected = { r, c }; legalMoves = pCaps; }
            else { updateStatusUI(t('mustCaptureHint')); return; }
        } else {
            selected = { r, c };
            legalMoves = getPieceSimpleMoves(r, c, board);
        }
    } else {
        selected = null;
        legalMoves = [];
    }
    renderBoard();
}

function executeCheckersMove(m) {
    animatePieceMove(m.fr, m.fc, m.tr, m.tc, () => finalizeCheckersMove(m));
}

function finalizeCheckersMove(m) {
    saveHistory();
    const p = board[m.fr][m.fc];
    board[m.fr][m.fc] = null;
    board[m.tr][m.tc] = p;

    let didCapture = false;
    if (m.captures && m.captures.length > 0) {
        didCapture = true;
        for (const cap of m.captures) {
            board[cap.r][cap.c] = null;
            if (turn === 'w') capturedByWhite.push('⚫');
            else capturedByBlack.push('⚪');
        }
    }

    if ((p.color === 'w' && m.tr === 0) || (p.color === 'b' && m.tr === 7)) p.king = true;
    lastMove = { fr: m.fr, fc: m.fc, tr: m.tr, tc: m.tc };
    playSound(didCapture ? 'capture' : 'move');

    if (didCapture) {
        const further = getPieceCaptures(m.tr, m.tc, board);
        if (further.length > 0) {
            forcedJumpPiece = { r: m.tr, c: m.tc };
            selected = { r: m.tr, c: m.tc };
            legalMoves = further;
            renderBoard();
            syncToFriend();
            updateStatusUI(t('multiJumpMsg'));
            if (gameMode === 'bot' && turn === 'b') triggerCheckersBot(further, 550);
            return;
        }
    }

    forcedJumpPiece = null;
    selected = null;
    legalMoves = [];
    turn = turn === 'w' ? 'b' : 'w';
    renderBoard();
    syncToFriend();

    const nextMoves = getAllCheckersMoves(turn, board);
    if (nextMoves.length === 0) {
        const winner = turn === 'w' ? t('blackWinner') : t('whiteWinner');
        showGameOver(t('victoryTitle'), t('checkersWinDesc')(winner), '🏆');
        return;
    }
    updateStatusUI();

    if (gameMode === 'bot' && turn === 'b' && !gameOver) triggerCheckersBot(nextMoves);
}

function triggerCheckersBot(moves, forcedDelay = null) {
    botBusy = true;
    const hasCapture = moves.some(m => m.captures && m.captures.length > 0);
    const delay = forcedDelay !== null ? forcedDelay : computeBotThinkDelay(moves.length, hasCapture);
    document.getElementById('botThinkingText').textContent = `${t('botThinking')} (${t('levelPrefix')} ${botLevel})`;
    document.getElementById('botThinkingBanner').classList.remove('hidden');

    botTimer = setTimeout(() => {
        let chosen = moves[Math.floor(Math.random() * moves.length)];
        if (botLevel >= 4) {
            const scored = moves.map(m => {
                let s = (m.captures ? m.captures.length * 100 : 0);
                if (m.tr === 7) s += 80;
                s += m.tr * 5;
                s += (Math.random() - 0.5) * ((11 - botLevel) * 18);
                return { m, s };
            }).sort((a, b) => b.s - a.s);
            chosen = scored[0].m;
        }
        botBusy = false;
        document.getElementById('botThinkingBanner').classList.add('hidden');
        executeCheckersMove(chosen);
    }, delay);
}

// Dastlabki sozlama
applyTranslations();