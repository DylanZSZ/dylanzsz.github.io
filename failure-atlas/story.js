/* Play-once reveals for the story exhibits. A block is hidden (class is-armed) only while it
   is off screen and the script is running, so without the script, with reduced motion, or in
   print, every block shows its finished state. */
(() => {
  const els = document.querySelectorAll('[data-atl-reveal]');
  if (!els.length || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const io = new IntersectionObserver(entries => entries.forEach(e => {
    const el = e.target;
    if (e.intersectionRatio < .35) { if (!el.classList.contains('is-seen')) el.classList.add('is-armed'); return; }
    io.unobserve(el); el.classList.add('is-seen');
    if (!el.classList.contains('is-armed')) return;   // already on screen at load: leave it as printed
    void el.offsetWidth; el.classList.remove('is-armed');
    el.dispatchEvent(new CustomEvent('atlas:seen'));
  }), { threshold: [0, .35] });
  els.forEach(el => io.observe(el));

  /* The archive run: step through the five recorded values, then stop. */
  const box = document.querySelector('.atl-shortfall'); if (!box) return;
  const num = box.querySelector('.atl-shortfall-num b'), cap = box.querySelector('.atl-shortfall-num span'),
        lis = [...box.querySelectorAll('.atl-batches li')], replay = box.querySelector('.atl-replay');
  let timers = [];
  const show = n => {
    lis.forEach((x, i) => x.classList.toggle('on', i <= n));
    num.textContent = lis[n].dataset.v;
    cap.textContent = 'characters short after batch ' + (n + 1) + ' of 5';
    box.classList.toggle('is-running', n < lis.length - 1);
  };
  const play = () => {
    timers.forEach(clearTimeout); timers = []; show(0);
    lis.forEach((x, i) => { if (i) timers.push(setTimeout(() => show(i), i * 850)); });
  };
  box.addEventListener('atlas:seen', play);
  replay.hidden = false; replay.addEventListener('click', play);
})();
