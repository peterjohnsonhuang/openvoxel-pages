'use strict';

const orbit = document.getElementById('hero-orbit');
const demo = document.getElementById('demo-player');
const method = document.getElementById('method-player');
// Let the browser show the multi-view poster until the hero enters the viewport.
const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
if (!motion.matches && !navigator.connection?.saveData) {
  const startOrbit = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    startOrbit.disconnect();
    if (!motion.matches && demo.paused && method.paused) {
      orbit.play().catch(() => { /* The user can start the native player. */ });
    }
  });
  startOrbit.observe(orbit);
}
motion.addEventListener('change', () => { if (motion.matches) orbit.pause(); });
const scenes = [...document.querySelectorAll('.scene')];
const chapters = document.querySelector('.chapters');
chapters.hidden = false;
for (const scene of scenes) {
  scene.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    if (!scene.hasAttribute('aria-current')) {
      const name = scene.textContent.trim();
      scenes.forEach(link => link.removeAttribute('aria-current'));
      scene.setAttribute('aria-current', 'true');
      demo.poster = `./media/release/${scene.dataset.scene}-poster.jpg`;
      demo.setAttribute('aria-label', `${name} query flythrough`);
      document.getElementById('active-scene').textContent = `${name} · Query flythrough`;
      for (const list of chapters.querySelectorAll('[data-chapters]')) {
        list.hidden = list.dataset.chapters !== scene.dataset.scene;
      }
      document.getElementById('demo-captions').src = `./media/release/${scene.dataset.scene}.vtt`;
      demo.src = scene.href;
      demo.load();
    }
    demo.play().catch(() => { /* Native controls remain available. */ });
  });
}
chapters.addEventListener('click', event => {
  const button = event.target.closest('button[data-start]');
  if (!button) return;
  demo.currentTime = Number(button.dataset.start);
  demo.play().catch(() => {});
});
const players = [orbit, demo, method];
for (const player of players) {
  player.addEventListener('play', () => {
    for (const other of players) if (other !== player) other.pause();
  });
}

const copy = document.getElementById('copy');
if (navigator.clipboard && window.isSecureContext) {
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    const status = document.getElementById('copy-status');
    try {
      await navigator.clipboard.writeText(document.getElementById('bibtex').textContent);
      copy.textContent = 'Copied';
      status.textContent = 'Citation copied to clipboard.';
    } catch {
      const range = document.createRange();
      range.selectNodeContents(document.getElementById('bibtex'));
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      copy.textContent = 'Citation selected';
      status.textContent = 'Citation selected. Use your system copy command.';
    }
    window.setTimeout(() => { copy.textContent = 'Copy citation'; status.textContent = ''; }, 2600);
  });
}
