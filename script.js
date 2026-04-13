//Object Selected: Stylized Tree
//Animated: Firefly, TreeSway, Stars
//Feature: Mouse Hover for Interaction
//Used ([".","*","•"]) to supply text requirement

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const resetBtn = document.getElementById('resetBtn'); //reset button
const pauseBtn = document.getElementById('pauseBtn'); //pause button
const colorPicker = document.getElementById('colorPicker'); //color picker

//VARIABLE INITIALIZATIONS
var fireflies = [];
var stars = [];
var mouse = {
    x: 0,
    y: 0,
    active: false
};
var swayOffset = 0;
var isAnimating = true; //pause/play state
var treeColor = '#cc744e'; //tree trunk color


//CORE FUNCTION CALLS
generateFireflies(); //generates fireflies
generateStars(); //generates stars

animate(); //starts animation

//FUNCTIONS/EVENT LISTENERS:

//reset button
resetBtn.addEventListener('click', () => {
    fireflies = [];
    stars = [];
    generateFireflies();
    generateStars();
    console.log("Scene reset!");
});

//pause/play button
pauseBtn.addEventListener('click', () => {
    isAnimating = !isAnimating;
    pauseBtn.textContent = isAnimating ? 'Pause' : 'Play';
    console.log(isAnimating ? "Animation resumed" : "Animation paused");
});

//color picker
colorPicker.addEventListener('change', (e) => {
    treeColor = e.target.value;
    console.log("Tree color changed to: " + treeColor);
});

//Mouse Hover
canvas.addEventListener("mousemove", (e) => {
    let rect = canvas.getBoundingClientRect();
    mouse.x = e.clientX - rect.left;
    mouse.y = e.clientY - rect.top;
});

canvas.addEventListener("mouseenter", () => {
    mouse.active = true;
    console.log("Mouse entered canvas at: ", mouse.x, mouse.y);
});

canvas.addEventListener("mouseleave", () => {
    mouse.active = false;
    console.log("Mouse left canvas");
});

//TREE FUNCTION: Swaying Leaves
function updateSway() {

    let intensity = mouse.active ? 8 : 5;

    swayOffset = Math.sin(Date.now() * 0.0015) * intensity;
}

//STAR FUNCTIONS: DRAW - GENERATE - UPDATE
function drawStars() {

    ctx.save();

    ctx.fillStyle = "white";
    ctx.shadowBlur = 6;
    ctx.shadowColor = "white";

    stars.forEach(s => {
        ctx.globalAlpha = s.alpha;
        ctx.fillStyle = "white";
        ctx.font = s.size + "px Arial";
        ctx.fillText(s.symbol, s.x, s.y);
    });

    ctx.restore();
}

function generateStars() {
    let symbols = [".", "*", "•"];

    for (let i = 0; i < 120; i++) {
        stars.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            symbol: symbols[Math.floor(Math.random() * symbols.length)],
            size: Math.random() * 4 + 8,
            alpha: Math.random(), 
            phase: Math.random() * Math.PI*2
        });
    }
}

function updateStars() {
    stars.forEach(s => {
        s.phase += 0.02;
        s.alpha = 0.5 + Math.sin(s.phase) * 0.5;
    });
}

//star function: allows stars to not be generated behind moon layer
function isInsideMoon(x, y, moonX, moonY, radius) {
    let dx = x - moonX;
    let dy = y - moonY;
    return Math.sqrt(dx*dx + dy*dy) < radius;
}

//FIREFLY FUNCTIONS: DRAW - GENERATE - UPDATE
function drawFireflies() {
        ctx.save();
    fireflies.forEach(f => {
  

        // depth / alpha variation
        ctx.globalAlpha = f.baseAlpha;

        ctx.shadowBlur = f.glow;
        ctx.shadowColor = f.color;

        ctx.fillStyle = f.color;
        ctx.font = f.size * 4 + "px Arial";

        // slight color variation per frame
        const colors = ["#ffee88", "#fff5aa", "#ffffcc"];
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];

        ctx.fillText("•", f.x, f.y);


    });
            ctx.restore();
}

function updateFireflies() {
    fireflies.forEach(f => {
      //base movement
        f.x += f.speedX;
        f.y += f.speedY;

        f.glow += Math.sin(Date.now() * 0.01) * 0.5;
        if (f.glow < 3) f.glow = 3;
        if (f.glow > 30) f.glow = 30;

        f.y += Math.sin(Date.now() * 0.002 + f.x) * 0.15;

        if (f.x < -20) f.x = canvas.width + 20;
        if (f.x > canvas.width + 20) f.x = -20;
        if (f.y < -20) f.y = canvas.height + 20;
        if (f.y > canvas.height + 20) f.y = -20;

        if (mouse.active) {

            let dx = f.x - mouse.x;
            let dy = f.y - mouse.y;
            let dist = Math.sqrt(dx*dx + dy*dy);

            if (dist < 100) {
                f.x += dx * 0.05;
                f.y += dy * 0.05;

                f.glow = Math.min(f.glow + 1, 40);
            } else {
                f.glow = Math.max(f.glow - 0.5, 15);
            }
        }
    });
}

function generateFireflies() {
    fireflies = [];

    const colors = ["#ffee88", "#fff5aa", "#ffffcc"];

    for (let i = 0; i < 50; i++) {
        fireflies.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height * 0.6 + 150,
            size: Math.random() * 3 + 2,
            speedX: (Math.random() - 0.5) * 0.8,
            speedY: (Math.random() - 0.5) * 0.8,
            glow: Math.random() * 15 + 8,
            color: colors[Math.floor(Math.random() * colors.length)],
            baseAlpha: 0.6 + Math.random() * 0.4
        });
    }
}

//function for animations
function animate() {
    if (isAnimating) {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        drawBackground();

        ctx.save();
        updateStars(); //updates the stars for twinkle effect
        updateFireflies(); //updates the fireflies
        updateSway(); //updates swaying of trees
        drawScene();
        ctx.restore();
    }
    requestAnimationFrame(animate);
}

//draws the whole scene
function drawScene() {
drawStars();
drawMoon();
drawClouds();
drawBackLeaves();
drawTree();
drawLeaves();
drawGrass();
drawVignette();
drawFireflies();
}

//draws cluster of clouds
function drawClouds() {
  clouds(-250,950,'#92b1e9a6');
  clouds(750,950,'#92b1e9a6');
}

//draws the cluster of leaves at the back of the trunk
function drawBackLeaves() {
  ctx.save();
  ctx.translate(swayOffset, 0);
  ctx.globalAlpha= 0.95;
  
  leaves(375,775,'#286955');
  leaves(400,475,'#286955');
  leaves(300,550,'#286955');
  
  ctx.globalAlpha = 1;
  ctx.restore();
}

//draws the cluster of leaves at the front of the trunk
function drawLeaves() {
  ctx.save();
  ctx.translate(swayOffset, 0);
  
  leaves(325,375,'#0d8444');
  leaves(50,675,'#0d8444',2,2);
  
  ctx.restore();
}

//draws the structure of the tree including bushes
function drawTree() {
  bush(600,950,'#0d6d39');
  trunk(300,950, treeColor);
  bush(650,950,'#0d8444');
  bush(175,950,'#0d8444');
  bush(650,950,'#0d8444');
}

//Background
function drawBackground()
{ 
  let grad = ctx.createLinearGradient(0,0,0,canvas.height);
  grad.addColorStop(0,'#0f2027');
  grad.addColorStop(1,'#2c5364');
  ctx.fillStyle = grad;
  ctx.fillRect (0,0,canvas.width,canvas.height); 
}

//clouds
function clouds(x,y,color) {
  ctx.beginPath();
  ctx.moveTo(x,y);
  ctx.quadraticCurveTo(x+20,y-100,x+75,y-100);
  ctx.quadraticCurveTo(x+125,y-100,x+150,y-50);
  ctx.quadraticCurveTo(x+100,y-100,x+150,y-200);
  ctx.quadraticCurveTo(x+225,y-325,x+300,y-200);
  ctx.quadraticCurveTo(x+425,y-225,x+375,y-100);
  ctx.quadraticCurveTo(x+450,y-100,x+475,y);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.closePath();
}

//Moon
function drawMoon() {
  ctx.beginPath();
  ctx.arc(500,525,300,0,Math.PI*2)
  ctx.fillStyle = '#fada24';
  ctx.shadowBlur = 30;
  ctx.shadowColor = "yellow";
  ctx.fill();
  ctx.closePath();
  ctx.shadowColor = "transparent";
}

function trunk(x,y,color) {

  //SEPARATE BRANCH AT TOP OF TRUNK
  ctx.beginPath();
  ctx.moveTo(600, 650);
  ctx.bezierCurveTo(425,525,400,300,475,375);
  ctx.lineTo(475,325);
  ctx.bezierCurveTo(500,650,725,575,700,525);
  ctx.fillStyle = '#7b4142';
  ctx.fill();
  ctx.closePath();

  //BASE TRUNK
  ctx.beginPath();
  ctx.moveTo(x,y);
  ctx.quadraticCurveTo(0,625,350,575);
  ctx.quadraticCurveTo(400,650,550,575);
  ctx.bezierCurveTo(600,500,625,450,450,350);
  ctx.lineTo(600,325);
  ctx.bezierCurveTo(850,550,750,700,575,800);
  ctx.quadraticCurveTo(750,850,600,y)
  ctx.fillStyle = color;
  ctx.fill();
  ctx.closePath();

  //TRUNK SHADOW
  ctx.beginPath();
  ctx.moveTo(x,y);
  ctx.quadraticCurveTo(0,625,350,575);
  ctx.quadraticCurveTo(400,650,550,575);
  ctx.quadraticCurveTo(300,700,x,y);
  ctx.fillStyle = '#91534b';
  ctx.fill();
  ctx.closePath();
}

//bush
function bush(x,y,color) {
  let bushcurvex = x-50;
  let bushcurvey = y-100;

  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.quadraticCurveTo(bushcurvex,bushcurvey, x+25, y-50)
  ctx.quadraticCurveTo(bushcurvex+40, bushcurvey+10, x+50, y-50);
  ctx.quadraticCurveTo(bushcurvex+95,bushcurvey-50,x+125,y-50);
  ctx.quadraticCurveTo(bushcurvex+230,bushcurvey-30,x+150, y-50);
  ctx.quadraticCurveTo(bushcurvex+250,bushcurvey,x+160, y-50)
  ctx.quadraticCurveTo(bushcurvex+300, bushcurvey, x+225, y);
  ctx.fillStyle = color;
  ctx.fill();
  ctx.closePath();

}

//leaves
function leaves(x,y,color,scalex = 1,scaley = 1) {
    let leafcurvex = x-75;
    let leafcurvey = y-100;

    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.quadraticCurveTo(leafcurvex,leafcurvey,x+50,y-75)
    ctx.quadraticCurveTo(leafcurvex + 150, leafcurvey - 75, x+200, y-125)
    ctx.quadraticCurveTo(leafcurvex+450,leafcurvey-125, x+425,y-75)
    ctx.quadraticCurveTo(leafcurvex+ 600,leafcurvey+75, x+475,y+25)
    ctx.quadraticCurveTo(leafcurvex+400,leafcurvey + 175, x+255,y+25)
    ctx.quadraticCurveTo(leafcurvex+100,leafcurvey+150,x,y)
    ctx.scale(scalex,scaley);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.closePath();

}

//grass
function drawGrass () {
  ctx.fillStyle="#0d8444";
ctx.fillRect(0,950,canvas.width,250);
}

//draws vignette
function drawVignette() {

    let gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 100,   // inner circle
        canvas.width / 2, canvas.height / 2, canvas.width / 1.2 // outer
    );

    gradient.addColorStop(0, "rgba(0,0,0,0)");
    gradient.addColorStop(1, "rgba(0,0,0,0.7)");

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}



// AREA RESERVED FOR THE GRIDLINES AND COORDINATES (CURRENTLY COMMENTED)
// ctx.save();
// ctx.strokeStyle = 'black';
// ctx.lineWidth = 2;
// ctx.strokeRect(0, 0, canvas.width, canvas.height);
// ctx.restore();

// ctx.globalAlpha = 0.2;
// drawGrid(ctx, 25, '#04053f'); 
// ctx.globalAlpha = 1.0;

// function drawGrid(ctx, spacing = 25, color = '#ccc') {
//   const { width, height } = ctx.canvas;
//   ctx.save();
//   ctx.strokeStyle = color;
//   ctx.lineWidth = 0.5;

//   // vertical lines
//   for (let x = spacing; x < width; x += spacing) {
//     ctx.font = "7px Arial";
//     ctx.fillText(x, x, 5);
//     ctx.beginPath();
//     ctx.moveTo(x, 0);
//     ctx.lineTo(x, height);
//     ctx.stroke();
//   }

//   // horizontal lines
//   for (let y = spacing; y < height; y += spacing) {
//     ctx.font = "7px Arial";
//     ctx.fillText(y, 5, y);
//     ctx.beginPath();
//     ctx.moveTo(0, y);
//     ctx.lineTo(width, y);
//     ctx.stroke();
//   }

//   ctx.restore();
// }
