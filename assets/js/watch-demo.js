/* Illustrative pace sequence. Thresholds match the watch app's SpeedZone enum. */
(() => {
  const zoneFace = document.querySelector('[data-zone-face]');
  if (zoneFace) {
    const preview = document.getElementById('zone-preview');
    const buttons = document.querySelectorAll('[data-pace-zone]');
    const selectZone = (button) => {
      const name = button.firstElementChild.textContent;
      const pace = button.dataset.pace;
      zoneFace.dataset.zone = button.dataset.paceZone;
      zoneFace.querySelector('.watch-demo__level').textContent = name;
      zoneFace.querySelector('.watch-demo__speed').textContent = pace;
      zoneFace.querySelector('.watch-demo__target').textContent = `Target ${pace} mpm`;
      preview.setAttribute('aria-label', `${name}: ${pace} meters per minute, target ${pace} mpm.`);
      buttons.forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
      zoneFace.hidden = false;
    };
    buttons.forEach((button) => button.addEventListener('click', () => selectZone(button)));
    selectZone(document.querySelector('[data-pace-zone="modified"]'));
  }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const speeds = [349, 354, 362, 370, 378, 388, 400, 409, 418, 426, 438, 450,
    450, 442, 431, 422, 414, 403, 393, 382, 374, 366, 357, 349];

  document.querySelectorAll('[data-watch-demo]').forEach((watch) => {
    const container = watch.closest('[data-watch-container]');
    const button = container.querySelector('[data-watch-toggle]');
    const screen = document.createElement('span');
    screen.className = 'watch-demo';
    screen.setAttribute('aria-hidden', 'true');
    screen.innerHTML = '<span class="watch-demo__level"></span><span class="watch-demo__speed"></span><span class="watch-demo__unit">m/min</span><span class="watch-demo__target"></span><span class="watch-demo__dots">● <span>●</span></span>';
    const level = screen.querySelector('.watch-demo__level');
    const speed = screen.querySelector('.watch-demo__speed');
    const target = screen.querySelector('.watch-demo__target');
    watch.querySelector('.hero-watch__case').append(screen);
    // Keep a stable text alternative rather than announcing every speed update.
    watch.querySelector('img').alt = 'Illustrative pace demo: Beginner Novice at 350, Novice at 400, and Training at 450 meters per minute.';
    let frame = 0;
    let paused = false;
    let visible = false;
    let timer;

    const render = () => {
      const value = speeds[frame];
      const zone = value < 375 ? ['Beginner Novice', 350, 'beginner']
        : value < 420 ? ['Novice', 400, 'novice'] : ['Training', 450, 'training'];
      screen.dataset.zone = zone[2];
      level.textContent = zone[0];
      speed.textContent = value;
      target.textContent = `Target ${zone[1]} mpm`;
    };
    const sync = () => {
      window.clearInterval(timer);
      button.hidden = reducedMotion.matches;
      button.textContent = paused ? 'Play pace demo' : 'Pause pace demo';
      if (reducedMotion.matches) { frame = 0; render(); }
      if (!paused && visible && !document.hidden && !reducedMotion.matches) {
        timer = window.setInterval(() => { frame = (frame + 1) % speeds.length; render(); }, 900);
      }
    };
    button.addEventListener('click', () => { paused = !paused; sync(); });
    document.addEventListener('visibilitychange', sync);
    reducedMotion.addEventListener('change', sync);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(watch);
    } else { visible = true; }
    render();
    sync();
  });
})();
