let stars = []

let firefly_dir = 0

let frames_per_tp = 200

let phase = 0
let phaseDisplayTimer = 100

let flySpeed = 1

let gameOver = false

let score = 0

let fx = 200
let fy = 200

let GameDuration = 30

let duration = GameDuration
let startTime = 0

function setup() {
  for (let i = 0; i < 100; i++){
    let starSize = Math.random()*5
    let starY = Math.random()*340
    let starCol = lerpColor(color(255, 255, 255), color(15, 10, 25), starY/440)
    stars.push([Math.random()*400, starY, starSize, starSize, starCol])
  }
  TeleportRandom()
}

function bg(){
  createCanvas(400, 400);
  background(15, 10, 25);
  noStroke();
    if (phase == 0){
    fill(255, 240, 200);
  } else if (phase == 1){
    fill(230, 0, 0)
  } else {
    fill(96, 99, 255)
  }
  ellipse(335, 90, 75, 75);
  fill(15, 10, 25);
  ellipse(320, 79, 75, 75);


  for (i = 0; i < stars.length; i++){
    let star = stars[i]
    fill(star[4])
    ellipse(star[0], star[1], star[2], star[3])
  }

  fill(40, 30, 50);
  rect(0, 340, 480, 60);

  fill(35, 27, 43)

  for (let i = 0; i < 5; i++){
      for (let j = 0; j < 18; j++){
        rect(j*24 - ((i%2)*12), 343+(i*12), 20, 8)
    }
  }
}

function draw() {
  bg()

  firefly_dir += (Math.random() * 0.5) - 0.25
  firefly_dir %= TAU

  flySpeed = 1 + (phase * 0.3)
  
  fx += cos(firefly_dir) * 2.5 * flySpeed
  fy += sin(firefly_dir) * 2.5 * flySpeed

  if (fx < 0 || fx > 400 || fy < 0 || fy > 400){
    firefly_dir += PI + (Math.random() * 0.5 * flySpeed) - (0.25 * flySpeed)
    firefly_dir %= TAU
  }

  if (frameCount % frames_per_tp == 0){
    TeleportRandom()
  }
  
  drawFirefly(fx, fy)

  fill(255, 255, 255)
  textSize(35)
  textFont("Georgia")
  strokeWeight(2)
  stroke(0, 0, 0)
  text("Score: " + score, 15, 40)

  duration = GameDuration - floor((millis()-startTime) / 1000)

  if (millis() - startTime > GameDuration * 1000){
    startTime = millis()
    if (phase < 2){
      phase += 1
      phaseDisplayTimer = 100
    } else{
      gameOver = true
    }
    }

  
  if (phase == 0){
    fill(255, 255, 255)
  } else if (phase == 1){
    fill(230, 0, 0)
  } else {
    fill(96, 99, 255)
  }
  text("Time: " + duration, 250, 40)

  if (phaseDisplayTimer > 0){
  textSize(60)
  text("Level " + (phase+1), 100, 200)
  phaseDisplayTimer -= 1
  }

  if (gameOver){
    fill(0, 0, 0)
    rect(0, 0, 400, 400)

    fill(255, 255, 255)
    textSize(60)
    text("Game Over!", 40, 170)
    text("Score = " + (score), 70, 250)
  }
}


function drawFirefly(xPos, yPos){
  fill(255, 247, 163)
  ellipse(xPos-10, yPos-3, 12, 12)
  ellipse(xPos+10, yPos-3, 12, 12)

  fill(255, 245, 130)
  ellipse(xPos, yPos, 20, 20)

  fill(0, 0, 0)
  ellipse(xPos, yPos+2.5, 10, 10)

  fill(255, 245, 130)
  ellipse(xPos, yPos-3, 17, 17)
  
  fill(0, 0, 0)
  ellipse(xPos-3.5, yPos-3, 4.5, 4.5)
  ellipse(xPos+3.5, yPos-3, 4.5, 4.5)

  fill(255, 255, 255)
  ellipse(xPos-3, yPos-3.5, 2, 2)
  ellipse(xPos+4, yPos-3.5, 2, 2)
}

function TeleportRandom(){
  fx = Math.random()*400
  fy = Math.random()*400
}

function mousePressed(){
  if (dist(mouseX, mouseY, fx, fy) < 20) {
    score++
    TeleportRandom()
  }
}