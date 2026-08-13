import { categories, mix } from "@/lib/content";
import PhotoSlot from "./PhotoSlot";
import s from "./Assortment.module.css";

export default function Assortment() {
  return (
    <section className="section shell" id="assortment">
      <div className="reveal">
        <p className="eyebrow">Ассортимент</p>
        <h2>Что лежит на полках</h2>
        <p className="lead" style={{ marginTop: 18 }}>
          Семь разделов. Что-то стоит всегда, что-то возим под заказ.
        </p>
      </div>

      <div className={s.grid}>
        {categories.map((cat) => (
          <article
            key={cat.id}
            className={`glass glow reveal ${s.card}`}
            data-wide={cat.wide || undefined}
          >
            <div className={s.media}>
              <PhotoSlot
                src={cat.photo ?? `/img/cat/${cat.id}.jpg`}
                alt={cat.title}
                note={cat.title}
                ratio="4 / 3"
                fill={cat.wide}
                frame={false}
              />
            </div>

            <div className={s.body}>
              <h3>{cat.title}</h3>
              <p className={s.brands}>{cat.brands}</p>
              {cat.lines && <p className={s.lines}>{cat.lines.join(" ")}</p>}
              <p className={s.from}>
                <span>{cat.from}</span>
              </p>
            </div>
          </article>
        ))}

        <article className={`reveal ${s.mix} onBand`}>
          <p className="eyebrow">{mix.label}</p>
          <h3 className={s.mixTitle}>{mix.title}</h3>
          <p className={s.recipe}>{mix.recipe}</p>
          <p className={s.mixNote}>{mix.note}</p>
          <p className={s.mixPrice}>{mix.price}</p>
        </article>
      </div>
    </section>
  );
}
