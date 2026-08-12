import { prices, pricesLead, pricesNote } from "@/lib/content";
import s from "./Prices.module.css";

export default function Prices() {
  return (
    <section className={s.wrap} id="prices">
      <div className="section shell">
        <div className="reveal">
          <p className="eyebrow">Цены</p>
          <h2>Прайс без «уточняйте»</h2>
          <p className="lead" style={{ marginTop: 18 }}>
            {pricesLead}
          </p>
        </div>

        <div className={s.cols}>
          {prices.map((block) => (
            <div key={block.title} className={`reveal ${s.block}`}>
              <h3 className={s.blockTitle}>{block.title}</h3>
              <dl className={s.list}>
                {block.rows.map((row) => (
                  <div key={row.name} className={s.row}>
                    <dt>
                      {row.name}
                      <span>{row.note}</span>
                    </dt>
                    <dd>{row.price}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>

        <p className={`reveal ${s.note}`}>{pricesNote}</p>
      </div>
    </section>
  );
}
