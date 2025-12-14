//By Diego Estrada
//referenced Pong! tutorial by The Coding Train

let serial; //variable for the serial object
let latestData; //holds data
let player;
let puck;
let leftscore = 0; //variable that allows scores to be kept track of
let rightscore = 0;

function setup() {
  createCanvas(700, 500);

  puck = new Puck();
  left = new Player(true);
  right = new Player(false);

  serial = new p5.SerialPort(); //serial constructor

  serial.list(); //gets a list of serial ports, helps locate the correct port for board

  serial.open("COM7");

  serial.on("connected", serverConnected); //tells me if connection was successfull

  serial.on("list", gotList); //gives me the list of ports

  serial.on("data", gotData);

  serial.on("error", gotError); //what to do when there's an error

  serial.on("open", gotOpen);

  serial.on("close", gotClose);

  function serverConnected() {
    console.log("Connected to Server"); //tells me if ive connected to the server
  }

  function gotList(thelist) {
    //function to list the ports
    console.log("List of Serial Ports:");

    for (let i = 0; i < thelist.length; i++) {
      console.log(i + " " + thelist[i]);
    }
  }

  function gotOpen() {
    console.log("Serial Port is Open");
  }
  //tells me when port opens/closes
  function gotClose() {
    console.log("Serial Port is Closed");
    latestData = "Serial Port is Closed";
  }

  function gotError(theerror) {
    //lets me know of any errors
    console.log(theerror);
  }

  function gotData() {
    let currentString = serial.readLine(); //store the data in a variable
    trim(currentString); //get rid of whitespace
    if (!currentString) return; //if there's nothing in there, ignore it
    console.log(currentString); //prints numbers
    latestData = currentString; //save it to the global variable
  }
}

function draw() {
  background(0);

  left.show();
  right.show();
  left.update();
  right.update();
  left.moveUp();
  right.moveUp();
  left.moveDown();
  right.moveDown();

  puck.checkPlayerLeft(left);
  puck.checkPlayerRight(right);
  puck.update();
  puck.edges();
  puck.show();

  fill(225);
  textAlign(CENTER);
  textSize(32);
  text(leftscore, 32, 40);
  text(rightscore, width - 32, 40);

  if (keyIsDown(87)) {
    left.moveUp();
  }
  if (keyIsDown(83)) {
    left.moveDown();
  }
  if (keyIsDown(73)) {
    right.moveUp();
  }
  if (keyIsDown(75)) {
    right.moveDown();
  }

  if (latestData == 1 || latestData == 2) {
    left.moveUp();
  } else if (latestData == 3 || latestData == 4) {
    left.moveDown();
  } else if (latestData == 0) {
    left.moveStop();
  }

  if (leftscore == 5) {
    text("PLAYER ONE WINS", width / 2, 40);
    noLoop(); //ends game
    
  } else if (latestData == 6) {
    loop();
  }

  if (rightscore == 5) {
    text("PLAYER TWO WINS", width / 2, 40);
    noLoop();
  }
}
