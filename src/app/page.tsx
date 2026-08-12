import About from "@/components/About";
import Assortment from "@/components/Assortment";
import Contacts from "@/components/Contacts";
import Feedback from "@/components/Feedback";
import Footer from "@/components/Footer";
import Gate from "@/components/Gate";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Prices from "@/components/Prices";
import Reveal from "@/components/Reveal";
import Reviews from "@/components/Reviews";
import { SITE_URL, reviews, shop } from "@/lib/content";

// Разметка для поисковиков. Магазин вымышленный, но структура настоящая:
// так карточка организации собирается корректно.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "TobaccoShop",
  name: shop.name,
  description:
    "Вейп-шоп и магазин табака в Краснодаре: кальяны, жидкости, поды, угли, чаши и аксессуары.",
  url: SITE_URL,
  image: `${SITE_URL}/img/hero.jpg`,
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1),
    reviewCount: reviews.length,
    bestRating: 5,
  },
  telephone: shop.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: shop.address.street,
    addressLocality: "Краснодар",
    postalCode: "350901",
    addressCountry: "RU",
  },
  geo: { "@type": "GeoCoordinates", latitude: shop.geo.lat, longitude: shop.geo.lon },
  openingHoursSpecification: {
    "@type": "OpeningHoursSpecification",
    dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
    opens: "08:00",
    closes: "23:00",
  },
};

export default function Page() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <Header />

      <main>
        <Hero />
        <Marquee />
        <Assortment />
        <Prices />
        <About />
        <Feedback />
        <Reviews />
        <Contacts />
      </main>

      <Footer />

      <Gate />
      <Reveal />
    </>
  );
}
