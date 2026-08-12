import { marquee } from "@/lib/content";
import s from "./Marquee.module.css";

export default function Marquee() {
  // Лента едет бесконечно, поэтому список дублируется: вторая копия
  // въезжает ровно тогда, когда первая уходит.
  const run = [...marquee, ...marquee];

  return (
    <div className={`${s.strip} onBand`} aria-hidden="true">
      <div className={s.track}>
        {run.map((word, i) => (
          <span key={`${word}-${i}`}>
            {word}
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}
