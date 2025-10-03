// Stopwatch logic with high-resolution timing
(function(){
  const timeEl = document.getElementById('time');
  const startBtn = document.getElementById('startBtn');
  const pauseBtn = document.getElementById('pauseBtn');
  const resetBtn = document.getElementById('resetBtn');
  const lapBtn = document.getElementById('lapBtn');
  const clearLapsBtn = document.getElementById('clearLapsBtn');
  const lapsList = document.getElementById('lapsList');

  let startEpochMs = 0; // performance.now() when started/resumed
  let accumulatedMs = 0; // time from previous runs
  let rafId = 0;
  let running = false;
  let laps = [];

  function formatTime(ms){
    const totalMilliseconds = Math.floor(ms);
    const minutes = Math.floor(totalMilliseconds / 60000);
    const seconds = Math.floor((totalMilliseconds % 60000) / 1000);
    const centiseconds = Math.floor((totalMilliseconds % 1000) / 10);
    const mm = String(minutes).padStart(2,'0');
    const ss = String(seconds).padStart(2,'0');
    const cc = String(centiseconds).padStart(2,'0');
    return `${mm}:${ss}.${cc}`;
  }

  function update(){
    if(!running){ return; }
    const elapsed = accumulatedMs + (performance.now() - startEpochMs);
    timeEl.textContent = formatTime(elapsed);
    timeEl.setAttribute('aria-label', `elapsed time ${timeEl.textContent}`);
    rafId = requestAnimationFrame(update);
  }

  function setControls(){
    startBtn.disabled = running;
    pauseBtn.disabled = !running;
    lapBtn.disabled = !running;
    resetBtn.disabled = running && accumulatedMs === 0 && laps.length === 0;
    clearLapsBtn.disabled = laps.length === 0;
  }

  function start(){
    if(running){ return; }
    startEpochMs = performance.now();
    running = true;
    setControls();
    rafId = requestAnimationFrame(update);
  }

  function pause(){
    if(!running){ return; }
    running = false;
    accumulatedMs += performance.now() - startEpochMs;
    cancelAnimationFrame(rafId);
    setControls();
  }

  function reset(){
    running = false;
    cancelAnimationFrame(rafId);
    startEpochMs = 0;
    accumulatedMs = 0;
    timeEl.textContent = '00:00.00';
    laps = [];
    renderLaps();
    setControls();
  }

  function lap(){
    const currentMs = running ? accumulatedMs + (performance.now() - startEpochMs) : accumulatedMs;
    const lastLapTotal = laps.length ? laps[laps.length - 1].totalMs : 0;
    const lapMs = currentMs - lastLapTotal;
    laps.push({ index: laps.length + 1, lapMs, totalMs: currentMs });
    renderLaps();
    setControls();
  }

  function renderLaps(){
    lapsList.innerHTML = '';
    for(const l of laps.slice().reverse()){
      const li = document.createElement('li');
      li.className = 'lap-item';
      li.innerHTML = `<span>Lap ${l.index}</span><span class="lap-meta">+${formatTime(l.lapMs)} | ${formatTime(l.totalMs)}</span>`;
      lapsList.appendChild(li);
    }
    clearLapsBtn.disabled = laps.length === 0;
  }

  // Bind events
  startBtn.addEventListener('click', start);
  pauseBtn.addEventListener('click', pause);
  resetBtn.addEventListener('click', reset);
  lapBtn.addEventListener('click', lap);
  clearLapsBtn.addEventListener('click', () => { laps = []; renderLaps(); setControls(); });

  // Keyboard shortcuts: Space start/pause, R reset, L lap
  document.addEventListener('keydown', (e)=>{
    if(e.repeat) return;
    const key = e.key.toLowerCase();
    if(key === ' '){
      e.preventDefault();
      running ? pause() : start();
    } else if(key === 'r'){
      reset();
    } else if(key === 'l' && !lapBtn.disabled){
      lap();
    }
  });

  // Initialize controls
  setControls();
})();


