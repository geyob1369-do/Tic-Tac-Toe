const cells = document.querySelectorAll(".btn");
const newGame = document.querySelector(".new"); // clears the board and
let win_lose_draw_text = document.querySelector(".who_won")
let turn = 0;
let gameOver = false;

const gameBoard = (function () {
const board = [null, null, null, null, null, null, null, null, null]; // private array
  
    

    function addValue(value, index) { // adds either X or Y.
        if (gameOver) {
            throw new Error("The game is already over");
        }
        if (value !== 'X' && value !== 'O') {
            throw new Error("Invalid value: must be 'X' or 'O'.");
        }
        // 2. Validate index (must be integer 0-8)
        if (!Number.isInteger(index) || index < 0 || index > 8) {
            throw new Error("Invalid index: must be an integer between 0 and 8.");
        }
         if (board[index] !== null) {
            throw new Error("Cell is already occupied.");
        }

        board[index] = value;

        
    }

    function display(index) {
        return board[index];
    }

    function reset() {
        gameOver =false;
        board.fill(null);
        return board.join(''); // to remove the commas that are returned by .fill('')
    }

    function checkWinner() {
        const winningCombinations = [
    [0, 1, 2], // First row
    [3, 4, 5], // Second row
    [6, 7, 8], // Third row

    [0, 3, 6], // First column
    [1, 4, 7], // Second column
    [2, 5, 8], // Third column

    [0, 4, 8], // Diagonal
    [2, 4, 6]  // Diagonal
];

for (const combination of winningCombinations) {
   const [a,b,c] = combination; // to extract the indexes
   
   const first = board[a]; //retrieve three board values
   const second = board[b];
   const third = board[c];

   if (first !==null && first === second && second === third) 
    {
        gameOver = true;

        return {
            first,
            second,
            third
        }
    }
   
}
return null; // if the loop finishes without finding a winner



    }

    function checkDraw() {
        let isFull=board.every(cell=> cell !==null)

        return isFull
        
    }

    return {
        addValue,
        display,
        reset,
        checkWinner,
        checkDraw
        
    };
    
})();




function handleNewGame() {
    newGame.addEventListener("click", () => {
        turn =0;
        win_lose_draw_text.textContent = ''
        gameBoard.reset();
        cells.forEach((cell) => {
            cell.textContent = "";
        });
    });
}

function handleCells() {
    const val1 = 'X'; // starts the value from X
    const val2 = 'O';
    turn = 0;
    const limit = 9;
   

    
    
    cells.forEach((cell, index) => {
         
        cell.addEventListener('click', () => {
              
            const currentTurn = turn%2 === 0 ? val1 : val2;
            
            gameBoard.addValue(currentTurn, index);
            cell.textContent = gameBoard.display(index);

             let winner = gameBoard.checkWinner();
            


              if (winner) {

                win_lose_draw_text.textContent = `${winner.first} - won!!`
                return;
               
               
            }
            if (gameBoard.checkDraw()) {
                win_lose_draw_text.textContent = ` draw`
                
            }

         
           
            turn++;
             if (turn%2 !==0 && currentTurn===val2) {
            turn=0;

            
        }
            
            
           
             
           
        });
         
    
    });
  
   
     

}




handleNewGame();
handleCells();
