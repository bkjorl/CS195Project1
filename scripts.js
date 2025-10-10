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
    currentTile = event.target;
    currentTileIndex = tileids.indexOf(currentTile.id);
    logDebug(`Clicked ${currentTile.id}`);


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
        logDebug("player 1 has been picked");
        fillTile("X");
        checkWinEnd("X");
        currentPlayer = 2;
    }
    else if (currentPlayer == 2) {
        logDebug("player 2 has been picked");
        fillTile("O");
        checkWinEnd("O");

        currentPlayer = 1;
    }
    else {
        logDebug(`currentPlayer is ${currentPlayer}, please fix`, 'warning');
    }
    return;
};

function fillTile(symbol) {
    let tileid = currentTile;
    logDebug(`player ${currentPlayer} picked ${tileid}`);
    currentTile.textContent = symbol;
    board[currentTileIndex] = symbol;
    logDebug(`current board: ${board}`);
    return;
};

function checkWinEnd(symbol) {
    let tieCount = 0;
    logDebug(`checking to see if player ${currentPlayer} has won`);
    logDebug(`checking for win`);
    
    for (let i = 0; i < 9; i++) {
        if (board[i] == symbol) {
            //three in a row horizontally
            if (i == 0 || i == 3 || i == 6) {
                if (board[i] == board[i + 1] && board[i] == board[i + 2]) {
                    //tiles[id].classList.add('correct'); //fix name
                    //tiles[id + 1].classList.add('correct'); //fix name
                    //tiles[id + 2].classList.add('correct'); //fix name
                    logDebug(`${currentPlayer} has won horizontally`);
                    gameOver = true;
                    return;
                } 
            }

            else if (i < 3) {
            //checking for vertical win
                if (board[i] == board[i + 3] && board[i] == board[i + 6]) {
                    //tiles[id].classList.add('correct'); //fix name
                    //tiles[id + 3].classList.add('correct'); //fix name
                    //tiles[id + 6].classList.add('correct'); //fix name
                    logDebug(`${currentPlayer} has won vertically`);
                    gameOver = true;
                    return;
                }
            }

            else if (i == 0) {
            //checking for left to right diagonal win
                if (board[0] == board[4] && board[0] == board[8]) {
                    //tiles[0].classList.add('correct'); //fix name
                    //tiles[4].classList.add('correct'); //fix name
                    //tiles[8].classList.add('correct'); //fix name
                    logDebug(`${currentPlayer} has won diagonally`);
                    gameOver = true;
                    return;
                }
            }

            else if (i == 2) {
                //checking for right to left diagonal win
                if (board[2] == board[4] && board[i] == board[6]) {
                    //tiles[2].classList.add('correct'); //fix name
                    //tiles[4].classList.add('correct'); //fix name
                    //tiles[6].classList.add('correct'); //fix name
                    logDebug(`${currentPlayer} has won diagonally`);
                    gameOver = true;
                    return;
                }
            }
            
        }
        if (board[i] == '') {
            tieCount +=1
            logDebug(`open spaces: ${tieCount}`);
        } 
    }
    if (tieCount == 0) {
        logDebug(`game has ended in a tie`);
        gameOver = true;
    }

    return;
};