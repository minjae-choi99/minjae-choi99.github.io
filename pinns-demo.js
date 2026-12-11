(() => {
  const slider = document.querySelector('#epoch-slider');
  const progress = document.querySelector('#loss-progress');
  const context = document.querySelector('#loss-context');
  const cursor = document.querySelector('#loss-cursor');
  const dot = document.querySelector('#loss-dot');
  const epochOutput = document.querySelector('#epoch-value');
  const phaseTitle = document.querySelector('#phase-title');
  const phaseDescription = document.querySelector('#phase-description');
  const playButton = document.querySelector('#play-button');
  const replayButton = document.querySelector('#replay-button');
  if (!slider) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const maxEpoch = 3000;
  const x0 = 66, x1 = 676, y0 = 30, y1 = 249;
  const samples = 301;
  // Deterministic concept data: no experimental training history is implied.
  const values = Array.from({ length: samples }, (_, i) => {
    const t = i / (samples - 1);
    const trend = 1.8 * Math.exp(-7.2 * t) + 0.0018;
    const ripple = 1 + 0.22 * Math.sin(i * 0.29) * Math.exp(-1.8 * t) + 0.10 * Math.sin(i * 0.91) * Math.exp(-2.5 * t);
    const bump = 0.18 * Math.exp(-Math.pow((t - 0.38) / 0.045, 2));
    return Math.max(0.001, trend * ripple + bump);
  });
  const x = i => x0 + (x1 - x0) * i / (samples - 1);
  const y = value => {
    const log = Math.log10(value);
    return Math.max(y0, Math.min(y1, y0 + (0 - log) / 3 * (y1 - y0)));
  };
  const point = i => `${x(i).toFixed(2)},${y(values[i]).toFixed(2)}`;
  const fullPath = `M${values.map(point).join(' L')}`;
  context.setAttribute('d', fullPath);

  let epoch = 0;
  let playbackEpoch = 0;
  let playing = false;
  let frame = 0;
  let lastTime = 0;
  const labels = {
    en: {
      play: 'Play', pause: 'Pause',
      phases: [
        ['Initialization', 'The starting objective is high; PDE and boundary residuals have not yet been reduced.'],
        ['Learning', 'The illustrative objective decreases overall, with local fluctuations during optimization.'],
        ['Refinement', 'The curve trends toward a lower objective here. Real PINN training is not guaranteed to converge.']
      ]
    },
    ko: {
      play: '재생', pause: '일시정지',
      phases: [
        ['초기화', '아직 편미분방정식과 경계조건의 잔차가 커서 초기 손실값이 높습니다.'],
        ['학습', '최적화 과정에서 손실값이 오르내리지만 전반적으로는 감소합니다.'],
        ['미세 조정', '이 예시에서는 손실값이 더 낮아집니다. 실제 PINN 학습에서 항상 수렴이 보장되지는 않습니다.']
      ]
    }
  };
  function updateLabels() {
    const copy = labels[document.documentElement.lang];
    const phase = epoch < 700 ? 0 : epoch < 2100 ? 1 : 2;
    [phaseTitle.textContent, phaseDescription.textContent] = copy.phases[phase];
    playButton.textContent = playing ? copy.pause : copy.play;
  }
  document.addEventListener('portfolio-language-change', updateLabels);
  function render(nextEpoch) {
    epoch = Math.min(maxEpoch, Math.max(0, Math.round(nextEpoch / 10) * 10));
    const index = epoch / 10;
    progress.setAttribute('d', `M${values.slice(0, index + 1).map((_, i) => point(i)).join(' L')}`);
    cursor.setAttribute('x1', x(index));
    cursor.setAttribute('x2', x(index));
    dot.setAttribute('cx', x(index));
    dot.setAttribute('cy', y(values[index]));
    slider.value = String(epoch);
    epochOutput.value = String(epoch);
    updateLabels();
    if (epoch === maxEpoch && playing) stop();
  }
  function stop() {
    playing = false;
    cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    updateLabels();
  }
  function tick(time) {
    if (!playing) return;
    if (!lastTime) lastTime = time;
    const elapsed = Math.min(100, time - lastTime);
    lastTime = time;
    playbackEpoch = Math.min(maxEpoch, playbackEpoch + elapsed * 0.55);
    render(playbackEpoch);
    if (playing) frame = requestAnimationFrame(tick);
  }
  function play() {
    if (playing) return;
    if (reducedMotion.matches) return;
    if (epoch >= maxEpoch) render(0);
    playbackEpoch = epoch;
    playing = true;
    updateLabels();
    lastTime = 0;
    frame = requestAnimationFrame(tick);
  }
  slider.addEventListener('input', () => { stop(); render(Number(slider.value)); playbackEpoch = epoch; });
  playButton.addEventListener('click', () => playing ? stop() : play());
  replayButton.addEventListener('click', () => { stop(); render(0); playbackEpoch = 0; play(); });
  reducedMotion.addEventListener('change', () => { if (reducedMotion.matches) stop(); playButton.disabled = reducedMotion.matches; });
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
  playButton.disabled = reducedMotion.matches;
  render(0);
})();
