import { useEffect, useState } from 'react';

export function usePagePosition() {
  const [showQuickNav, setShowQuickNav] = useState(false);

  useEffect(() => {
    const progress = document.querySelector<HTMLElement>('.reading-progress');
    const hero = document.getElementById('home');
    const contact = document.getElementById('contact');
    if (!progress || !hero || !contact) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const percent = maxScroll > 0 ? Math.round(Math.min(100, Math.max(0, window.scrollY / maxScroll * 100))) : 100;
      progress.style.transform = `scaleX(${percent / 100})`;
      progress.setAttribute('aria-valuenow', String(percent));
      setShowQuickNav(hero.getBoundingClientRect().bottom <= 90 && contact.getBoundingClientRect().top > window.innerHeight - 100);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return showQuickNav;
}
