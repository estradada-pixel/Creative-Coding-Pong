//left pong bar, aka player

class Player {
  constructor(isLeft) { //allows me to create two identical player with one constructor
    
    this.y = height/2;
    this.w = 15;
    this.h = 100;
    this.ychange = 0;
    
    if (isLeft) {
      this.x = this.w;
    } 
    else {
      this.x = width - this.w;
    }
    
  }
  
  show() {
  
    fill(255);
    rectMode(CENTER);
    rect(this.x, this.y, this.w, this.h);
  }
  
  moveUp() {
    this.y = this.y - 10;
    
  }
  
  moveDown() {
    this.y = this.y + 10;
  }
  
  moveStop() {
    this.y = this.y + 0;
  }
  
  update() {
    this.y = constrain(this.y, this.h/2, height-this.h/2);
  }
  

  
  

}
  
