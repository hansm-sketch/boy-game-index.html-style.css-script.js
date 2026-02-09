<!DOCTYPE html>
<html>
<head>
  <title>Boy Pot Game</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <h1>Boy Pot Game</h1>

  <div id="game">
    <img id="boy" src="https://i.imgur.com/8QfQFQp.png" alt="Boy">
    <p id="status">Click Start to play</p>
    <p id="timer">60</p>
  </div>

  <button onclick="startGame()">Start</button>

  <script src="script.js"></script>
</body>
</html>
body {
  text-align: center;
  font-family: Arial, sans-serif;
  background: #f0f0f0;
}

#game {
  margin: 20px auto;
}

#boy {
  width: 150px;
  transition: transform 0.5s;
}

.working {
  transform: rotate(10deg);
}
let timeLeft = 60;
let timer;
let gameRunning = false;

function startGame() {
  if (gameRunning) return;

  gameRunning = true;
  timeLeft = 60;

  document.getElementById("status").innerText = "Boy is making a pot...";
  document.getElementById("boy").classList.add("working");

  timer = setInterval(() => {
    timeLeft--;
    document.getElementById("timer").innerText = timeLeft;

    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  clearInterval(timer);
  gameRunning = false;

  document.getElementById("status").innerText = "Game Over!";
  document.getElementById("boy").classList.remove("working");
}
