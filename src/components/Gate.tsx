"use client";

import { useEffect, useState } from "react";
import { ui } from "@/lib/content";
import s from "./Gate.module.css";

type Stage = "wait" | "ask" | "denied" | "ok";

/* Возраст спрашиваем первым, до всего остального. Ответ живёт
   в localStorage, второй раз не спрашиваем.

   Куки-бар появляется только после подтверждения возраста: два окна
   одновременно, это когда человек закрывает страницу. */
export default function Gate() {
  const [stage, setStage] = useState<Stage>("wait");
  const [cookie, setCookie] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const passed = root.dataset.age === "ok";
    setStage(passed ? "ok" : "ask");
    if (passed && root.dataset.cookie !== "ok") setCookie(true);
  }, []);

  const remember = (key: string) => {
    try {
      localStorage.setItem(key, "yes");
    } catch {
      /* приватный режим: спросим ещё раз в следующий визит */
    }
  };

  const allow = () => {
    remember("parista:age");
    document.documentElement.dataset.age = "ok";
    setStage("ok");
    if (document.documentElement.dataset.cookie !== "ok") setCookie(true);
  };

  const acceptCookie = () => {
    remember("parista:cookie");
    document.documentElement.dataset.cookie = "ok";
    setCookie(false);
  };

  useEffect(() => {
    const lock = stage === "ask" || stage === "denied";
    document.body.style.overflow = lock ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [stage]);

  // Первый кадр рисуем пустым: на сервере неизвестно, отвечал человек
  // или нет, а мигать окном перед тем, кто его уже закрыл, нельзя.
  if (stage === "wait") return null;

  return (
    <>
      {(stage === "ask" || stage === "denied") && (
        <div className={s.veil} role="dialog" aria-modal="true" aria-labelledby="gate-title">
          <div className={`glass onBand ${s.card}`}>
            <img className={s.logo} src="/img/logo.png" alt="" width={64} height={64} />

            {stage === "ask" ? (
              <>
                <h2 id="gate-title" className={s.title}>
                  {ui.ageTitle}
                </h2>
                {ui.ageText.map((line) => (
                  <p key={line} className={s.text}>
                    {line}
                  </p>
                ))}
                <div className={s.row}>
                  <button type="button" className="btn btn--primary" onClick={allow} autoFocus>
                    {ui.ageYes}
                  </button>
                  <button
                    type="button"
                    className="btn btn--ghost"
                    onClick={() => setStage("denied")}
                  >
                    {ui.ageNo}
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2 id="gate-title" className={s.title}>
                  {ui.ageNo}
                </h2>
                <p className={s.text}>{ui.ageDenied}</p>
              </>
            )}

            <p className={s.warning}>{ui.ageWarning}</p>
          </div>
        </div>
      )}

      {cookie && (
        <div className={`glass onBand ${s.cookie}`} role="region" aria-label="Куки">
          <p>{ui.cookie}</p>
          <div className={s.cookieRow}>
            <button type="button" className="btn btn--primary" onClick={acceptCookie}>
              {ui.cookieOk}
            </button>
            <button type="button" className="btn btn--ghost" onClick={acceptCookie}>
              {ui.cookieMore}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
