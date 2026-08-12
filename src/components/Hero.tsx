import { hero, shop } from "@/lib/content";
import PhotoSlot from "./PhotoSlot";
import Smoke from "./Smoke";
import { IconPhone } from "./Icons";
import s from "./Hero.module.css";

export default function Hero() {
  return (
    <section className={`${s.hero} onBand`} id="top">
      <div className={s.glow} aria-hidden="true" />
      <Smoke />

      <div className={`shell ${s.inner}`}>
        <div className={s.copy}>
          <p className="eyebrow">{hero.eyebrow}</p>

          <h1 className={s.title}>
            {hero.title.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>

          <p className={`lead ${s.lead}`}>{hero.lead}</p>

          <div className={s.cta}>
            <a className="btn btn--primary" href="#assortment">
              Смотреть ассортимент
            </a>
            <a className="btn btn--ghost" href={`tel:${shop.phoneHref}`}>
              <IconPhone />
              Позвонить
            </a>
          </div>

          <ul className={s.chips}>
            {hero.chips.map((chip) => (
              <li key={chip} className="glass glow">
                {chip}
              </li>
            ))}
          </ul>
        </div>

        <PhotoSlot
          src={hero.photo.src}
          alt={hero.photo.alt}
          note={hero.photo.note}
          ratio="496 / 460"
          className={s.shot}
        />
      </div>
    </section>
  );
}
