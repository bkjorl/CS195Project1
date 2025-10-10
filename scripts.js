// ===== GAME STATE VARIABLES =====
let currentPlayer = 1;
const tileids = ["0", "1", "2", "3", "4", "5", "6", "7", "8"];
let board = ['', '', '', '', '', '', '', '', '']
let currentTile = 0;
let currentTileIndex = 0;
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

    //W3 Schools and chatGpt were used to help understand and debug this event listener
    tiles.forEach(tile => {
        tile.addEventListener("click", click);
    });

});

function timing() {setTimeout(() => {
    if (gameOver == false) {
        logDebug(`Player ${currentPlayer} has lost as they timed out, the other player wins`)
    }
        gameOver = true;
}, 5000)
}

function click(event) {
    //W3 Schools and chatGpt were used to help understand and debug this part of the function
    currentTile = event.target;
    currentTileIndex = tileids.indexOf(currentTile.id);
    logDebug(`Player ${currentPlayer} Clicked tile`);


    if (gameOver == true) {
        logDebug('game is over, please refresh to start new game');
        return;
    }
    else if (board[currentTileIndex]) {
        logDebug('this tile has already been filled please pick a different one');
        return;
    }
    else {
        gameTurn()
    }
    return;
}

function gameTurn() {
    if (currentPlayer == 1) {
        logDebug("player 1's turn");
        fillTile("X");
        checkWinEnd("X");
        timing();
        currentPlayer = 2;
    }
    else if (currentPlayer == 2) {
        logDebug("player 2's turn");
        fillTile("O");
        checkWinEnd("O");
        timing();
        currentPlayer = 1;
    }
};

function fillTile(symbol) {
    logDebug(`player ${currentPlayer} picked tile${currentTile.id}`);
    currentTile.textContent = symbol;
    board[currentTileIndex] = symbol;
    logDebug(`current board: ${board}`);
    return;
};

//chatGPT was used to help simplify and get .tile.win and .tile.tie to work logically
function checkWinEnd(symbol) {
    logDebug(`checking to see if player ${currentPlayer} has won`);
    const horizontalWins = [[0, 1, 2], [3, 4, 5], [6, 7, 8]];
    const verticalWins = [[0, 3, 6], [1, 4, 7], [2, 5, 8]];
    const diagonalWins = [[0, 4, 8], [2, 4, 6]];

    if (checkWin(symbol, horizontalWins, "horizontally")) {
        return;
    } else if (checkWin(symbol, verticalWins, "vertically")) {
        return;
    } else if (checkWin(symbol, diagonalWins, "diagonally")) {
        return;
    } else if (gameOver == false && !board.includes('')) {
        for (let i = 0; i < 9; i++) {
            tiles[i].classList.add('tie')
            }
        logDebug(`game has ended in a tie`);
        gameOver = true;
        return;
    }
    return;
};


function checkWin(symbol, winArray, winType) {
    for (let i = 0; i < winArray.length; i++) {
        let testArray = winArray[i];
        if (board[testArray[0]] == symbol && board[testArray[1]] == symbol && board[testArray[2]] == symbol) {
            logDebug(`${currentPlayer} has won ${winType}`, 'success');
            tiles[testArray[0]].classList.add('win');
            tiles[testArray[1]].classList.add('win');
            tiles[testArray[2]].classList.add('win');

            logDebug(`game over`, 'success');
            gameOver = true;
            return;
        }
    }
}

function gameReset() {
    logDebug(`game has been reset`, 'success')
    currentPlayer = 1;
    board = ['', '', '', '', '', '', '', '', '']
    currentTile = 0;
    currentTileIndex = 0;
    gameOver = false;  

    for (let i = 0; i < 9; i++) {
        tiles[i].textContent = '';
        tiles[i].classList.remove('win');
        tiles[i].classList.remove('tie');
    }
}
