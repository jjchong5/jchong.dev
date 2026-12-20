// On the preview site, QR codes and download commands point at the preview site.
if (location.hostname.endsWith('.pages.dev')) {
  document.querySelectorAll('.qr').forEach(i => { i.src = i.src.replace('/live/', '/preview/'); });
  document.querySelectorAll('pre code').forEach(c => { c.textContent = c.textContent.replaceAll('https://jchong.dev', location.origin); });
}

// Copy buttons on the follow-along pages.
if (!document.body.classList.contains('deck') && navigator.clipboard) {
  document.querySelectorAll('pre').forEach(pre => {
    const box = document.createElement('div');
    box.className = 'code';
    pre.replaceWith(box);
    const b = document.createElement('button');
    b.textContent = 'Copy';
    b.onclick = async () => {
      try {
        await navigator.clipboard.writeText(pre.innerText.trim());
        b.textContent = 'Copied';
      } catch { b.textContent = 'Select the text and copy it'; }
      setTimeout(() => { b.textContent = 'Copy'; }, 2000);
    };
    box.append(pre, b);
  });
}

// Slide deck.
const slides = [...document.querySelectorAll('.deck section')];
if (slides.length) {
  const current = () => Math.min(Math.max(parseInt(location.hash.slice(1)) || 1, 1), slides.length);
  const show = () => {
    const n = current();
    slides.forEach((s, i) => s.classList.toggle('on', i === n - 1));
    document.getElementById('count').textContent = `${n} / ${slides.length}`;
  };
  const go = n => { location.hash = Math.min(Math.max(n, 1), slides.length); };
  addEventListener('hashchange', show);
  document.getElementById('prev').onclick = () => go(current() - 1);
  document.getElementById('next').onclick = () => go(current() + 1);
  addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === ' ' && e.target.closest('button, a')) return;
    if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); go(current() + 1); }
    else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(current() - 1); }
    else if (e.key.toLowerCase() === 'q' || e.key === 'Home') go(1);
    else if (e.key.toLowerCase() === 'f') {
      if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen();
    }
  });
  show();
}
