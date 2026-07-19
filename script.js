function debounce(fn, delay=180) {
  let t = null;
  return (...args) => {
    clearTimeout(t);
    t = setTimeout(() => fn(...args), delay);
  };
}

document.addEventListener('DOMContentLoaded', () => {
  const search = document.querySelector('[data-search]');
  const cards = Array.from(document.querySelectorAll('[data-doc-card]'));
  if (search && cards.length) {
    const run = debounce(() => {
      const q = search.value.trim().toLowerCase();
      cards.forEach(card => {
        const hay = (card.dataset.search || '').toLowerCase();
        card.style.display = hay.includes(q) ? '' : 'none';
      });
    });
    search.addEventListener('input', run);
  }

  const copyBtn = document.querySelector('[data-copy]');
  const source = document.querySelector('[data-source-text]');
  if (copyBtn && source) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(source.textContent || '');
        const old = copyBtn.textContent;
        copyBtn.textContent = 'Copied';
        setTimeout(() => copyBtn.textContent = old, 1300);
      } catch (e) {
        alert('Copy failed in this browser.');
      }
    });
  }

  const toc = Array.from(document.querySelectorAll('[data-toc] a'));
  const sections = Array.from(document.querySelectorAll('article h2, article h3'));
  if (toc.length && sections.length) {
    const obs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          toc.forEach(a => a.classList.remove('active'));
          const id = entry.target.id;
          const link = toc.find(a => a.getAttribute('href') === '#' + id);
          if (link) link.classList.add('active');
        }
      });
    }, {rootMargin: '-25% 0px -65% 0px', threshold: 0.1});
    sections.forEach(sec => obs.observe(sec));
  }
});
