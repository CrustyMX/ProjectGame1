(function () {
  const canvas = document.getElementById("game");
  const ctx = canvas.getContext("2d");
  const scoreEl = document.getElementById("score");
  const highEl = document.getElementById("high");
  const statusEl = document.getElementById("status");

  const GRID = 20;
  const COLS = canvas.width / GRID;
  const ROWS = canvas.height / GRID;
  const TICK_MS = 110;
  const HIGH_KEY = "projectgame1-snake-high";

  let snake;
  let dir;
  let nextDir;
  let food;
  let score;
  let high;
  let tickId;
  let running;

  function loadHigh() {
    const v = parseInt(localStorage.getItem(HIGH_KEY) || "0", 10);
    return Number.isFinite(v) ? v : 0;
  }

  function saveHigh(v) {
    localStorage.setItem(HIGH_KEY, String(v));
  }

  function randCell() {
    return {
      x: Math.floor(Math.random() * COLS),
      y: Math.floor(Math.random() * ROWS),
    };
  }

  function foodNotOnSnake() {
    let c;
    do {
      c = randCell();
    } while (snake.some((s) => s.x === c.x && s.y === c.y));
    return c;
  }

  function reset() {
    snake = [
      { x: 8, y: 10 },
      { x: 7, y: 10 },
      { x: 6, y: 10 },
    ];
    dir = { x: 1, y: 0 };
    nextDir = { ...dir };
    food = foodNotOnSnake();
    score = 0;
    high = loadHigh();
    running = true;
    statusEl.textContent = "";
    statusEl.classList.remove("game-over");
    scoreEl.textContent = "Score: 0";
    highEl.textContent = "Best: " + high;
    if (tickId) clearInterval(tickId);
    tickId = setInterval(tick, TICK_MS);
    draw();
  }

  function die(msg) {
    running = false;
    clearInterval(tickId);
    tickId = null;
    statusEl.textContent = msg + " Press Space to play again.";
    statusEl.classList.add("game-over");
  }

  function tick() {
    if (!running) return;
    dir = nextDir;
    const head = snake[0];
    const nh = { x: head.x + dir.x, y: head.y + dir.y };

    if (nh.x < 0 || nh.x >= COLS || nh.y < 0 || nh.y >= ROWS) {
      die("Wall!");
      return;
    }
    if (snake.some((s) => s.x === nh.x && s.y === nh.y)) {
      die("Tail!");
      return;
    }

    snake.unshift(nh);
    if (nh.x === food.x && nh.y === food.y) {
      score += 1;
      scoreEl.textContent = "Score: " + score;
      if (score > high) {
        high = score;
        saveHigh(high);
        highEl.textContent = "Best: " + high;
      }
      food = foodNotOnSnake();
    } else {
      snake.pop();
    }
    draw();
  }

  function drawCell(x, y, fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(x * GRID + 1, y * GRID + 1, GRID - 2, GRID - 2);
  }

  function draw() {
    ctx.fillStyle = "#1a2332";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    drawCell(food.x, food.y, "#f0883e");

    snake.forEach((seg, i) => {
      const g = i === 0 ? "#56d364" : "#3fb950";
      drawCell(seg.x, seg.y, g);
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.code === "Space") {
      e.preventDefault();
      reset();
      return;
    }
    if (!running) return;

    let nx = dir.x;
    let ny = dir.y;
    switch (e.key) {
      case "ArrowUp":
        e.preventDefault();
        nx = 0;
        ny = -1;
        break;
      case "ArrowDown":
        e.preventDefault();
        nx = 0;
        ny = 1;
        break;
      case "ArrowLeft":
        e.preventDefault();
        nx = -1;
        ny = 0;
        break;
      case "ArrowRight":
        e.preventDefault();
        nx = 1;
        ny = 0;
        break;
      default:
        return;
    }
    if (nx === -dir.x && ny === -dir.y) return;
    nextDir = { x: nx, y: ny };
  });

  high = loadHigh();
  highEl.textContent = "Best: " + high;
  reset();
})();
