(() => {
  const canvas = document.getElementById('game');
  const ctx = canvas.getContext('2d');
  const scoreEl = document.getElementById('score');
  const startBtn = document.getElementById('startBtn');
  const restartBtn = document.getElementById('restartBtn');

  const W = canvas.width;
  const H = canvas.height;

  const groundY = H - 100;

  const player = {
    w: 44,
    h: 48,
    lane: 1, // 0,1,2
    x: 0,
    y: groundY,
    vy: 0,
    speed: 1,
    jumping: false,
    jumpStrength: -12
  };

  const lanes = [W * 0.22, W * 0.5, W * 0.78];

  let obstacles = [];
  let coins = [];
  let running = false;
  let frame = 0;
  let score = 0;
  let spawnInterval = 90; // frames
  let obstacleSpeed = 3.2;
  let animationId = null;
  
  const characters = [
    { name: 'Skater', body:'#2ec4b6', cap:'#073b4c', accent:'#ffd166' },
    { name: 'Runner', body:'#00d4ff', cap:'#002332', accent:'#ff6b6b' },
    { name: 'Biker', body:'#8ecae6', cap:'#023047', accent:'#ffd166' }
  ];

  function reset() {
    obstacles = [];
    coins = [];
    running = false;
    frame = 0;
    score = 0;
    spawnInterval = 90;
    obstacleSpeed = 3.2;
    player.lane = 1;
    player.x = lanes[player.lane] - player.w/2;
    player.y = groundY;
    player.vy = 0;
    player.char = 0; // default character index
    scoreEl.textContent = 'Scor: 0';
    restartBtn.style.display = 'none';
    startBtn.style.display = 'inline-block';
  }

  function start() {
    if (running) return;
    running = true;
    startBtn.style.display = 'none';
    restartBtn.style.display = 'none';
    loop();
  }

  function gameOver() {
    running = false;
    cancelAnimationFrame(animationId);
    restartBtn.style.display = 'inline-block';
  }

  function spawnObstacleOrCoin(){
    const lane = Math.floor(Math.random()*3);
    const isCoin = Math.random() < 0.25;
    if(isCoin){
      coins.push({lane, x: lanes[lane] - 10, y: -30, r: 8, speed: obstacleSpeed});
    } else {
      obstacles.push({lane, x: lanes[lane] - 22, y: -50, w: 44, h: 32, speed: obstacleSpeed});
    }
  }

  function update() {
    frame++;

    // jump physics
    player.vy += 0.8; // gravity
    player.y += player.vy;
    if(player.y >= groundY){ player.y = groundY; player.vy = 0; player.jumping = false; }

    // player x follows lane
    player.x += (lanes[player.lane] - player.w/2 - player.x) * 0.35;

    // spawn obstacles/coins
    if(frame % Math.max(20, Math.floor(spawnInterval)) === 0) spawnObstacleOrCoin();

    // increase difficulty slowly
    if(frame % 600 === 0){
      spawnInterval = Math.max(40, spawnInterval - 6);
      obstacleSpeed += 0.4;
    }

    // move obstacles
    for(let i = obstacles.length -1; i >= 0; i--){
      const b = obstacles[i];
      b.y += b.speed;
      // passed bottom -> remove and reward (survived)
      if(b.y > H){ obstacles.splice(i,1); score += 1; scoreEl.textContent = 'Scor: ' + score; }
      // collision: same lane and overlapping vertically while player near ground
      if(b.lane === player.lane){
        if(b.y + b.h > player.y + 8 && b.y < player.y + player.h - 8 && player.y >= groundY - 2){
          gameOver();
        }
      }
    }

    // move coins
    for(let i = coins.length -1; i >= 0; i--){
      const c = coins[i];
      c.y += c.speed;
      if(c.y > H){ coins.splice(i,1); }
      // collect
      if(c.lane === player.lane){
        const dx = (c.x + c.r) - (player.x + player.w/2);
        const dy = (c.y + c.r) - (player.y + player.h/2);
        if(Math.hypot(dx,dy) < 30){ coins.splice(i,1); score += 5; scoreEl.textContent = 'Scor: ' + score; }
      }
    }
  }

  function rectsOverlap(a,b){
    return a.x < b.x + b.w && a.x + a.w > b.x && a.y < b.y + b.h && a.y + a.h > b.y;
  }

  function draw() {
    ctx.clearRect(0,0,W,H);

    // draw ground lanes (subtle)
    ctx.fillStyle = 'rgba(255,255,255,0.03)';
    ctx.fillRect(0, groundY + player.h + 4, W, 4);

    // draw coins
    for(const c of coins){
      ctx.fillStyle = '#ffd166';
      ctx.beginPath(); ctx.arc(c.x + c.r, c.y + c.r, c.r, 0, Math.PI*2); ctx.fill();
    }

    // draw obstacles
    ctx.fillStyle = '#ff6b6b';
    for(const b of obstacles){ roundRect(ctx, b.x, b.y, b.w, b.h, 6); }

    // draw player as stylized character
    const char = characters[player.char || 0];
    drawCharacter(ctx, player.x, player.y - (player.h - 48), player.w, player.h, char);

    // small HUD
    ctx.fillStyle = 'rgba(255,255,255,0.06)';
    ctx.font = '12px Segoe UI, Roboto, Arial';
  }

  function drawCharacter(ctx, x, y, w, h, c){
    // x,y = top-left of player body baseline
    // draw body
    ctx.save();
    ctx.translate(x, y);
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(6, h - 6, w - 12, 6);

    // legs
    ctx.fillStyle = c.cap;
    ctx.fillRect(w*0.18, h*0.55, w*0.22, h*0.45);
    ctx.fillRect(w*0.6, h*0.55, w*0.22, h*0.45);

    // body
    ctx.fillStyle = c.body;
    roundRect(ctx, w*0.12, h*0.08, w*0.76, h*0.5, 8);

    // head
    ctx.beginPath(); ctx.fillStyle = '#ffe6cc'; ctx.arc(w*0.5, h*0.02 + 14, 12, 0, Math.PI*2); ctx.fill();

    // cap
    ctx.fillStyle = c.cap;
    ctx.fillRect(w*0.28, 6, w*0.44, 6);
    ctx.restore();
  }

  function loop(){
    if (!running) return;
    update();
    draw();
    animationId = requestAnimationFrame(loop);
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    ctx.fill();
  }

  // Input
  window.addEventListener('keydown', (e) => {
    if(e.key === 'ArrowLeft' || e.key === 'Left'){
      player.lane = Math.max(0, player.lane - 1);
    }
    if(e.key === 'ArrowRight' || e.key === 'Right'){
      player.lane = Math.min(2, player.lane + 1);
    }
    if(e.key === 'ArrowUp' || e.key === ' ' || e.code === 'Space'){
      if(!player.jumping){ player.vy = player.jumpStrength; player.jumping = true; }
    }
  });

  // Buttons
  startBtn.addEventListener('click', () => start());
  restartBtn.addEventListener('click', () => { reset(); start(); });

  // Make canvas focusable
  canvas.tabIndex = 0;

  // simple touch support: tap left/right to change lane, tap top area to jump
  canvas.addEventListener('touchstart', (ev) => {
    const t = ev.touches[0];
    const rect = canvas.getBoundingClientRect();
    const x = t.clientX - rect.left;
    const y = t.clientY - rect.top;
    if(y < H*0.5){ if(!player.jumping){ player.vy = player.jumpStrength; player.jumping = true; } }
    else {
      if(x < W/2) player.lane = Math.max(0, player.lane - 1);
      else player.lane = Math.min(2, player.lane + 1);
    }
  });

  // init
  reset();

  // initialize character thumbnails (draw previews) and selection handlers
  function initCharSelection(){
    const thumbs = document.querySelectorAll('.char-thumb');
    thumbs.forEach(btn => {
      const idx = Number(btn.dataset.idx);
      const canvas = btn.querySelector('canvas');
      const ctx2 = canvas.getContext('2d');
      // clear
      ctx2.clearRect(0,0,canvas.width,canvas.height);
      // draw preview character centered
      const scale = 0.9;
      const pw = canvas.width * scale;
      const ph = canvas.height * scale;
      const ox = (canvas.width - pw)/2;
      const oy = (canvas.height - ph)/2 + 6;
      drawCharacter(ctx2, ox, oy, pw, ph, characters[idx]);
      // click handler
      btn.addEventListener('click', ()=>{
        document.querySelectorAll('.char-thumb').forEach(b=>b.classList.remove('selected'));
        btn.classList.add('selected');
        player.char = idx;
      });
    });
    // select first by default
    const first = document.querySelector('.char-thumb'); if(first) first.classList.add('selected');
  }

  initCharSelection();

  // expose for debugging
  window.__dodge = { start, reset };

})();
