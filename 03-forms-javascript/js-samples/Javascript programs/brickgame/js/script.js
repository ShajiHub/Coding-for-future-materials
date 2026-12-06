var stage = document.getElementById('stageDiv');
var ctx = stage.getContext('2d');

var x = stage.width / 2;
var y = stage.height - 30; 

var dx = 2;
var dy = -2;
var ballRadius = 8;
var paddleHeight = 15;
var paddleWidth = 100;
var paddleX = (stage.width - paddleWidth) / 2;//to keep the paddle in center of bottom stage
var rightPressed = false;
var leftPressed = false;
var totalRowsForBrick = 4;
var totalColumnsForBrick = 6;
var brickWidth = 75;
var brickHeight = 20;
var brickPadding = 20;
var brickOffsetTop = 80;
var brickOffsetLeft = 100;
var score = 0;
var lives = 3;

//setting up array for bricks and its status to 1
var bricks = [];
for (col = 0; col < totalColumnsForBrick; col++) {
  bricks[col] = [];
  for (row = 0; row < totalRowsForBrick; row++) {
    bricks[col][row] = {
      x: 0,
      y: 0,
      status: 1
    };
  }
}

//preparing key listener
document.addEventListener("keydown", keyDownHandler);
document.addEventListener("keyup", keyUpHandler);

//key handlers to capture and compare the key pressed
function keyDownHandler(e) {//when key pressed
  if (e.keyCode === 39) {
    rightPressed = true;
  } else if (e.keyCode === 37) {
    leftPressed = true;
  }
}

function keyUpHandler(e) {//when key released
  if (e.keyCode === 39) {
    rightPressed = false;
  } else if (e.keyCode === 37) {
    leftPressed = false;
  }
}

function drawBricks() {// draw blocks if the status is 1
  for (col = 0; col < totalColumnsForBrick; col++) {
    for (row = 0; row < totalRowsForBrick; row++) {
      if (bricks[col][row].status === 1) {
      //number of cols and rows considering left and top positions
        var brickX = (col * (brickWidth + brickPadding)) + brickOffsetLeft;
        var brickY = (row * (brickHeight + brickPadding)) + brickOffsetTop;

        bricks[col][row].x = brickX;
        bricks[col][row].y = brickY;
        ctx.beginPath();
        ctx.rect(brickX, brickY, brickWidth, brickHeight);
        ctx.fillStyle = "#451b0c";
        ctx.fill();
        ctx.closePath();
      }
    }
  }
}

function drawBall() {
  ctx.beginPath();
  ctx.arc(x, y, ballRadius, 0, Math.PI * 2);
  ctx.fillStyle = "#AABB0c";
  ctx.fill();
  ctx.closePath(); //once close drawing ball is done
}

function drawPaddle() {
  ctx.beginPath();
  ctx.roundRect(paddleX, stage.height - paddleHeight, paddleWidth, paddleHeight,20);
  ctx.fillStyle = "#ACBBAA";
  ctx.fill();
  ctx.closePath();//once close drawing paddle is done
}

function collisionDetection() {
  for (col = 0; col < totalColumnsForBrick; col++) {
    for (row = 0; row < totalRowsForBrick; row++) {
      var b = bricks[col][row];
      if (b.status === 1) {
        if (x > b.x && x < b.x + brickWidth && y > b.y && y < b.y + brickHeight) {
          dy = -dy;
          b.status = 0;
          score++;
          if (score === totalRowsForBrick * totalColumnsForBrick) {
            alert("YOU WIN!");
            document.location.reload();
          }
        }
      }
    }
  }
}

function drawScore() {
  ctx.font = "24px Arial";
  ctx.fillStyle = "AA95DD";
  ctx.fillText("Score: " + score, 8, 40);
}

function drawLives() {
  ctx.font = "24px Arial";
  ctx.fillStyle = "AA95DD";
  ctx.fillText("Lives: " + lives, stage.width - 95, 40);
}

function draw() {
  ctx.clearRect(0, 0, stage.width, stage.height);//clear the object one moved
  drawBricks();
  drawBall();
  drawPaddle();
  drawScore();
  drawLives();
  collisionDetection();

  if (y + dy < ballRadius) { //top and bottom bounce in stage
    dy = -dy
  } else if (y + dy > stage.height - ballRadius) {
    if (x > paddleX && x < paddleX + paddleWidth) {
      dy = -dy;
    } else {
      lives--;
      if (!lives) {
        alert("GAME OVER");
        document.location.reload();
      } else {
        x = stage.width / 2;
        y = stage.height - 30;
        dx = 2;
        dy = -2;
        paddleX = (stage.width - paddleWidth) / 2;
      }
    }
  }
  if (x + dx > stage.width - ballRadius || x + dx < ballRadius) {
    dx = -dx
  }

  if (rightPressed && paddleX < stage.width - paddleWidth) {
    paddleX += 7;
  } else if (leftPressed && paddleX > 0) {
    paddleX -= 7;
  }

  x += dx; 
  y += dy; 
  requestAnimationFrame(draw);
}
document.addEventListener("mousemove", mouseMoveHandler);

function mouseMoveHandler(e) {
  var relativeX = e.clientX - stage.offsetLeft;
  if (relativeX > 0 + paddleWidth / 2 && relativeX < stage.width - paddleWidth / 2) {
    paddleX = relativeX - paddleWidth / 2;
  }
}
draw();
