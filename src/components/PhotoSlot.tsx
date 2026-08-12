"use client";

import { useEffect, useRef, useState } from "react";
import s from "./PhotoSlot.module.css";

type Props = {
  src: string;
  alt: string;
  note: string;
  ratio: string;
  className?: string;
  /* В плитке размером с ноготь подпись не помещается: там оставляем
     только засечку, а объяснение убираем. */
  compact?: boolean;
};

/* Пока файла нет, на его месте стеклянная рамка с подписью. Положили
   картинку, и она встала, вёрстка не сдвинулась: пропорции заданы жёстко. */
export default function PhotoSlot({ src, alt, note, ratio, className, compact }: Props) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);

  // Картинка над сгибом успевает отвалиться до того, как React повесит
  // onError, поэтому состояние проверяем ещё раз при монтировании.
  useEffect(() => {
    const img = ref.current;
    if (img?.complete && img.naturalWidth === 0) setFailed(true);
  }, []);

  return (
    <div
      className={`${s.slot} glass ${className ?? ""}`}
      style={{ aspectRatio: ratio }}
      data-empty={failed || undefined}
    >
      {!failed && (
        <img ref={ref} className={s.img} src={src} alt={alt} onError={() => setFailed(true)} />
      )}
      {failed &&
        (compact ? (
          <span className={s.mark} aria-hidden="true" />
        ) : (
          <span className={s.note}>
            {note}
            <small>ставите вы, рамка не поедет</small>
          </span>
        ))}
    </div>
  );
}
