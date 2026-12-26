import { useEffect, useState } from 'react';

export function usePagePosition() {
  const [showQuickNav, setShowQuickNav] = useState(false);

  useEffect(() => {
    const progress = document.querySelector<HTMLElement>('.reading-progress');
    const hero = document.getElementById('home');
    const contact = document.getElementById('contact');
    if (!progress || !hero || !contact) return;

    let active = true;
    const update = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const percent = maxScroll > 0 ? Math.round(Math.min(100, Math.max(0, window.scrollY / maxScroll * 100))) : 100;
      progress.style.transform = `scaleX(${percent / 100})`;
      progress.setAttribute('aria-valuenow', String(percent));
      setShowQuickNav(hero.getBoundingClientRect().bottom <= 90 && contact.getBoundingClientRect().top > window.innerHeight - 100);
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('pageshow', update);
    window.addEventListener('load', update);
    void document.fonts.ready.then(() => { if (active) update(); });
    return () => {
      active = false;
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('pageshow', update);
      window.removeEventListener('load', update);
    };
  }, []);

  return showQuickNav;
}
