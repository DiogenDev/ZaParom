import { shop, ui } from "@/lib/content";
import PhotoSlot from "./PhotoSlot";
import { IconClock, IconPin } from "./Icons";
import s from "./Contacts.module.css";

/* Карта грузится сама. Поиск по строке адреса Яндекс понимает вольно
   и подсовывает то почту, то банк по соседству, поэтому передаём готовые
   координаты и рисуем метку через pt. Порядок в параметрах у Яндекса
   долгота, потом широта.

   Режим whatshere не берём: он открывает поверх карты карточку ближайшего
   дома, и она закрывает собой половину виджета. */
const point = `${shop.geo.lon},${shop.geo.lat}`;
const mapSrc = `https://yandex.ru/map-widget/v1/?ll=${point}&z=17&pt=${point},pm2rdm`;

export default function Contacts() {
  return (
    <section className="section shell" id="contacts">
      <div className={s.grid}>
        <div className={`reveal ${s.copy}`}>
          <p className="eyebrow">Контакты</p>
          <h2>Как добраться</h2>

          <dl className={s.rows}>
            <div>
              <dt>
                <IconPin />
                Адрес
              </dt>
              <dd>
                {shop.address.street},<br />
                {shop.address.district},<br />
                {shop.address.city}
              </dd>
            </div>

            <div>
              <dt>
                <IconClock />
                Режим работы
              </dt>
              <dd>
                <span className={s.hours}>{shop.hours}</span>
                <span className={s.hoursNote}>{shop.hoursNote}</span>
              </dd>
            </div>

            <div>
              <dt>Ориентир</dt>
              <dd>{shop.landmark}</dd>
            </div>
          </dl>

          <PhotoSlot
            src="/img/facade.jpg"
            alt="Вход в магазин днём"
            note="фото фасада"
            ratio="16 / 10"
            className={s.facade}
          />
        </div>

        <div className={`glass reveal ${s.map}`}>
          <iframe
            className={s.frame}
            title={`Магазин ${shop.name} на карте`}
            src={mapSrc}
            loading="lazy"
            referrerPolicy="no-referrer"
            allowFullScreen
          />
        </div>
      </div>

      <p className={`reveal ${s.mapNote}`}>{ui.mapNote}</p>
    </section>
  );
}
