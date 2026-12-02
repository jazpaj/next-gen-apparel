/* Help + legal pages: "On this page" list built from the document's h2[id]s with a
   scroll-spy, and the size guide's in / cm toggle (cells carry data-in="…"). */
(() => {
  const doc = document.querySelector('.lg-doc');
  if (!doc) return;

  /* ------------------------------------------------------------ TOC */
  const toc = document.querySelector('[data-lg-toc]');
  const list = document.querySelector('[data-lg-toc-list]');
  const heads = [...doc.querySelectorAll('h2[id]')];
  if (toc && list && heads.length > 2) {
    list.innerHTML = heads.map((h) => `<li><a href="#${h.id}">${h.textContent.replace(/^\d+\s*/, '')}</a></li>`).join('');
    toc.hidden = false;
    const links = new Map([...list.querySelectorAll('a')].map((a) => [a.hash.slice(1), a]));
    let current = null;
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) current = e.target.id; });
      links.forEach((a, id) => a.classList.toggle('is-current', id === current));
    }, { rootMargin: '-20% 0px -70% 0px' });
    heads.forEach((h) => io.observe(h));
  }

  /* ---------------------------------------------- Size guide units */
  const units = document.querySelector('[data-lg-units]');
  if (units) {
    const cells = [...doc.querySelectorAll('[data-in]')];
    const fmt = (v) => (Number.isInteger(v) ? String(v) : v.toFixed(1).replace(/\.0$/, ''));
    const show = (u) => {
      units.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.unit === u)));
      cells.forEach((c) => {
        const parts = c.dataset.in.split('–').map(Number);
        c.textContent = (u === 'cm' ? parts.map((n) => fmt(Math.round(n * 2.54))) : parts.map(fmt)).join('–');
      });
      doc.querySelectorAll('[data-unit-label]').forEach((el) => { el.textContent = u === 'cm' ? 'cm' : 'in'; });
      try { localStorage.setItem('nga-units', u); } catch (e) { /* storage blocked */ }
    };
    units.addEventListener('click', (e) => { const b = e.target.closest('button[data-unit]'); if (b) show(b.dataset.unit); });
    let saved = 'in';
    try { saved = localStorage.getItem('nga-units') || 'in'; } catch (e) { /* storage blocked */ }
    show(saved === 'cm' ? 'cm' : 'in');
  }
})();
