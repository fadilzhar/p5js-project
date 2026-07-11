let kumpulanBola = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function draw() {
  background(15, 22, 36, 25);
  
  for (let i = 0; i < kumpulanBola.length; i++) {
    let bola = kumpulanBola[i];
    
    bola.x += bola.speedX;
    bola.y += bola.speedY;
    
    if (bola.x - bola.ukuran/2 < 0 || bola.x + bola.ukuran/2 > width) {
      bola.speedX *= -1;
    }
    if (bola.y - bola.ukuran/2 < 0 || bola.y + bola.ukuran/2 > height) {
      bola.speedY *= -1;
    }
    
    bikinVisualBola(bola.x, bola.y, bola.ukuran, bola.warnaDasar);
  }
}

function bikinVisualBola(posX, posY, diameter, warna) {
  push();
  noStroke();
  
  fill(red(warna), green(warna), blue(warna), 80);
  ellipse(posX, posY, diameter + 15);
  
  fill(warna);
  ellipse(posX, posY, diameter);
  pop();
}

function mousePressed() {
  let bolaBaru = {
    x: mouseX,
    y: mouseY,
    ukuran: random(20, 50),
    speedX: random(-3, 3),
    speedY: random(-3, 3),
    warnaDasar: color(random(100, 255), random(100, 255), 255)
  };
  
  kumpulanBola.push(bolaBaru);
}

function keyPressed() {
  if (key === 'c' || key === 'C') {
    kumpulanBola = [];
  }
}


function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}