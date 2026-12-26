// Falling petals, a one-time petal shower at the end of the page, and a pause button.
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const colours = ['#f29f05', '#e8740c', '#d6336c', '#f08bab', '#f6c445'];
  const random = (min, max) => min + Math.random() * (max - min);

  function petal(extraClass = '') {
    const el = document.createElement('span');
    el.className = `petal ${extraClass}`;
    el.setAttribute('aria-hidden', 'true');
    const size = random(8, 13);
    el.style.width = el.style.height = `${size}px`;
    el.style.background = colours[Math.floor(Math.random() * colours.length)];
    el.style.opacity = random(0.5, 0.8);
    document.body.appendChild(el);
    return el;
  }

  const count = innerWidth < 700 ? 10 : 18;
  for (let i = 0; i < count; i++) {
    const el = petal();
    const duration = random(12, 22);
    el.style.left = `${random(0, 98)}vw`;
    el.style.animationDuration = `${duration}s`;
    el.style.animationDelay = `${random(-duration, 0)}s`; // start mid-air
  }

  function shower() {
    if (document.documentElement.classList.contains('calm')) return;
    for (let i = 0; i < 40; i++) {
      const el = petal('burst');
      el.style.left = '50vw';
      el.style.setProperty('--dx', `${random(-48, 48)}vw`);
      el.style.setProperty('--dy', `${random(-55, 25)}vh`);
      el.addEventListener('animationend', () => el.remove());
    }
  }

  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'calm-toggle';
  const label = (paused) => {
    button.textContent = paused ? '▶' : '❚❚';
    button.setAttribute('aria-label', paused ? 'Play animations' : 'Pause animations');
  };
  label(false);
  button.addEventListener('click', () => label(document.documentElement.classList.toggle('calm')));
  document.body.appendChild(button);

  // The page content is rendered by the app script, so wait for the footer.
  const waitForFooter = new MutationObserver(() => {
    const monogram = document.querySelector('footer .rounded-full');
    if (!monogram) return;
    waitForFooter.disconnect();
    new IntersectionObserver((entries, observer) => {
      if (!entries[0].isIntersecting) return;
      observer.disconnect();
      shower();
    }, { threshold: 1 }).observe(monogram);
  });
  waitForFooter.observe(document.getElementById('root'), { childList: true, subtree: true });
})();
