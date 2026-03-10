let leftPaddle = document.getElementById("leftPaddle");
let rightPaddle = document.getElementById("rightPaddle");
let ball = document.getElementById("ball");
let leftScoreText = document.getElementById("leftScore");
let rightScoreText = document.getElementById("rightScore");
let message = document.getElementById("message");

let leftPaddleY = 160;
let rightPaddleY = 160;

let ballX = 390;
let ballY = 190;
let ballSpeedX = 4;
let ballSpeedY = 4;

let leftScore = 0;
let rightScore = 0;

let wPressed = false;
let sPressed = false;
let upPressed = false;
let downPressed = false;

let gameRunning = false;

document.addEventListener("keydown", function (event) {
  if (event.key === "w" || event.key === "W") {
    wPressed = true;
  }

  if (event.key === "s" || event.key === "S") {
    sPressed = true;
  }

  if (event.key === "ArrowUp") {
    upPressed = true;
  }

  if (event.key === "ArrowDown") {
    downPressed = true;
  }
});

document.addEventListener("keyup", function (event) {
  if (event.key === "w" || event.key === "W") {
    wPressed = false;
  }

  if (event.key === "s" || event.key === "S") {
    sPressed = false;
  }

  if (event.key === "ArrowUp") {
    upPressed = false;
  }

  if (event.key === "ArrowDown") {
    downPressed = false;
  }
});

function movePaddles() {
  if (wPressed && leftPaddleY > 0) {
    leftPaddleY -= 6;
  }

  if (sPressed && leftPaddleY < 320) {
    leftPaddleY += 6;
  }

  if (upPressed && rightPaddleY > 0) {
    rightPaddleY -= 6;
  }

  if (downPressed && rightPaddleY < 320) {
    rightPaddleY += 6;
  }
}

function moveBall() {
  ballX += ballSpeedX;
  ballY += ballSpeedY;
}

function checkWallCollision() {
  if (ballY <= 0 || ballY >= 380) {
    ballSpeedY *= -1;
  }
}

function checkPaddleCollision() {
  if (
    ballX <= 25 &&
    ballY + 20 >= leftPaddleY &&
    ballY <= leftPaddleY + 80
  ) {
    ballSpeedX *= -1;
  }

  if (
    ballX + 20 >= 775 &&
    ballY + 20 >= rightPaddleY &&
    ballY <= rightPaddleY + 80
  ) {
    ballSpeedX *= -1;
  }
}

function checkScore() {
  if (ballX < 0) {
    rightScore++;
    updateScore();
    resetBall();
  }

  if (ballX > 800) {
    leftScore++;
    updateScore();
    resetBall();
  }
}

function updateScore() {
  leftScoreText.textContent = leftScore;
  rightScoreText.textContent = rightScore;
}

function resetBall() {
  ballX = 390;
  ballY = 190;
  ballSpeedX *= -1;
}

function checkWinner() {
  if (leftScore === 5) {
    message.textContent = "Left Player Wins!";
    gameRunning = false;
  }

  if (rightScore === 5) {
    message.textContent = "Right Player Wins!";
    gameRunning = false;
  }
}

function drawGame() {
  leftPaddle.style.top = leftPaddleY + "px";
  rightPaddle.style.top = rightPaddleY + "px";
  ball.style.left = ballX + "px";
  ball.style.top = ballY + "px";
}

function gameLoop() {
  if (!gameRunning) {
    return;
  }

  movePaddles();
  moveBall();
  checkWallCollision();
  checkPaddleCollision();
  checkScore();
  checkWinner();
  drawGame();

  requestAnimationFrame(gameLoop);
}

function startGame() {
  if (!gameRunning) {
    gameRunning = true;
    message.textContent = "";
    gameLoop();
  }
}

function resetGame() {
  leftScore = 0;
  rightScore = 0;
  leftPaddleY = 160;
  rightPaddleY = 160;
  ballX = 390;
  ballY = 190;
  ballSpeedX = 4;
  ballSpeedY = 4;
  gameRunning = false;
  message.textContent = "";
  updateScore();
  drawGame();
}

drawGame();