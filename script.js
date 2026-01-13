// Game State
let currentLevelIndex = 0;
let currentLevel = null;
let tiles = []; // Array of objects: { id, word, type ('pair'|'triplet'), groupId, solved }
let selectedTileIndices = [];
let solvedCount = 0; // Number of solved groups (pairs or triplet)
let timerInterval;
let startTime;
let waitingForInput = false;

// DOM Elements
const welcomeScreen = document.getElementById('welcome-screen');
const gameScreen = document.getElementById('game-screen');
const winScreen = document.getElementById('win-screen');
const grid = document.getElementById('grid');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const playAgainBtn = document.getElementById('play-again-btn');
const timerDisplay = document.getElementById('timer');
const guessModal = document.getElementById('guess-modal');
const wordInput = document.getElementById('word-input');
const confirmBtn = document.getElementById('submit-guess');
const cancelBtn = document.getElementById('cancel-guess');
const feedbackMsg = document.getElementById('feedback-msg');
const selectedWordsDisplay = document.getElementById('selected-words-display');
const modalTitle = document.getElementById('modal-title');
const finalTimeDisplay = document.getElementById('final-time');
const winTitle = document.querySelector('#win-screen h1');
const winMsg = document.querySelector('#win-screen p');

// Audio (Optional - placeholders)
// const soundSuccess = new Audio('success.mp3');
// const soundError = new Audio('error.mp3');

// Init
window.addEventListener('input', () => {
    // Mobile keyboard handling if needed
});

startBtn.addEventListener('click', () => {
    currentLevelIndex = 0;
    startGame();
});
restartBtn.addEventListener('click', startGame);
playAgainBtn.addEventListener('click', () => {
    // Determine if we move to next level or restart array
    const maxIndex = window.gameLevels.length - 1;
    if (currentLevelIndex < maxIndex) {
        currentLevelIndex++;
        startGame();
    } else {
        // Wrapped around or specific end screen? For now loop or just restart
        currentLevelIndex = 0;
        startGame();
    }
});

function startGame() {
    // Reset state
    clearInterval(timerInterval);
    timerDisplay.textContent = "00:00";
    solvedCount = 0;
    waitingForInput = false;
    selectedTileIndices = [];
    tiles = [];

    // Switch screens
    welcomeScreen.classList.add('hidden');
    winScreen.classList.add('hidden');
    gameScreen.classList.remove('hidden');

    // Load Data based on index
    if (currentLevelIndex >= window.gameLevels.length) currentLevelIndex = 0;
    const levelData = window.gameLevels[currentLevelIndex];
    currentLevel = levelData;

    // Prepare tiles
    let tempTiles = [];

    // Add pairs
    levelData.pairs.forEach((pair, index) => {
        pair.words.forEach(item => {
            tempTiles.push({
                word: item.text,
                solvedText: item.solvedText,
                type: 'pair',
                groupId: 'p' + index, // e.g., p0, p1
                answer: pair.answer,
                solved: false
            });
        });
    });

    // Add triplet
    levelData.triplet.words.forEach(item => {
        tempTiles.push({
            word: item.text,
            solvedText: item.solvedText,
            type: 'triplet',
            groupId: 't0',
            answer: levelData.triplet.answer,
            solved: false
        });
    });

    // Shuffle
    shuffleArray(tempTiles);
    tiles = tempTiles;

    renderGrid();
    startTimer();
}

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function renderGrid() {
    grid.innerHTML = '';
    tiles.forEach((tile, index) => {
        const btn = document.createElement('button');
        btn.className = 'tile';
        btn.textContent = tile.word;
        if (tile.solved) {
            btn.classList.add('solved');
            btn.innerHTML = tile.solvedText.replace(tile.answer, `<span class="common-word">${tile.answer}</span>`);
        }

        btn.addEventListener('click', () => handleTileClick(index, btn));
        grid.appendChild(btn);
    });
}

function handleTileClick(index, btnElement) {
    if (waitingForInput || tiles[index].solved) return;

    const tile = tiles[index];

    // Toggle selection
    const selectedIdx = selectedTileIndices.indexOf(index);
    if (selectedIdx > -1) {
        // Deselect
        selectedTileIndices.splice(selectedIdx, 1);
        btnElement.classList.remove('selected');
    } else {
        // Select
        // Check Phase: Pairs first (2 tiles), then Triplet (3 tiles)
        const isTripletPhase = solvedCount >= 3;
        const maxSelection = isTripletPhase ? 3 : 2;

        if (selectedTileIndices.length < maxSelection) {
            selectedTileIndices.push(index);
            btnElement.classList.add('selected');

            // Auto check if max reached
            if (selectedTileIndices.length === maxSelection) {
                checkSelection();
            }
        }
    }
}

function checkSelection() {
    const selectedTiles = selectedTileIndices.map(i => tiles[i]);

    // Check if they are compatible groups
    // Logic: All selected tiles must have same groupId 
    // BUT user doesn't know group IDs.
    // We should let them GUESS if they selected 2 tiles. 
    // If they picked 2 tiles that are NOT a pair (e.g. mixed), we can either:
    // A) Let them guess and fail.
    // B) Tell them "No match" immediately.
    // The prompt implies: "User presses two squares -> modal opens -> types word -> if succeeds..."
    // So we ALWAYS open modal if count is right.

    setTimeout(() => {
        openModal(selectedTiles);
    }, 300);
}

function openModal(selectedTiles) {
    waitingForInput = true;
    guessModal.classList.remove('hidden');
    wordInput.value = '';
    feedbackMsg.textContent = '';
    feedbackMsg.className = '';

    const words = selectedTiles.map(t => t.word).join(', ');
    selectedWordsDisplay.textContent = words;

    // Determine the expected answer IF they are a valid group
    // If mixed group, there is no right answer, so match is impossible.
    let possibleAnswer = null;
    const firstGroupId = selectedTiles[0].groupId;
    const allSameGroup = selectedTiles.every(t => t.groupId === firstGroupId);

    // Also, if it's the triplet phase, we need to ensure it's actually the triplet group
    // If we are in triplet phase (3 pairs solved), we expect 3 tiles.
    // The selection limit logic handles the count.

    if (allSameGroup) {
        possibleAnswer = selectedTiles[0].answer;
    }

    // Store current guess context
    guessModal.dataset.correctAnswer = possibleAnswer || "___NO_MATCH___";

    wordInput.focus();
}

confirmBtn.onclick = submitGuess;
cancelBtn.onclick = closeModal;

wordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') submitGuess();
});

function normalize(str) {
    return str.replace(/^\s+|\s+$/g, ''); // Trim
}

function submitGuess() {
    const userGuess = normalize(wordInput.value);
    const correctAnswer = guessModal.dataset.correctAnswer;

    if (!userGuess) return;

    // Simple robust check
    if (userGuess === correctAnswer) {
        // Check for "Triplet before Pairs" rule
        // We need to know if the CURRENT selection is the triplet.
        // We can check the type of the selected tiles.
        // Since we open modal, we have 'selectedTileIndices'.
        const firstTile = tiles[selectedTileIndices[0]];
        const isTripletGroup = firstTile.type === 'triplet';
        const pairsNotDone = solvedCount < 3;

        if (isTripletGroup && pairsNotDone) {
            // Right word, but wrong time!
            feedbackMsg.textContent = "יפה, אך יש לפתור את הזוגות לפני השלישייה";
            feedbackMsg.className = "error"; // Keep error styling or maybe a 'warning' style? User didn't specify, error is fine or I can add warning. Let's keep it simple or use success color for "Nice" part? No, it's blocking proceed. Error color is clearer. Be gentle.

            // Auto close after 2 seconds (giving slightly more time to read the longer message)
            setTimeout(() => {
                closeModal();
            }, 2000);
            return;
        }

        // Correct!
        handleCorrect();
    } else {
        // Incorrect
        handleIncorrect(userGuess, correctAnswer);
    }
}

function handleCorrect() {
    feedbackMsg.textContent = "נכון מאוד!";
    feedbackMsg.className = "success";

    // Mark tiles as solved
    selectedTileIndices.forEach(idx => {
        tiles[idx].solved = true;
        // Update DOM
        const btn = grid.children[idx];
        btn.classList.remove('selected');
        btn.classList.add('solved');

        // Highlight the answer part
        const fullText = tiles[idx].solvedText;
        const answer = tiles[idx].answer;
        // Replace answer with span
        btn.innerHTML = fullText.replace(answer, `<span class="common-word">${answer}</span>`);
    });

    // Increment solved count logic
    // We solved one group.
    solvedCount++;

    setTimeout(() => {
        closeModal();
        selectedTileIndices = [];

        checkWin();
    }, 1000);
}

function handleIncorrect(guess, answer) {
    feedbackMsg.textContent = "טעות, נסו שוב";
    feedbackMsg.className = "error";

    // Shake effect
    wordInput.classList.add('shake');
    setTimeout(() => wordInput.classList.remove('shake'), 500);

    // Auto close after 1.5 seconds
    setTimeout(() => {
        closeModal();
    }, 1500);
}

function closeModal() {
    guessModal.classList.add('hidden');
    waitingForInput = false;

    // If cancelled or closed without solving, we deselect
    // unless it was solved just now.
    const wasSolved = feedbackMsg.className.includes('success');

    if (!wasSolved) {
        // Deselect visual
        selectedTileIndices.forEach(idx => {
            const btn = grid.children[idx];
            btn.classList.remove('selected');
        });
        selectedTileIndices = [];
    }
}

function checkWin() {
    // Check if all tiles solved
    const allSolved = tiles.every(t => t.solved);
    if (allSolved) {
        stopTimer();
        setTimeout(() => {
            gameScreen.classList.add('hidden');
            winScreen.classList.remove('hidden');
            finalTimeDisplay.textContent = timerDisplay.textContent;

            // Setup Next Level Button
            const maxIndex = window.gameLevels.length - 1;
            if (currentLevelIndex < maxIndex) {
                playAgainBtn.textContent = "השלב הבא";
                winTitle.textContent = "כל הכבוד!";
                winMsg.textContent = "פתרת את הלוח בהצלחה!";
            } else {
                playAgainBtn.textContent = "שחק מההתחלה";
                winTitle.textContent = "סיימת את המשחק!";
                winMsg.textContent = "פתרת את כל הלוחות הקיימים.";
            }

        }, 1500); // 1.5 seconds delay to see the board
    }
}

// Timer Logic
function startTimer() {
    startTime = Date.now();
    timerInterval = setInterval(() => {
        const delta = Date.now() - startTime;
        const seconds = Math.floor(delta / 1000) % 60;
        const minutes = Math.floor(delta / 60000);
        timerDisplay.textContent =
            (minutes < 10 ? '0' : '') + minutes + ':' +
            (seconds < 10 ? '0' : '') + seconds;
    }, 1000);
}

function stopTimer() {
    clearInterval(timerInterval);
}
