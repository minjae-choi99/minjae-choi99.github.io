(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion.matches) {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('#site-nav');
  const languageButton = document.querySelector('.language-toggle');
  const preferenceKey = 'minjae-portfolio-language';
  function preferredLanguage() {
    try {
      return localStorage.getItem(preferenceKey) === 'en' ? 'en' : 'ko';
    } catch {
      return 'ko';
    }
  }

  // {0}, {1}, … refer to the original child elements, including citations and formulas.
  const translations = Array.from(document.querySelectorAll('[data-ko]'), element => {
    const en = Array.from(element.childNodes);
    const children = Array.from(element.children);
    const ko = element.dataset.ko.split(/\{(\d+)\}/).map((part, i) =>
      i % 2 ? children[Number(part)] : part
    );
    return { element, en, ko };
  });
  const attributes = [];
  for (const [key, name] of [['label', 'aria-label'], ['alt', 'alt'], ['content', 'content']]) {
    document.querySelectorAll(`[data-ko-${key}]`).forEach(element => {
      attributes.push({ element, name, en: element.getAttribute(name), ko: element.getAttribute(`data-ko-${key}`) });
    });
  }

  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    const korean = document.documentElement.lang === 'ko';
    menuButton.setAttribute('aria-label', korean
      ? (open ? '메뉴 닫기' : '메뉴 열기')
      : (open ? 'Close navigation' : 'Open navigation'));
  }
  const closeMenu = () => setMenu(false);
  menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
  nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });

  function setLanguage(language) {
    document.documentElement.lang = language;
    translations.forEach(item => item.element.replaceChildren(...item[language]));
    attributes.forEach(item => item.element.setAttribute(item.name, item[language]));
    const korean = language === 'ko';
    languageButton.textContent = korean ? 'EN' : 'KO';
    languageButton.setAttribute('aria-label', korean ? 'EN · 영어로 전환' : 'KO · Switch to Korean');
    languageButton.hidden = false;
    closeMenu();
    document.dispatchEvent(new Event('portfolio-language-change'));
    requestAnimationFrame(updateScroll);
  }
  languageButton.addEventListener('click', () => {
    const language = document.documentElement.lang === 'ko' ? 'en' : 'ko';
    setLanguage(language);
    try {
      localStorage.setItem(preferenceKey, language);
    } catch {
      // The current page still works when storage is disabled.
    }
  });
  window.addEventListener('pageshow', event => {
    if (event.persisted) setLanguage(preferredLanguage());
  });

  const meter = document.querySelector('#scroll-meter-fill');
  let scrollQueued = false;
  const updateScroll = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    meter.style.transform = `scaleX(${Math.min(1, window.scrollY / maxScroll)})`;
    scrollQueued = false;
  };
  window.addEventListener('scroll', () => {
    if (!scrollQueued) { scrollQueued = true; requestAnimationFrame(updateScroll); }
  }, { passive: true });
  window.addEventListener('resize', updateScroll);
  setLanguage(preferredLanguage());
})();
