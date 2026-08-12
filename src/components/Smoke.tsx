"use client";

import { useEffect, useRef } from "react";
import { makeSmoke } from "@/lib/smoke";
import s from "./Smoke.module.css";

export default function Smoke() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const smoke = makeSmoke(canvas, { count: 46 });

    const boot = () => {
      smoke.init();
      smoke.warm(1400);
      smoke.draw();
      if (!still) smoke.start();
    };
    boot();

    // Пересобираем только когда ширина реально поменялась: на телефоне
    // адресная строка прячется при прокрутке и шлёт resize по высоте
    // на каждый пиксель.
    let lastWidth = window.innerWidth;
    const onResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      smoke.stop();
      boot();
    };
    window.addEventListener("resize", onResize);

    // За экраном холст не крутим.
    const io = new IntersectionObserver(([entry]) => {
      if (still) return;
      if (entry.isIntersecting) smoke.start();
      else smoke.stop();
    });
    io.observe(canvas);

    return () => {
      window.removeEventListener("resize", onResize);
      io.disconnect();
      smoke.stop();
    };
  }, []);

  return <canvas ref={ref} className={s.smoke} aria-hidden="true" />;
}
