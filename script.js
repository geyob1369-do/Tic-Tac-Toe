const cells = document.querySelectorAll(".btn");
const newGame = document.querySelector(".new"); // clears the board and
const x_score = document.querySelector(".x_score_text");
const y_score = document.querySelector('y_score_text');

const gameBoard = (function () {
    const board = ['', '', '', '', '', '', '', '', '']; // private array

    function addValue(value, index) { // adds either X or Y.
        if (value !== 'X' && value !== 'O') {
            throw new Error("Invalid value: must be 'X' or 'O'.");
        }
        // 2. Validate index (must be integer 0-8)
        if (!Number.isInteger(index) || index < 0 || index > 8) {
            throw new Error("Invalid index: must be an integer between 0 and 8.");
        }
        board[index] = value;
    }

    function display(index) {
        return board[index];
    }

    function reset() {
        board.fill('');
        return board.join(''); // to remove the commas that are returned by .fill('')
    }

   function winLoseDrawBoard() {
    /*
0 | 1 | 2
---------
3 | 4 | 5
---------
6 | 7 | 8

    */
   for (let i = 0; i < board.length; i++) {
   if (board[0] === board[1] ===board[2]) {
    if (board[0] === 'X') {
        return {
            staus:'X'
        }
    
   }else if (board[0] === 'O') {
    return {
        status:'O'
    }
    
   }
}
   else if (board[0] === board[3] === board[6]) {
    if (board[0] === 'X') {
        return {
            staus:'X'
        }
    
   }else if (board[0] === 'O') {
    return {
        status:'O'
    }
    
   }
    
   }
   else if (board[3] === board[4] ===board[5]) {
    if (board[0] === 'X') {
        return {
            staus:'X'
        }
    
   }else if (board[0] === 'O') {
    return {
        status:'O'
    }
    
   }
    
   }
   else if (board[6] === board[7] === board[8]) {
    if (board[0] === 'X') {
        return {
            staus:'X'
        }
    
   }else if (board[0] === 'O') {
    return {
        status:'O'
    }
    
   }
    
   }
   else if (board[1] === board[4] ===board[7]) {
    if (board[0] === 'X') {
        return {
            staus:'X'
        }
    
   }else if (board[0] === 'O') {
    return {
        status:'O'
    }
    
   }
    
   }
   else if (board[2] === board[5] ===board[8]) {
    if (board[0] === 'X') {
        return {
            staus:'X'
        }
    
   }else if (board[0] === 'O') {
    return {
        status:'O'
    }
    
   }
    
   }
   else if (board[0] === board[4] ===board[8]) {
    if (board[0] === 'X') {
        return {
            staus:'X'
        }
    
   }else if (board[0] === 'O') {
    return {
        status:'O'
    }
    
   }
    
   }
   else if (board[2] === board[4] ===board[6]) {
    if (board[0] === 'X') {
        return {
            staus:'X'
        }
    
   }else if (board[0] === 'O') {
    return {
        status:'O'
    }
    
   }
    
   }
   else{
    return{
        status:'draw'
    }
    
   }
    
   }
    
   }

    return {
        addValue,
        display,
        reset,
        winLoseDrawBoard
    };
})();

function handleNewGame() {
    newGame.addEventListener("click", () => {
        gameBoard.reset();
        cells.forEach((cell) => {
            cell.textContent = "";
        });
    });
}

function handleCells() {
    const val1 = 'X'; // starts the value from X
    const val2 = 'O';
   

    let turn = 0;
    cells.forEach((cell, index) => {
        cell.addEventListener('click', () => {
            const currentTurn = turn % 2 === 0 ? val1 : val2;
            gameBoard.addValue(currentTurn, index);
            cell.textContent = gameBoard.display(index);
            turn++;
        });
        handleScore()
    });


}

function handleScore() {
    let status ='';
    
    if (gameBoard.winLoseDrawBoard()==='X') {
        status=gameBoard.winLoseDrawBoard();
        
    }
    x_score.textContent = status;


    
}


handleNewGame();
handleCells();
