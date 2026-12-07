const cells = document.querySelectorAll(".btn")
const newGame = document.querySelector(".new")// clears the board and 

     const gameBoard = (function(){
        const board = ['','','','','','','','',''];// private array
        

        function addValue(value,index) { //adds either X or Y.
           if (value !== 'X' && value !== 'O') {
            throw new Error("Invalid value: must be 'X' or 'O'.");
        }
        // 2. Validate index (must be integer 0-8)
  if (!Number.isInteger(index) || index < 0 || index > 8) {
    throw new Error("Invalid index: must be an integer between 0 and 8.");
  }
             board[index] =value;
    }
        function display (index) {
           return board[index];
            
        }
        
        
        function reset() {
         board.fill('')
         return board.join('')// to remove the commas that are returned by .fill('')
        }

        return{
            addValue,
            display,
            reset
        } 
    })()
     
//      function handleCellX() {
//         cells.forEach((cell,index)=> {
//         cell.addEventListener('click', ()=>{
//            gameBoard.addValue('X',index)
//             cell.textContent = gameBoard.display(index);
//         })
       
//      })
        
//      }
//      function handleCellO() {
//         cells.forEach((cell,index)=> {
//         cell.addEventListener('click', ()=>{
//            gameBoard.addValue('O',index)
//             cell.textContent = gameBoard.display(index);
//         })
       
//      })
        
//      }

     function handleNewGame() {
    newGame.addEventListener("click", () => {
        gameBoard.reset();
        cells.forEach((cell) => {
            cell.textContent = "";
        });
    });
}

// handleCellX();
// handleCellO();

cells.forEach((cell,index)=> {
        cell.addEventListener('click', ()=>{
           gameBoard.addValue('O',index)
            cell.textContent = gameBoard.display(index);
        })
       
     })

handleNewGame();
/*To alternate between only two values across an array up to a fixed length limit, use Array.from() with the modulo operator (%) on the index:
javascript
const val1 = "A";
const val2 = "B";
const limit = 6;

const result = Array.from({ length: limit }, (_, index) => 
  index % 2 === 0 ? val1 : val2
);

console.log(result); 
// Output: ["A", "B", "A", "B", "A", "B"]
Use code with caution.

How it works

• Array.from({ length: limit }). Creates an array with the exact number of slots defined by limit. [1] (https://www.youtube.com/watch?v=5vus_ie5ohQ&t=89)
• index % 2 === 0. Checks if the current position is even (0, 2, 4...) or odd (1, 3, 5...).
• ? val1 : val2. Places val1 on even indices and val2 on odd indices so they take turns without reversing order.

Alternative: Filling an existing array

If you already have an array with a set length (for example, new Array(5)), you can populate it using .map():
javascript
const existingArray = new Array(5).fill(null);
const filled = existingArray.map((_, i) => (i % 2 === 0 ? "X" : "O"));

console.log(filled);
// Output: ["X", "O", "X", "O", "X"]
Use code with caution.
If you are trying to interleave elements from two existing arrays or pass these values into a function one by one, share a quick snippet of your current code and I can tailor the solution.
*/
