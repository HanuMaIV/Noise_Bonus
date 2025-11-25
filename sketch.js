let nPosX, nPosY, nSpeed, d;

function setup() {
  // Create a canvas that fills the entire browser window
  createCanvas(windowWidth, windowHeight);
  background(220);

  // starting coordinates of the noise pattern
  nPosX = 500;
  nPosY = 5000;

  nSpeed = 0.002;
  d = (10,30);
}

function draw() {
  
  let xNoise = noise(nPosX += nSpeed);
  let yNoise = noise(nPosY += nSpeed);

  let xMove = map(xNoise,0,1,0,width);
  let yMove = map(yNoise,0,1,0,height);

  strokeWeight(0.2);
  noFill();
  circle(xMove,yMove, d);

}
