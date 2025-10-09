// ===== GAME STATE VARIABLES =====
let player1, player2;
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

function click(event) {
    //W3 Schools and chatGpt were used to help understand and debug this part of the function
    currentTile = event.target.id;
    currentTileIndex = tileids.indexOf(currentTile);
    logDebug(`Clicked ${currentTile}`);
    logDebug(`${currentTile} has an index of ${currentTileIndex}`);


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
}

function gameTurn() {
    if (currentPlayer == 1) {
        logDebug("player 1 has been picked");
        fillTile("X");
        logDebug("player 1's turn is finished.");
        checkWin("X");
        checkTie();
        currentPlayer = 2;
    }
    else if (currentPlayer == 2) {
        logDebug("player 2 has been picked");
        fillTile("O");
        logDebug("player 2's turn is finished.");
        checkWin("o");
        checkTie();
        currentPlayer = 1;
    }
    else {
        logDebug(`currentPlayer is ${currentPlayer}, please fix`, 'warning');
    }
};

function fillTile(symbol) {
    let tileid = currentTile;
    logDebug(`player ${currentPlayer} picked ${tileid}`);
    board[currentTileIndex] = symbol;
    logDebug(`current board: ${board}`);
};

function checkWin(symbol) {
    logDebug(`checking to see if ${currentPlayer} has won`);
    //three in a row horizontally
    for (let id = 0; i < 10; id++) {
        if (board.indexOf(id) == symbol) {
            logDebug(`checking for horizontal win`);
            if (board.indexOf(id) == board[id + 1] && board[id] == board[id + 2]) {
                tileids[id].classList.add('correct'); //fix name
                tileids[id + 1].classList.add('correct'); //fix name
                tileids[id + 2].classList.add('correct'); //fix name
                logdebug(`${currentPlayer} has won horizontally`);
                gameOver = true;
            } 
            //checking for vertical win
            else if (board[id] < 4 && board[id] == board[id + 3] && board[id] == board[id + 6]) {
                tileids[id].classList.add('correct'); //fix name
                tileids[id + 3].classList.add('correct'); //fix name
                tileids[id + 6].classList.add('correct'); //fix name
                logDebug(`${currentPlayer} has won vertically`);
                gameOver = true;
            }
            
            //checking for left to right diagonal win
            else if (board[id] == 0 && board[id] == board[id + 4] && board[id] == board[id + 8]) {
                tileids[id].classList.add('correct'); //fix name
                tileids[id + 4].classList.add('correct'); //fix name
                tileids[id + 8].classList.add('correct'); //fix name
                logDebug(`${currentPlayer} has won vertically`);
                gameOver = true;
            }

            //checking for right to left diagonal win
            else if (board[id] == 2 && board[id] == board[id + 2] && board[id] == board[id + 4]) {
                board[id].classList.add('correct'); //fix name
                board[id + 2].classList.add('correct'); //fix name
                board[id + 4].classList.add('correct'); //fix name
                logDebug(`${currentPlayer} has won vertically`);
                gameOver = true;
            }
        }
    }
};

function checkTie() {

}