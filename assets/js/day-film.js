(() => {
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const isLimitedConnection = () => Boolean(connection && (
    connection.saveData || ['slow-2g', '2g', '3g'].includes(connection.effectiveType) ||
    (connection.downlink > 0 && connection.downlink < 1.5)
  ));

  if (!isLimitedConnection()) {
    for (const image of document.querySelectorAll('img[data-screen-full]')) {
      const { screenFull, screenWidth, screenLightWidth } = image.dataset;
      if (Number(screenWidth) > Number(screenLightWidth)) {
        image.srcset = `${image.getAttribute('src')} ${screenLightWidth}w, ${screenFull} ${screenWidth}w`;
      }
    }
  }

  const banner = document.querySelector('.day-film');
  if (!banner) return;

  const video = banner.querySelector('video');
  const control = banner.querySelector('button');
  const sources = [...video.querySelectorAll('source[data-src]')];
  const cues = [...banner.querySelectorAll('[data-start]')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const bounds = banner.getBoundingClientRect();
  let inView = bounds.top < innerHeight && bounds.bottom > 0;
  let manual = false;
  let hold = false;
  let attempt = 0;
  let starting = false;
  let timer;
  let current = cues[0];

  video.muted = video.defaultMuted = true;
  video.playsInline = true;

  function caption(cue) {
    if (current === cue) return;
    current.hidden = true;
    cue.hidden = false;
    current = cue;
  }

  function allowed() {
    return inView && !document.hidden && !hold &&
      (manual || (!motion.matches && !isLimitedConnection()));
  }

  function clearTimer() {
    clearTimeout(timer);
    timer = undefined;
  }

  function poster() {
    ++attempt;
    starting = false;
    manual = false;
    clearTimer();
    video.pause();
    if (video.hasAttribute('src')) {
      video.removeAttribute('src');
      video.load();
    }
    banner.classList.remove('is-playing');
    caption(cues[0]);
    control.textContent = 'Play video';
  }

  function fallback() {
    hold = true;
    poster();
  }

  function deadline() {
    if (timer === undefined && allowed()) timer = setTimeout(fallback, 6000);
  }

  function sync() {
    if (!allowed()) {
      if (starting || motion.matches || isLimitedConnection()) {
        poster();
      } else {
        clearTimer();
        video.pause();
        manual = false;
        control.textContent = 'Play video';
      }
      return;
    }
    if (starting || !video.paused) return;
    const source = sources.find(item => !item.media || matchMedia(item.media).matches);
    if (!source) return fallback();
    const id = ++attempt;
    starting = true;
    if (!video.hasAttribute('src')) video.src = source.dataset.src;
    deadline();
    video.play().then(() => {
      if (id === attempt) starting = false;
    }).catch(() => {
      if (id === attempt) fallback();
    });
  }

  function reveal() {
    if (!allowed() || video.paused || !video.hasAttribute('src')) return;
    clearTimer();
    banner.classList.add('is-playing');
    control.textContent = 'Pause video';
  }

  video.addEventListener('playing', () => {
    if ('requestVideoFrameCallback' in video) video.requestVideoFrameCallback(reveal);
    else reveal();
  });
  video.addEventListener('timeupdate', () => {
    if (video.currentTime <= 0 || video.paused || !allowed()) return;
    reveal();
    caption(cues.findLast(cue => Number(cue.dataset.start) <= video.currentTime) || cues[0]);
  });
  video.addEventListener('waiting', deadline);
  video.addEventListener('stalled', deadline);
  video.addEventListener('error', () => { if (video.hasAttribute('src')) fallback(); });
  control.hidden = false;
  control.textContent = 'Play video';
  control.addEventListener('click', () => {
    if (starting) return fallback();
    if (!video.paused) {
      hold = true;
      sync();
      return;
    }
    manual = true;
    hold = false;
    sync();
  });
  function preferencesChanged() {
    manual = false;
    sync();
  }
  motion.addEventListener('change', preferencesChanged);
  connection?.addEventListener?.('change', preferencesChanged);
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pageshow', sync);
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    }).observe(banner);
  }
  sync();
})();
