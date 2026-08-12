"use client";

import { useEffect } from "react";

/* Появление блоков при прокрутке. Наблюдатель один на всю страницу:
   вешать по одному на каждый блок дороже и без всякой пользы. */
export default function Reveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!nodes.length) return;

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).dataset.shown = "";
          io.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );

    nodes.forEach((n) => io.observe(n));

    // Страховка на случай, если наблюдатель почему-то не сработал.
    // Показываем только то, что уже на экране: иначе разом проявится
    // вся страница и анимации при прокрутке не останется.
    const rescue = window.setTimeout(() => {
      nodes.forEach((n) => {
        if (n.getBoundingClientRect().top < window.innerHeight) n.dataset.shown = "";
      });
    }, 2500);

    return () => {
      io.disconnect();
      window.clearTimeout(rescue);
    };
  }, []);

  return null;
}
