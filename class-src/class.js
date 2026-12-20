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

// Beginner page: show only the steps for your computer, and keep count of finished steps.
if (document.body.classList.contains('start')) {
  const ua = navigator.userAgent;
  const phone = /iPhone|iPad|Android/.test(ua);
  const guess = /Windows/.test(ua) ? 'win' : /Mac/.test(ua) ? 'mac' : /Linux|X11/.test(ua) ? 'linux' : '';
  const pick = os => {
    document.querySelectorAll('.osbtn').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.os === os)));
    document.querySelectorAll('.os').forEach(e => { e.hidden = !!os && !e.dataset.os.split(' ').includes(os); });
  };
  document.querySelectorAll('.osbtn').forEach(b => { b.onclick = () => pick(b.dataset.os); });
  pick(phone ? '' : guess);

  const boxes = [...document.querySelectorAll('.done input')];
  const count = () => {
    const n = boxes.filter(b => b.checked).length;
    document.getElementById('bar').style.width = `${(n / boxes.length) * 100}%`;
    document.getElementById('pcount').textContent = `${n} of ${boxes.length} done`;
    document.body.classList.toggle('all', n === boxes.length);
  };
  boxes.forEach(b => b.addEventListener('change', count));
  count();
}
