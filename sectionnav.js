// Section menu (About and Collage pages): marks the section you are in, and closes the phone dropdown after a pick.
// "In" = the last section whose top has passed the upper third of the screen; at the very bottom, the last section.
(() => {
  document.querySelectorAll('.section-nav').forEach(nav => {
    const links = [...nav.querySelectorAll('a[href^="#"]')];
    const ids = [...new Set(links.map(a => a.hash.slice(1)))];
    const targets = ids.map(id => document.getElementById(id)).filter(Boolean);
    const current = nav.querySelector('.jump-current'), details = nav.querySelector('details');
    let shown = null, picked = null;   // picked: the section chosen from the menu, kept until you scroll by hand
    const set = id => {
      if (id === shown) return; shown = id;
      links.forEach(a => a.hash === '#' + id ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
      const a = links.find(l => l.hash === '#' + id); if (current && a) current.textContent = a.textContent;
    };
    const update = () => {
      if (picked) { set(picked); return; }
      const line = innerHeight * 0.3;
      let id = targets[0] && targets[0].id;
      for (const t of targets) if (t.getBoundingClientRect().top <= line) id = t.id;
      if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4 && targets.length) id = targets[targets.length - 1].id;
      set(id);
    };
    let queued = false;
    const onScroll = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; update(); }); };
    links.forEach(a => a.addEventListener('click', () => { picked = a.hash.slice(1); set(picked); if (details) details.removeAttribute('open'); }));
    ['wheel', 'touchmove', 'keydown'].forEach(ev => addEventListener(ev, () => { picked = null; }, { passive: true }));
    if (location.hash && ids.includes(location.hash.slice(1))) picked = location.hash.slice(1);
    addEventListener('scroll', onScroll, { passive: true }); addEventListener('resize', onScroll);
    update();
  });
})();
