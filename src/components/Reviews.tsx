"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { reviews, reviewsBlock } from "@/lib/content";
import { IconStar } from "./Icons";
import s from "./Reviews.module.css";

// Ширина карточки вместе с зазором: столько занимает один шаг ленты
function stepOf(el: HTMLElement) {
  const card = el.firstElementChild?.getBoundingClientRect().width ?? 1;
  const gap = parseFloat(getComputedStyle(el).columnGap || "0");
  return card + gap;
}

export default function Reviews() {
  const track = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);
  const [ends, setEnds] = useState({ start: true, finish: false });

  /* Куда лента едет прямо сейчас. Считать шаг от scrollLeft нельзя:
     плавная прокрутка ещё в полёте, и два быстрых клика по стрелке
     сложились бы в один. */
  const wanted = useRef(0);
  const idle = useRef(0);

  /* Листаем нативной прокруткой со scroll-snap, а не трансформами:
     так работает и палец на телефоне, и колесо, и клавиатура. */
  const measure = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const i = Math.round(el.scrollLeft / stepOf(el));
    setAt(i);
    setEnds({
      start: el.scrollLeft < 8,
      finish: el.scrollLeft >= el.scrollWidth - el.clientWidth - 8,
    });

    // лента остановилась: значит человек дотянул её сам, цель догоняем
    window.clearTimeout(idle.current);
    idle.current = window.setTimeout(() => {
      wanted.current = i;
    }, 140);
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    measure();
    el.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      el.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      window.clearTimeout(idle.current);
    };
  }, [measure]);

  const slideTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const last = Math.round((el.scrollWidth - el.clientWidth) / stepOf(el));
    wanted.current = Math.max(0, Math.min(last, i));
    el.scrollTo({ left: wanted.current * stepOf(el), behavior: "smooth" });
  };

  const go = (dir: -1 | 1) => slideTo(wanted.current + dir);
  const jump = (i: number) => slideTo(i);

  return (
    <section className={s.wrap} id="reviews">
      <div className="section shell">
        <div className={`reveal ${s.head}`}>
          <div>
            <p className="eyebrow">{reviewsBlock.label}</p>
            <h2>{reviewsBlock.title}</h2>
            <p className="lead" style={{ marginTop: 18 }}>
              {reviewsBlock.lead}
            </p>
          </div>

          <div className={s.arrows}>
            <button
              type="button"
              onClick={() => go(-1)}
              disabled={ends.start}
              aria-label="Предыдущий отзыв"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
                <path
                  d="M15 5l-7 7 7 7"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              disabled={ends.finish}
              aria-label="Следующий отзыв"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" aria-hidden="true">
                <path
                  d="M9 5l7 7-7 7"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </div>

        <ul className={s.track} ref={track} tabIndex={0} aria-label="Отзывы покупателей">
          {reviews.map((r) => (
            <li key={r.name + r.date} className={`glass glow ${s.card}`}>
              <div className={s.stars} aria-label={`Оценка ${r.rating} из 5`}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <IconStar key={n} filled={n <= r.rating} />
                ))}
              </div>
              <p className={s.text}>{r.text}</p>
              <div className={s.who}>
                <span className={s.avatar} aria-hidden="true">
                  {r.name.charAt(0)}
                </span>
                <span>
                  <b>{r.name}</b>
                  <small>{r.date}</small>
                </span>
              </div>
            </li>
          ))}
        </ul>

        <div className={s.foot}>
          <div className={s.dots}>
            {reviews.map((r, i) => (
              <button
                key={r.name + r.date}
                type="button"
                data-on={i === at || undefined}
                onClick={() => jump(i)}
                aria-label={`Отзыв ${i + 1}`}
              />
            ))}
          </div>
          <p className={s.note}>{reviewsBlock.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
