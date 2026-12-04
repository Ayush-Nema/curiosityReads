// Ambient background: faint prime numbers (and a few RSA "celebrity" numbers) drifting upward.
(() => {
  const canvas = document.getElementById('bg');
  const g = canvas.getContext('2d');
  const NUMBERS = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73,
    79, 83, 89, 97, 101, 103, 107, 109, 113, 127, 131, 3233, 2753, 65537, 1009, 7919, 104729];
  const COUNT = 70;
  let W, H, dpr, items = [];

  function spawn(atBottom) {
    return {
      x: Math.random() * W,
      y: atBottom ? H + 30 * dpr : Math.random() * H,
      speed: (0.08 + Math.random() * 0.25) * dpr,
      size: (11 + Math.random() * 18) * dpr,
      alpha: 0.03 + Math.random() * 0.09,
      text: String(NUMBERS[Math.floor(Math.random() * NUMBERS.length)]),
    };
  }

  function resize() {
    dpr = window.devicePixelRatio || 1;
    W = canvas.width = innerWidth * dpr;
    H = canvas.height = innerHeight * dpr;
    items = Array.from({ length: COUNT }, () => spawn(false));
  }

  function frame() {
    g.clearRect(0, 0, W, H);
    for (const it of items) {
      it.y -= it.speed;
      if (it.y < -30 * dpr) Object.assign(it, spawn(true));
      g.font = `${it.size}px "JetBrains Mono", monospace`;
      g.fillStyle = `rgba(150, 170, 255, ${it.alpha})`;
      g.fillText(it.text, it.x, it.y);
    }
    requestAnimationFrame(frame);
  }

  addEventListener('resize', resize);
  resize();
  frame();
})();
