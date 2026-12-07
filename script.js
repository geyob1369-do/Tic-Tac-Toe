const cells = document.querySelectorAll(".btn")
const newGame = document.querySelector(".new")// clears the board and 

     const gameBoard = (function(){
        const board = ['2','a','b','c','d','e','f','g','h'];//untoucheable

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
            return board.fill(undefined)
        }

        return{
            addValue,
            display,
            reset
        }


     })()

     cells.forEach((cell,index)=> {
        cell.addEventListener('click', ()=>{
            cell.textContent = gameBoard.display(index);
        })
     })
    newGame.addEventListener("click",()=>{
       cells.forEach(cell => {
        cell.textContent = gameBoard.reset();
        
       });
    })
     
     
   

   


    
