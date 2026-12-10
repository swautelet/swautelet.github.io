(function () {
  const canvas = document.getElementById("pong");
  const context = canvas.getContext("2d");
  const playerScoreElement = document.getElementById("player-score");
  const cpuScoreElement = document.getElementById("cpu-score");
  const bonusCountElement = document.getElementById("bonus-count");
  const statusElement = document.getElementById("game-status");
  const startButton = document.getElementById("start-button");
  const resetButton = document.getElementById("reset-button");

  const width = canvas.width;
  const height = canvas.height;
  const halfWidth = width / 2;
  const paddleWidth = 30;
  const paddleHeight = 120;
  const paddleInset = 30;
  const ballRadius = 15;
  const bonusSize = 30;
  const targetScore = 10;
  const paddleSpeed = 360;
  const keys = new Set();
  const score = { player: 0, cpu: 0 };
  const bonusLabels = ["×2", "+1", "SPD", "BIG", "SM"];
  const bonusColors = ["#d6f25c", "#ff735e", "#69d8ff", "#9d8aff", "#ffb454"];
  const player = createPaddle(paddleInset);
  const cpu = createPaddle(width - paddleInset - paddleWidth);

  let running = false;
  let finished = false;
  let previousTime = 0;
  let balls = [];
  let bonuses = [];
  let bonusPointsPerGoal = 0;
  let bonusSpawnTimer = randomBetween(5, 9);
  let serveCountdown = 0;
  let nextServeDirection = 1;

  function createPaddle(x) {
    return {
      x,
      y: (height - paddleHeight) / 2,
      width: paddleWidth,
      height: paddleHeight,
      speedMultiplier: 1
    };
  }

  function randomBetween(min, max) {
    return min + Math.random() * (max - min);
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  function updateScore() {
    playerScoreElement.textContent = String(score.player);
    cpuScoreElement.textContent = String(score.cpu);
  }

  function updateBonusCount() {
    bonusCountElement.textContent = String(bonuses.length);
  }

  function updateStartButton() {
    startButton.textContent = running
      ? "Pause"
      : finished
        ? "Play again"
        : score.player || score.cpu
          ? "Resume"
          : "Start game";
  }

  function createBall(direction, angleOffset) {
    const angle = randomBetween(-0.45, 0.45) + (angleOffset || 0);
    const speed = 390;
    return {
      x: width / 2,
      y: height / 2,
      vx: Math.cos(angle) * speed * direction,
      vy: Math.sin(angle) * speed
    };
  }

  function serve(direction) {
    balls = [createBall(direction)];
    serveCountdown = 0;
  }

  function resetPaddle(paddle, x) {
    paddle.x = x;
    paddle.y = (height - paddleHeight) / 2;
    paddle.width = paddleWidth;
    paddle.height = paddleHeight;
    paddle.speedMultiplier = 1;
  }

  function reset() {
    score.player = 0;
    score.cpu = 0;
    resetPaddle(player, paddleInset);
    resetPaddle(cpu, width - paddleInset - paddleWidth);
    balls = [];
    bonuses = [];
    bonusPointsPerGoal = 0;
    updateBonusCount();
    bonusSpawnTimer = randomBetween(5, 9);
    serveCountdown = 0;
    nextServeDirection = 1;
    running = false;
    finished = false;
    keys.clear();
    statusElement.textContent = "Press Start game to serve.";
    updateScore();
    updateStartButton();
    draw();
  }

  function awardPoint(scorer, serveDirection) {
    const points = 1 + bonusPointsPerGoal;
    score[scorer] += points;
    nextServeDirection = serveDirection;
    updateScore();

    if (score[scorer] >= targetScore) {
      running = false;
      finished = true;
      statusElement.textContent = scorer === "player"
        ? "You win! Play again for another round."
        : "CPU wins this round. Try again!";
    } else {
      statusElement.textContent = scorer === "player"
        ? "Point for you!" + (points > 1 ? " Bonus pickup added a point." : "")
        : "Point for CPU." + (points > 1 ? " Bonus pickup added a point." : "");
    }
    updateStartButton();
  }

  function paddleTouchesBall(paddle, ball) {
    const nearestX = clamp(ball.x, paddle.x, paddle.x + paddle.width);
    const nearestY = clamp(ball.y, paddle.y, paddle.y + paddle.height);
    const dx = ball.x - nearestX;
    const dy = ball.y - nearestY;
    return dx * dx + dy * dy <= ballRadius * ballRadius;
  }

  function movePaddleBy(paddle, dx, dy) {
    const isPlayer = paddle === player;
    const minX = isPlayer ? 0 : halfWidth;
    const maxX = isPlayer ? halfWidth - paddle.width : width - paddle.width;
    const oldX = paddle.x;
    paddle.x = clamp(paddle.x + dx, minX, maxX);
    if (balls.some(function (ball) { return paddleTouchesBall(paddle, ball); })) {
      paddle.x = oldX;
    }

    const oldY = paddle.y;
    paddle.y = clamp(paddle.y + dy, 0, height - paddle.height);
    if (balls.some(function (ball) { return paddleTouchesBall(paddle, ball); })) {
      paddle.y = oldY;
    }
  }

  function movePlayer(delta) {
    const dx = Number(keys.has("d") || keys.has("arrowright")) -
      Number(keys.has("a") || keys.has("arrowleft"));
    const dy = Number(keys.has("s") || keys.has("arrowdown")) -
      Number(keys.has("w") || keys.has("arrowup"));
    const magnitude = Math.hypot(dx, dy) || 1;
    const speed = paddleSpeed * player.speedMultiplier * delta / magnitude;
    movePaddleBy(player, dx * speed, dy * speed);
  }

  function moveCpu(delta) {
    const incoming = balls
      .filter(function (ball) { return ball.vx > 0 && ball.x > halfWidth; })
      .sort(function (a, b) { return a.x - b.x; })[0];
    const targetX = incoming
      ? clamp(incoming.x + 55, halfWidth, width - paddleInset - cpu.width)
      : width - paddleInset - cpu.width;
    const targetY = incoming ? incoming.y - cpu.height / 2 : (height - cpu.height) / 2;
    const dx = targetX - cpu.x;
    const dy = targetY - cpu.y;
    const distance = Math.hypot(dx, dy);
    if (distance === 0) return;
    const step = Math.min(distance, 330 * cpu.speedMultiplier * delta);
    movePaddleBy(cpu, dx / distance * step, dy / distance * step);
  }

  function bounceFromPaddle(ball, paddle, direction) {
    const relativeHit = (ball.y - (paddle.y + paddle.height / 2)) / (paddle.height / 2);
    const angle = clamp(relativeHit, -1, 1) * (Math.PI / 3);
    const speed = Math.min(Math.hypot(ball.vx, ball.vy) * 1.04, 680);
    ball.vx = Math.cos(angle) * speed * direction;
    ball.vy = Math.sin(angle) * speed;
  }

  function bounceHorizontally(ball, paddle, fromLeft) {
    const left = paddle.x;
    const right = paddle.x + paddle.width;
    const frontHit = (paddle === player && !fromLeft) || (paddle === cpu && fromLeft);
    ball.x = fromLeft ? left - ballRadius - 0.5 : right + ballRadius + 0.5;
    if (frontHit) {
      bounceFromPaddle(ball, paddle, paddle === player ? 1 : -1);
    } else {
      ball.vx = fromLeft ? -Math.abs(ball.vx) : Math.abs(ball.vx);
    }
  }

  function resolvePaddleCollision(ball, paddle, previousX, previousY) {
    if (!paddleTouchesBall(paddle, ball)) return false;

    const top = paddle.y;
    const bottom = paddle.y + paddle.height;
    const left = paddle.x;
    const right = paddle.x + paddle.width;
    const horizontalOverlap = ball.x + ballRadius >= left && ball.x - ballRadius <= right;
    const verticalOverlap = ball.y + ballRadius >= top && ball.y - ballRadius <= bottom;

    if (horizontalOverlap && previousY <= top + ballRadius && ball.vy > 0) {
      ball.y = top - ballRadius - 0.5;
      ball.vy = -Math.abs(ball.vy);
      return true;
    }
    if (horizontalOverlap && previousY >= bottom - ballRadius && ball.vy < 0) {
      ball.y = bottom + ballRadius + 0.5;
      ball.vy = Math.abs(ball.vy);
      return true;
    }
    if (verticalOverlap && previousX < left && ball.vx > 0) {
      bounceHorizontally(ball, paddle, true);
      return true;
    }
    if (verticalOverlap && previousX > right && ball.vx < 0) {
      bounceHorizontally(ball, paddle, false);
      return true;
    }

    const overlapX = (paddle.width / 2 + ballRadius) -
      Math.abs(ball.x - (left + paddle.width / 2));
    const overlapY = (paddle.height / 2 + ballRadius) -
      Math.abs(ball.y - (top + paddle.height / 2));
    if (overlapY < overlapX) {
      const fromAbove = previousY < top + paddle.height / 2;
      ball.y = fromAbove ? top - ballRadius - 0.5 : bottom + ballRadius + 0.5;
      ball.vy = fromAbove ? -Math.abs(ball.vy) : Math.abs(ball.vy);
    } else {
      const fromLeft = previousX < left + paddle.width / 2;
      bounceHorizontally(ball, paddle, fromLeft);
    }
    return true;
  }

  function bonusName(type) {
    return ["multi-ball", "bonus-point", "speed-up", "bigger-paddle", "smaller-paddle"][type];
  }

  function spawnBonus() {
    let type = Math.floor(Math.random() * bonusLabels.length);
    if (balls.length > 1 && type === 0) {
      type = 1 + Math.floor(Math.random() * (bonusLabels.length - 1));
    }
    const position = findBonusPosition();
    bonuses.push({ type, x: position.x, y: position.y });
    updateBonusCount();
    bonusSpawnTimer = randomBetween(5, 9);
    statusElement.textContent = "A " + bonusName(type) + " pickup appeared!";
  }

  function findBonusPosition() {
    for (let attempt = 0; attempt < 10; attempt++) {
      const position = {
        x: randomBetween(90, width - 90),
        y: randomBetween(30, height - bonusSize - 30)
      };
      if (bonusPositionIsClear(position)) return position;
    }

    for (let row = 0; row < 4; row++) {
      for (let column = 0; column < 6; column++) {
        const position = {
          x: 90 + column * ((width - 180) / 5),
          y: 30 + row * ((height - bonusSize - 60) / 3)
        };
        if (bonusPositionIsClear(position)) return position;
      }
    }

    return {
      x: randomBetween(90, width - 90),
      y: randomBetween(30, height - bonusSize - 30)
    };
  }

  function bonusPositionIsClear(position) {
    const minDistance = bonusSize * 1.5;
    return bonuses.every(function (bonus) {
      return Math.hypot(
        position.x - bonus.x,
        position.y - bonus.y
      ) >= minDistance;
    });
  }

  function overlapsBonus(paddle, bonus) {
    return paddle.x < bonus.x + bonusSize &&
      paddle.x + paddle.width > bonus.x &&
      paddle.y < bonus.y + bonusSize &&
      paddle.y + paddle.height > bonus.y;
  }

  function collectBonus(paddle, owner, bonus) {
    const type = bonus.type;
    const opponent = owner === "player" ? cpu : player;
    bonuses.splice(bonuses.indexOf(bonus), 1);
    updateBonusCount();

    if (type === 0 && balls.length > 0 && balls.length < 2) {
      const source = balls[0];
      const speed = Math.hypot(source.vx, source.vy);
      const angle = Math.atan2(source.vy, source.vx) + (owner === "player" ? -0.45 : 0.45);
      balls.push({
        x: source.x,
        y: source.y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed
      });
    } else if (type === 1) {
      bonusPointsPerGoal += 1;
    } else if (type === 2) {
      paddle.speedMultiplier = Math.min(2.5, paddle.speedMultiplier + 0.5);
    } else if (type === 3) {
      paddle.height = Math.min(paddleHeight * 2, paddle.height + 30);
      paddle.y = clamp(paddle.y, 0, height - paddle.height);
    } else if (type === 4) {
      opponent.height = Math.max(paddleHeight / 2, opponent.height - 30);
      opponent.y = clamp(opponent.y, 0, height - opponent.height);
    }

    const recipient = owner === "player" ? "You collected " : "CPU collected ";
    statusElement.textContent = recipient + bonusName(type).replace("-", " ") + ".";
  }

  function update(delta) {
    movePlayer(delta);
    moveCpu(delta);

    for (let i = bonuses.length - 1; i >= 0; i--) {
      const bonus = bonuses[i];
      if (overlapsBonus(player, bonus)) collectBonus(player, "player", bonus);
      else if (overlapsBonus(cpu, bonus)) collectBonus(cpu, "cpu", bonus);
    }

    bonusSpawnTimer -= delta;
    if (bonusSpawnTimer <= 0) spawnBonus();

    if (balls.length === 0) {
      serveCountdown -= delta;
      if (serveCountdown <= 0) {
        serve(nextServeDirection);
        statusElement.textContent = "Serve! Get ready.";
      }
      return;
    }

    const remainingBalls = [];
    balls.forEach(function (ball) {
      if (!running) return;
      const previousX = ball.x;
      const previousY = ball.y;
      ball.x += ball.vx * delta;
      ball.y += ball.vy * delta;

      if ((ball.y - ballRadius <= 0 && ball.vy < 0) ||
          (ball.y + ballRadius >= height && ball.vy > 0)) {
        ball.vy *= -1;
      }

      if (!resolvePaddleCollision(ball, player, previousX, previousY)) {
        resolvePaddleCollision(ball, cpu, previousX, previousY);
      }

      if (ball.x + ballRadius < 0) {
        awardPoint("cpu", -1);
      } else if (ball.x - ballRadius > width) {
        awardPoint("player", 1);
      } else {
        remainingBalls.push(ball);
      }
    });

    balls = remainingBalls;
    if (balls.length === 0 && running) {
      resetPaddle(player, paddleInset);
      resetPaddle(cpu, width - paddleInset - paddleWidth);
      bonusPointsPerGoal = 0;
      serveCountdown = 1;
      statusElement.textContent = "Point scored. Next serve in a moment.";
    }
  }

  function drawBonus() {
    bonuses.forEach(function (bonus) {
      const centerX = bonus.x + bonusSize / 2;
      const centerY = bonus.y + bonusSize / 2;
      context.fillStyle = bonusColors[bonus.type];
      context.beginPath();
      context.arc(centerX, centerY, bonusSize / 2, 0, Math.PI * 2);
      context.fill();
      context.fillStyle = "#10120f";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.font = "500 12px 'IBM Plex Mono', monospace";
      context.fillText(bonusLabels[bonus.type], centerX, centerY);
    });
  }

  function draw() {
    context.clearRect(0, 0, width, height);
    context.fillStyle = "#10120f";
    context.fillRect(0, 0, width, height);

    context.strokeStyle = "#3b4133";
    context.setLineDash([12, 14]);
    context.beginPath();
    context.moveTo(halfWidth, 0);
    context.lineTo(halfWidth, height);
    context.stroke();
    context.setLineDash([]);

    context.fillStyle = "#d6f25c";
    context.fillRect(player.x, player.y, player.width, player.height);
    context.fillRect(cpu.x, cpu.y, cpu.width, cpu.height);

    context.fillStyle = bonusPointsPerGoal > 0 ? "#ff735e" : "#f3efe6";
    balls.forEach(function (ball) {
      context.beginPath();
      context.arc(ball.x, ball.y, ballRadius, 0, Math.PI * 2);
      context.fill();
    });
    drawBonus();

    if (!running || balls.length === 0) {
      context.fillStyle = "rgba(16, 18, 15, 0.72)";
      context.fillRect(0, 0, width, height);
      context.fillStyle = "#f3efe6";
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.font = "500 24px 'IBM Plex Mono', monospace";
      const message = finished ? "ROUND OVER" : running ? "NEXT SERVE" : "READY";
      context.fillText(message, halfWidth, height / 2);
    }
  }

  function frame(time) {
    const delta = previousTime ? Math.min((time - previousTime) / 1000, 0.04) : 0;
    previousTime = time;
    if (running) update(delta);
    draw();
    window.requestAnimationFrame(frame);
  }

  function toggleGame() {
    if (finished) reset();
    running = !running;
    if (running) {
      if (balls.length === 0 && serveCountdown <= 0) {
        serve(Math.random() < 0.5 ? -1 : 1);
      }
      statusElement.textContent = "Game on! Move around your half and collect pickups.";
    } else if (!finished) {
      statusElement.textContent = "Paused. Press Resume when you're ready.";
    }
    updateStartButton();
    canvas.focus();
  }

  window.addEventListener("keydown", function (event) {
    const key = event.key.toLowerCase();
    const movementKeys = ["w", "a", "s", "d", "arrowup", "arrowdown", "arrowleft", "arrowright"];
    if (movementKeys.includes(key) && document.activeElement === canvas) {
      keys.add(key);
      event.preventDefault();
    }
    if ((event.key === " " || event.key === "Enter") &&
        document.activeElement === canvas && !event.repeat) {
      event.preventDefault();
      toggleGame();
    }
  });

  window.addEventListener("keyup", function (event) {
    keys.delete(event.key.toLowerCase());
  });

  window.addEventListener("blur", function () {
    keys.clear();
  });

  document.querySelectorAll(".touch-controls [data-key]").forEach(function (button) {
    const key = button.dataset.key;
    button.addEventListener("pointerdown", function (event) {
      event.preventDefault();
      keys.add(key);
      button.setPointerCapture(event.pointerId);
    });
    ["pointerup", "pointercancel", "lostpointercapture"].forEach(function (eventName) {
      button.addEventListener(eventName, function () {
        keys.delete(key);
      });
    });
  });

  startButton.addEventListener("click", toggleGame);
  resetButton.addEventListener("click", reset);
  canvas.addEventListener("click", function () {
    canvas.focus();
  });

  updateScore();
  updateBonusCount();
  updateStartButton();
  draw();
  window.requestAnimationFrame(frame);
})();
