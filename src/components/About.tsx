import { about } from "@/lib/content";
import PhotoSlot from "./PhotoSlot";
import s from "./About.module.css";

export default function About() {
  return (
    <section className="section shell" id="about">
      <div className={s.grid}>
        <PhotoSlot
          src={about.photo.src}
          alt={about.photo.alt}
          note={about.photo.note}
          ratio="16 / 10"
          className={`reveal ${s.shot}`}
        />

        <div className={`reveal ${s.copy}`}>
          <p className="eyebrow">{about.label}</p>
          <h2>{about.title}</h2>

          {about.text.map((p) => (
            <p key={p} className={s.para}>
              {p}
            </p>
          ))}

          <ul className={s.list}>
            {about.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
