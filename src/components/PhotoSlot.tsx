"use client";

import { useEffect, useRef, useState } from "react";
import s from "./PhotoSlot.module.css";

type Props = {
  src: string;
  alt: string;
  note: string;
  /* Пропорции держим жёстко, чтобы вёрстка не прыгала, пока грузится файл.
     Кроме случая fill: там размер задаёт родитель. */
  ratio?: string;
  fill?: boolean;
  /* Стеклянная рамка вокруг. Внутри карточки она лишняя: там уже есть
     своя грань, и вторая читается как обводка на обводке. */
  frame?: boolean;
  className?: string;
};

/* Пока файла нет, на его месте стеклянная рамка с подписью. Положили
   картинку, и она встала, вёрстка не сдвинулась. */
export default function PhotoSlot({ src, alt, note, ratio, fill, frame = true, className }: Props) {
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
      className={`${s.slot} ${frame ? "glass" : ""} ${className ?? ""}`}
      style={fill ? undefined : { aspectRatio: ratio }}
      data-fill={fill || undefined}
      data-empty={failed || undefined}
    >
      {!failed && (
        <img ref={ref} className={s.img} src={src} alt={alt} onError={() => setFailed(true)} />
      )}
      {failed && (
        <span className={s.note}>
          {note}
          <small>ставите вы, рамка не поедет</small>
        </span>
      )}
    </div>
  );
}
