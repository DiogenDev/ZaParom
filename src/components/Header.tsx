"use client";

import { useEffect, useState } from "react";
import { nav, shop } from "@/lib/content";
import { IconMenu, IconMoon, IconSun } from "./Icons";
import s from "./Header.module.css";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(true);
  const [stuck, setStuck] = useState(false);

  // На сервере localStorage не прочитать, поэтому первый кадр рисуем
  // с темой по умолчанию, а настоящую забираем у html после монтирования.
  useEffect(() => {
    setDark(document.documentElement.dataset.theme !== "light");
  }, []);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const toggleTheme = () => {
    const next = dark ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("parista:theme", next);
    } catch {
      /* приватный режим: тема просто не переживёт перезагрузку */
    }
    setDark(!dark);
  };

  return (
    <header className={s.bar} data-stuck={stuck || undefined}>
      <div className={`shell ${s.inner}`}>
        <a href="#top" className={s.brand} aria-label={shop.name}>
          <img src="/img/logo.png" alt="" width={54} height={54} />
        </a>

        <nav className={s.nav}>
          {nav.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.title}
            </a>
          ))}
        </nav>

        <div className={s.right}>
          <button
            type="button"
            className={s.theme}
            onClick={toggleTheme}
            aria-label={dark ? "Включить светлую тему" : "Включить тёмную тему"}
            aria-pressed={dark}
          >
            <span className={s.knob} data-dark={dark || undefined} />
            <span className={s.ico} data-on={!dark || undefined}>
              <IconSun />
            </span>
            <span className={s.ico} data-on={dark || undefined}>
              <IconMoon />
            </span>
          </button>

          <a className={s.tel} href={`tel:${shop.phoneHref}`}>
            {shop.phone}
            <small>{shop.hoursShort}</small>
          </a>

          <button
            type="button"
            className={s.burger}
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Закрыть меню" : "Открыть меню"}
          >
            <IconMenu open={open} />
          </button>
        </div>
      </div>

      <div className={s.sheet} data-open={open || undefined} hidden={!open}>
        {nav.map((item, i) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={() => setOpen(false)}
            style={{ ["--i" as string]: i }}
          >
            {item.title}
          </a>
        ))}
        <a
          className={s.sheetTel}
          href={`tel:${shop.phoneHref}`}
          style={{ ["--i" as string]: nav.length }}
        >
          {shop.phone}
        </a>
      </div>
    </header>
  );
}
