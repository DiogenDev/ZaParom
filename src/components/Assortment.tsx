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
        {categories.map((cat) =>
          cat.wide ? (
            <article key={cat.id} className={`glass glow reveal ${s.card} ${s.wide}`}>
              <PhotoSlot
                src={cat.photo ?? ""}
                alt={cat.title}
                note="фото полки"
                ratio="4 / 3"
                className={s.shelf}
              />
              <div className={s.body}>
                <h3>{cat.title}</h3>
                <p className={s.brands}>{cat.brands}</p>
                {cat.lines && <p className={s.lines}>{cat.lines.join(" ")}</p>}
                <p className={s.from}>{cat.from}</p>
              </div>
            </article>
          ) : (
            <article key={cat.id} className={`glass glow reveal ${s.card}`}>
              <PhotoSlot
                src={`/img/cat/${cat.id}.jpg`}
                alt={cat.title}
                note="фото"
                ratio="1 / 1"
                className={s.thumb}
                compact
              />
              <div className={s.body}>
                <h3>{cat.title}</h3>
                <p className={s.brands}>{cat.brands}</p>
                {cat.lines && <p className={s.lines}>{cat.lines.join(" ")}</p>}
                <p className={s.from}>{cat.from}</p>
              </div>
            </article>
          ),
        )}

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
