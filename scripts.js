// ===== GAME STATE VARIABLES =====
let player1, player2;
let currentPlayer = 1;
const tileids = ["tile1", "tile2", "tile3", "tile4", "tile5", "tile6", "tile7", "tile8", "tile9"];
let board = ['', '', '', '', '', '', '', '', '']
let gameOver = false;   


// DOM element references (set up on page load)
let gameBoard, tiles, debugOutput;

// ===== Debug Functions (same as Wordle Game) =====
// Debug/Testing Functions
function logDebug(message, type = 'info') {
    // Log to browser console
    console.log(message);
    
    // Also log to visual testing area
    if (!debugOutput) {
        debugOutput = document.getElementById('debug-output');
    }
    
    if (debugOutput) {
        const entry = document.createElement('div');
        entry.className = `debug-entry ${type}`;
        entry.innerHTML = `
            <span style="color: #666; font-size: 12px;">${new Date().toLocaleTimeString()}</span> - 
            ${message}
        `;
        
        // Add to top of debug output
        debugOutput.insertBefore(entry, debugOutput.firstChild);
        
        // Keep only last 20 entries for performance
        const entries = debugOutput.querySelectorAll('.debug-entry');
        if (entries.length > 20) {
            entries[entries.length - 1].remove();
        }
    }
}

function clearDebug() {
    const debugOutput = document.getElementById('debug-output');
    if (debugOutput) {
        debugOutput.innerHTML = '<p style="text-align: center; color: #999; font-style: italic;">Debug output cleared - ready for new messages...</p>';
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    gameBoard = document.querySelector('.game-board');
    tiles = document.querySelectorAll('.tile');
    debugOutput = document.getElementById('debug-output');
    
    logDebug("🎮 Game initialized successfully!", 'success');

    while (gameOver === false) {
        logDebug(`player ${currentPlayer}'s turn`);
        gameTurn();
    }
});

function gameTurn() {
    if (currentPlayer == 1) {
        logDebug("player 1 has been picked");
        fillTile("X");
        logDebug("player 1's turn is finished.");
        checkWin("X");
        currentPlayer += 1;
    }
    else if (currentPlayer == 2) {
        logDebug("player 2 has been picked");
        fillTile("O");
        logDebug("player 2's turn is finished.");
        checkWin("X");
        currentPlayer -= 1;
    }
    else {
        logDebug(`currentPlayer is ${currentPlayer}, please fix`, 'warning');
    }
};

function fillTile(symbol) {
    let tileid = getTileId();

    logDebug(`player ${currentPlayer}'s turn is taking place`);
    board[tileid] = symbol;
};

function checkWin(symbol) {
    //three in a row horizontally
    //three in a row vertically
    //three in a row diagonally
};

// used W3 Schools and Chatgpt to help understand and make this event listener
function getTileId() {
    tileids.forEach(id => {
        const element = document.getElementById(id);
        if (element) {
            element.addEventListener("click", (event) => {
                logDebug(`Clicked ${id}`);
                return tileids.index[id];
            });
        };
    });
};





















// TODO: Add keyboard event listener
document.addEventListener("keydown", (event) => {

    if (gameOver === true) {
        logDebug("Game is finished. No more guesses can be made", 'info')

    } else if (gameOver === false) {
        const key = event.key.toUpperCase();

        if (key.length === 1 && key >= 'A' && key <= 'Z') {
            logDebug("Valid letter!", 'info');
            addLetter(key)
        } else if (key === "BACKSPACE") {
            logDebug("backspace pressed", 'info');
            deleteLetter()

        } else if (key === "ENTER") {
            logDebug("enter pressed", 'info');
            submitGuess()
        } else {
            logDebug("please enter a letter, backspace, or enter", 'error');
        } 
        logDebug("A key was pressed:", event.key);
    }
});   
