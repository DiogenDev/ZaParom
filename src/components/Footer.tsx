import { legal, nav, shop, ui } from "@/lib/content";
import s from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={`${s.foot} onBand`}>
      <p className={s.warning}>{ui.warningBar}</p>

      <div className={`shell ${s.inner}`}>
        <div className={s.brand}>
          <img src="/img/logo.png" alt={shop.name} width={72} height={72} />
          <p>{shop.kind}</p>
        </div>

        <div className={s.col}>
          <p className={s.colTitle}>Разделы</p>
          {nav.map((item) => (
            <a key={item.id} href={`#${item.id}`}>
              {item.title}
            </a>
          ))}
        </div>

        <div className={s.col}>
          <p className={s.colTitle}>Связь</p>
          <a href={`tel:${shop.phoneHref}`}>{shop.phone}</a>
          {shop.socials.map((it) => (
            <a key={it.label} href={it.href} target="_blank" rel="noreferrer noopener">
              {it.label}
            </a>
          ))}
        </div>

        <div className={s.col}>
          <p className={s.colTitle}>Режим</p>
          <span>Ежедневно</span>
          <span>{shop.hours}</span>
        </div>
      </div>

      <div className={`shell ${s.legal}`}>
        <hr className="hairline" />
        {legal.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </footer>
  );
}
