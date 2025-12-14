class Puck {
  constructor() {
  
  this.x = width/2; //always starts puck in the middle
  this.y = height/2;
  this.vx = 7; //puck speed
  this.vy = 7;
  this.r = 12; //puck radius, can help us define edges so it doesn't clip out of the canvas
    
  this.reset();
    
  }
  
  checkPlayerLeft(p) { //checkPlayer checks for paddles, using player and puck heights and widths
    if (this.y - this.r < p.y + p.h/2 &&
        this.y + this.r > p.y - p.h/2 &&
        this.x - this.r < p.x + p.w/2) {
      
      if (this.x > p.x) { //red and angle set up for this.vx and this.vy to change upon contact
        let diff = this.y - (p.y - p.h/2);
        let rad = radians(45);
        let angle = map(diff, 0, p.h, -rad, rad);
        this.vx = 5 * cos(angle);
        this.vy = 5 * sin(angle);
        this.x = p.x + p.w/2 + this.r;
      }
    }
  }
  
  checkPlayerRight(p) {
    if (this.y - this.r < p.y + p.h/2 &&
        this.y + this.r > p.y - p.h/2 &&
        this.x + this.r > p.x - p.w/2) {
      
      if (this.x < p.x) {
        let diff = this.y - (p.y - p.h/2);
        let angle = map(diff, 0, p.h, radians(225), radians(135));
        this.vx = 5 * cos(angle);
        this.vy = 5 * sin(angle);
        this.x = p.x - p.w/2 - this.r;
      }
    }
  }
  
  update() {
    this.x += this.vx;
    this.y += this.vy;
  }
  
  reset() {
    this.x = width/2
    this.y = height/2
    let angle = random(-PI/4, PI/4)
    this.vx = 5 * Math.cos(angle);
    this.vy = 5 * Math.sin(angle);
    
    if (random(1) < 0.5) {
      this.vx *= -1;
    }
  }
  
  edges() { //detects the edges of the canvas, also allows us to add onto scores
    if (this.y - this.r < 0 || this.y + this.r > height) { //using this.r prevents clipping on edges
      this.vy *= -1;
    }
    
    if (this.x + this.r > width) {
      leftscore++ //increases score by 1
      this.reset();
    }
    
    if (this.x - this.r < 0) {
      this.reset();
      rightscore++
    }
  }
  
  show(){
    fill(255);
    ellipse(this.x, this.y, this.r*2);
  }
  
  
  
}