"use client";

import { useState, type FormEvent } from "react";
import { form, shop } from "@/lib/content";
import { IconPhone, IconTelegram, IconVk, IconWhatsApp } from "./Icons";
import s from "./Feedback.module.css";

const marks = { tg: IconTelegram, wa: IconWhatsApp, vk: IconVk };

export default function Feedback() {
  const [sent, setSent] = useState(false);

  // Сервера нет, отправлять некуда. Показываем честный экран вместо
  // того, чтобы делать вид, будто заявка ушла.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <section className={`${s.wrap} onBand`}>
      <div className={s.glow} aria-hidden="true" />

      <div className={`section shell ${s.inner}`}>
        <div className={s.left}>
          <p className="eyebrow">{form.label}</p>
          <h2>{form.title}</h2>
          <p className={`lead ${s.lead}`}>{form.lead}</p>

          {sent ? (
            <div className={`glass ${s.done}`} role="status">
              <h3>{form.sent}</h3>
              <p>{form.sentNote}</p>
              <a className="btn btn--primary" href={`tel:${shop.phoneHref}`}>
                <IconPhone />
                {shop.phone}
              </a>
            </div>
          ) : (
            <form className={s.form} onSubmit={submit} noValidate>
              <label className={s.half}>
                <span className="srOnly">Как вас зовут</span>
                <input className="field" name="name" placeholder="Как вас зовут" required />
              </label>

              <label className={s.half}>
                <span className="srOnly">Телефон</span>
                <input
                  className="field"
                  name="phone"
                  type="tel"
                  placeholder="Телефон"
                  required
                />
              </label>

              <label className={s.full}>
                <span className="srOnly">Что ищете</span>
                <textarea className="field" name="text" rows={3} placeholder="Что ищете" />
              </label>

              <label className={s.consent}>
                <input type="checkbox" required />
                <span>{form.consent}</span>
              </label>

              <button type="submit" className={`btn btn--primary ${s.submit}`}>
                {form.submit}
              </button>
            </form>
          )}
        </div>

        <aside className={`glass ${s.card}`}>
          <p className={s.cardLabel}>Или проще</p>
          <a className={s.cardPhone} href={`tel:${shop.phoneHref}`}>
            {shop.phone}
          </a>
          <p className={s.cardNote}>звонок в рабочее время</p>
          <hr className="hairline" />
          <ul className={s.socials}>
            {shop.socials.map((it) => {
              const Mark = marks[it.icon];
              return (
                <li key={it.label}>
                  <a href={it.href} target="_blank" rel="noreferrer noopener">
                    <span className={s.mark}>
                      <Mark />
                    </span>
                    {it.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <p className={s.demo}>{form.demo}</p>
        </aside>
      </div>
    </section>
  );
}
