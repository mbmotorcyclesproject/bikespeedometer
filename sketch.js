let angle = 0;        // current needle angle (smoothed)
let targetAngle = 0;  // target angle
let vibration = 0;    // needle shake
let targetMPH = 0;    // **accurate MPH value (no lerp)**

function setup() {
  createCanvas(400, 400);
  angleMode(DEGREES);
}

function draw() {
  background(20, 20, 30);

  // ----- INPUT: mouseX = 0 to 120 MPH -----
  let mouseRatio = constrain(mouseX / width, 0, 1);
  targetMPH = mouseRatio * 120;  // **Instant & accurate**

  // ----- SMOOTH NEEDLE (visual only) -----
  targetAngle = map(targetMPH, 0, 120, -165, 165);
  angle = lerp(angle, targetAngle, 0.12);  // needle lags slightly for cool effect

  // ----- VIBRATION -----
  vibration = map(targetMPH, 80, 120, 0, 10);
  let shake = random(-vibration, vibration);

  // ----- DRAW -----
  translate(width / 2, height / 2);
  drawFullGauge();
  drawNeedle(angle + shake);
  drawClockwiseLabels();
  drawDigitalMPH();          // uses **targetMPH** → instant & accurate
  drawChromeReflection();

  // ----- TEXT INSTRUCTIONS -----
  push();
  resetMatrix();
  fill(255);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(18);
  text("HOW FAST ARE YOU GOING?", width/2, 25);
  
  textSize(16);
  textStyle(NORMAL);
  text("MOVE MOUSE HERE", width/2, height - 25);
  pop();
}

/* ==============================================================
   FULL 360 degrees GAUGE – COLOR ZONES FOLLOW MPH
   ============================================================== */
function drawFullGauge() {
  push();
  noFill();

  strokeWeight(22);
  stroke(35, 35, 45);
  ellipse(0, 0, 302, 302);

  const segments = 36;
  for (let i = 0; i < segments; i++) {
    let a1 = map(i, 0, segments, -165, 165);
    let a2 = map(i + 1, 0, segments, -165, 165);

    let value = map(a1, -165, 165, 0, 120);

    let r, g, b;
    if (value <= 40) {
      r = 255;
      g = map(value, 0, 40, 0, 255);
      b = 0;
    } else if (value <= 80) {
      r = map(value, 40, 80, 255, 0);
      g = 255;
      b = 0;
    } else {
      r = map(value, 80, 120, 0, 255);
      g = map(value, 80, 120, 255, 0);
      b = 0;
    }

    stroke(r, g, b);
    strokeWeight(18);
    arc(0, 0, 300, 300, a1, a2);
  }
  pop();
}

/* ==============================================================
   NEEDLE
   ============================================================== */
function drawNeedle(rot) {
  push();
  rotate(rot);
  stroke(255, 50, 50);
  strokeWeight(4);
  line(0, 0, 0, -130);

  fill(200, 30, 30);
  noStroke();
  ellipse(0, 0, 20, 20);

  drawingContext.shadowBlur = 20;
  drawingContext.shadowColor = 'rgba(255,100,100,0.8)';
  ellipse(0, 0, 24, 24);
  drawingContext.shadowBlur = 0;
  pop();
}

/* ==============================================================
   LABELS – 0 next to 10, 120 next to 110
   ============================================================== */
function drawClockwiseLabels() {
  push();
  fill(255);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);

  for (let i = 0; i <= 12; i++) {
    let value = i * 10;
    let ang = map(i, 0, 12, -165, 165);
    let x = 135 * cos(ang);
    let y = 135 * sin(ang);

    textSize(18);
    text(value, x, y);
  }

  textSize(14);
  textStyle(NORMAL);
  text("MPH", 0, 80);
  pop();
}

/* ==============================================================
   DIGITAL MPH IN CENTER – **INSTANT & ACCURATE**
   ============================================================== */
function drawDigitalMPH() {
  push();
  fill(255, 100, 100);
  textAlign(CENTER, CENTER);
  textStyle(BOLD);
  textSize(48);
  text(floor(targetMPH), 0, 0);  // ← Uses **targetMPH**, not smoothed value

  fill(200);
  textSize(16);
  textStyle(NORMAL);
  text("MPH", 0, 28);
  pop();
}

/* ==============================================================
   CHROME SHINE
   ============================================================== */
function drawChromeReflection() {
  push();
  noFill();
  stroke(255, 255, 255, 120);
  strokeWeight(4);
  arc(0, 0, 310, 310, -150, -30);
  arc(0, 0, 305, 305, -155, -25);

  stroke(255, 255, 255, 60);
  arc(0, 0, 310, 310, 30, 150);
  pop();
}