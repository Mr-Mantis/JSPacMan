//board
let board;
const rowCount=21;
const columnCount=19;
const tileSize=32;
const boardWidth=columnCount*tileSize;
const boardHeight=rowCount*tileSize;
let context;

//images
let blueGhostImage;
let orangeGhostImage;
let pinkGhostImage;
let redGhostImage;
let pacmanDownImage;
let pacmanUpImage;
let pacmanLeftImage;
let pacmanRigtImage;
let wallImage;

function loadImages() {
    wallImage=new image();
    wallImage.src ="./wall.png";

    blueGhostImage=new image();
    blueGhostImage.src="./blueGhost.png";
    orangeGhostImage=new image();
    orangeGhostImage.src="./orangeGhost.png";
    pinkGhostImage=new image();
    pinkGhostImage.src="./pinkGhost.png";
    redGhostImage=new image();
    redGhostImage.src="./redGhost.png";

    pacmanDownImage=new image();
    pacmanDownImage.src="./pacmanDown.png";
    pacmanUpImage=new image();
    pacmanUpImage.src="./pacmanUp.png";
    pacmanLeftImage=new image();
    pacmanLeftImage.src="./pacmanLeft.png";
    pacmanRigtImage=new image();
    pacmanRigtImage.src="./pacmanRight.png";
}

window.onload=function() {
    board = document.getElementById("board");
    board.height=boardHeight;
    board.width=boardWidth;
    context=board.getContext("2d"); //used for drawing on the board

    loadImages();
}