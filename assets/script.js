// BSCP Notes — shared interactivity (no build step, vanilla JS)

document.addEventListener('DOMContentLoaded', () => {
  // Copy buttons for .term blocks (adds a real button into the term-bar)
  document.querySelectorAll('.term').forEach(block => {
    const pre = block.querySelector('pre');
    const bar = block.querySelector('.term-bar');
    if (!pre || !bar) return;
    const btn = document.createElement('button');
    btn.className = 'copy';
    btn.type = 'button';
    btn.textContent = 'copy';
    bar.appendChild(btn);
    btn.addEventListener('click', () => {
      navigator.clipboard.writeText(pre.innerText).then(() => {
        btn.textContent = 'copied';
        setTimeout(() => (btn.textContent = 'copy'), 1200);
      });
    });
  });

  // TOC scrollspy
  const tocLinks = Array.from(document.querySelectorAll('.toc a'));
  const sections = tocLinks
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  if (sections.length) {
    const setActive = (id) => {
      tocLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${id}`));
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    }, { rootMargin: '-15% 0px -70% 0px', threshold: 0 });
    sections.forEach(s => observer.observe(s));
  }

  // Reading progress rail
  const fill = document.querySelector('.progress-fill');
  if (fill) {
    const onScroll = () => {
      const h = document.documentElement;
      const scrolled = h.scrollTop;
      const height = h.scrollHeight - h.clientHeight;
      fill.style.width = height > 0 ? `${(scrolled / height) * 100}%` : '0%';
    };
    document.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // Mobile TOC toggle
  const menuBtn = document.querySelector('.menu-btn');
  const toc = document.querySelector('.toc');
  if (menuBtn && toc) {
    menuBtn.addEventListener('click', () => {
      toc.style.display = toc.style.display === 'block' ? '' : 'block';
    });
  }
});
