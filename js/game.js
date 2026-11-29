export function initGame(showToast) {
  const area = document.querySelector('#game-area');
  const scoreLabel = document.querySelector('#game-score');
  const timeLabel = document.querySelector('#game-time');
  const result = document.querySelector('#game-result');
  const startButton = document.querySelector('#game-start');
  let score = 0;
  let timeLeft = 15;
  let spawnTimer;
  let countdown;
  let running = false;

  function finishGame() {
    running = false;
    clearInterval(spawnTimer);
    clearInterval(countdown);
    area.innerHTML = '<div class="game-intro"><span>✿</span><p>Round complete!</p></div>';
    result.textContent = score >= 10 ? `Amazing! ${score} happiness points. Birthday star status: confirmed ♡` : `${score} happiness points collected. You still win because it's your birthday ♡`;
    startButton.textContent = 'Play again';
    showToast('Achievement unlocked: Birthday Star!');
  }

  function spawnHeart() {
    if (!running) return;
    const heart = document.createElement('button');
    heart.type = 'button';
    heart.className = 'heart-target';
    heart.textContent = ['♡', '♥', '✿', '✧'][Math.floor(Math.random() * 4)];
    heart.style.left = `${4 + Math.random() * 86}%`;
    heart.style.top = `${5 + Math.random() * 75}%`;
    heart.setAttribute('aria-label', 'Collect heart');
    heart.addEventListener('click', () => {
      if (!running) return;
      score += 1;
      scoreLabel.textContent = score;
      heart.remove();
    }, { once: true });
    area.append(heart);
    setTimeout(() => heart.remove(), 1150);
  }

  startButton.addEventListener('click', () => {
    clearInterval(spawnTimer); clearInterval(countdown);
    score = 0; timeLeft = 30; running = true;
    scoreLabel.textContent = score; timeLabel.textContent = timeLeft; result.textContent = '';
    area.innerHTML = '';
    startButton.textContent = 'Playing...';
    startButton.disabled = true;
    spawnTimer = setInterval(spawnHeart, 470);
    countdown = setInterval(() => {
      timeLeft -= 1;
      timeLabel.textContent = timeLeft;
      if (timeLeft <= 0) {
        finishGame();
        startButton.disabled = false;
      }
    }, 1000);
  });
}
