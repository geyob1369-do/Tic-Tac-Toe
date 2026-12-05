
const GameBoard = (function(){ //gameboard module - needs to be encapsulated
    const board = ['','','','','','','','',''] //priavte var
    
    function retrieveBoard() {
       return [...board] // we copy the board array to keep board arrays privacy , in short for encapsulation.
        
    }

    function placeMarker(index,value) {


        if ((index>=0 && index<=8)&&(value ==="X" || value ==='O')) {
            
            return board[index]=value;
            
        }
    }

    function resetBoard() {
        board.fill("")//to  overwrite each element of the board 
}

    return{
        retrieveBoard,
        placeMarker,
        resetBoard
    }
})()

console.log(GameBoard.retrieveBoard());

GameBoard.placeMarker(0, "X");
GameBoard.placeMarker(4, "O");

console.log(GameBoard.retrieveBoard());

GameBoard.resetBoard();

console.log(GameBoard.retrieveBoard());