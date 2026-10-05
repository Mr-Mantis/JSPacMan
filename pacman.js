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
//X = wall, O = skip, P = pac man, ' ' = food
//Ghosts: b = blue, o = orange, p = pink, r = red
const tileMap = [
    "XXXXXXXXXXXXXXXXXXX",
    "X        X        X",
    "X XX XXX X XXX XX X",
    "X                 X",
    "X XX X XXXXX X XX X",
    "X    X       X    X",
    "XXXX XXXX XXXX XXXX",
    "OOOX X       X XOOO",
    "XXXX X XXrXX X XXXX",
    "O       bpo       O",
    "XXXX X XXXXX X XXXX",
    "OOOX X       X XOOO",
    "XXXX X XXXXX X XXXX",
    "X        X        X",
    "X XX XXX X XXX XX X",
    "X  X     P     X  X",
    "XX X X XXXXX X X XX",
    "X    X   X   X    X",
    "X XXXXXX X XXXXXX X",
    "X                 X",
    "XXXXXXXXXXXXXXXXXXX" 
];


const walls=new Set();
const foods=new Set();
const Ghosts=new Set();
let pacman;

window.onload=function() {
    board = document.getElementById("board");
    board.height=boardHeight;
    board.width=boardWidth;
    context=board.getContext("2d"); //used for drawing on the board

    loadImages();
}

function loadImages() {
    wallImage=new image();
    wallImage.src="./wall.png";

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

function loadMap(){
	walls.clear();
	foods.clear();
	Ghosts.clear();

}


class block {
	construction(image,x,y,width,height){
this.image = Image;
	this.x=x;
	this.y=y;
	this.width=width;
	this.height=height;

	this.startx=x;
	this.starty=y;
}   
}