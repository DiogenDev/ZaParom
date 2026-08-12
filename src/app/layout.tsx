import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import { SITE_URL, shop } from "@/lib/content";
import "./globals.css";

// Оба шрифта скачиваются при сборке и лежат на нашем домене.
// К серверам Google браузер не обращается ни разу.
const serif = Cormorant_Garamond({
  subsets: ["cyrillic", "latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["cyrillic", "latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: `${shop.name}, вейп-шоп и табак в Краснодаре`,
  description:
    "Кальяны, жидкости, поды, табак, угли и чаши на 40-летия Победы. " +
    "Ежедневно с 08:00 до 23:00. Соберём комплект под бюджет и дадим послушать тягу.",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    url: SITE_URL,
    siteName: shop.name,
    title: `${shop.name}, вейп-шоп и табак в Краснодаре`,
    description:
      "Кальяны, жидкости, табак, угли и чаши. Прикубанский округ, ежедневно с 08:00 до 23:00.",
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0b0d10" },
    { media: "(prefers-color-scheme: light)", color: "#f6f7f9" },
  ],
};

/* Восстанавливаем тему, подтверждение возраста и куки до первой отрисовки.
   Без этого страница успевает мигнуть светлой темой и показать окно 18+
   тому, кто его уже закрыл. */
const boot = `(function(){
  var d = document.documentElement;
  try {
    var s = localStorage;
    var t = s.getItem('parista:theme');
    if (t !== 'light' && t !== 'dark') {
      t = matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    }
    d.dataset.theme = t;
    if (s.getItem('parista:age') === 'yes') d.dataset.age = 'ok';
    if (s.getItem('parista:cookie') === 'yes') d.dataset.cookie = 'ok';
  } catch (e) {
    d.dataset.theme = 'dark';
  }
  if (window.IntersectionObserver) d.dataset.reveal = 'on';
})()`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" data-theme="dark" className={`${serif.variable} ${sans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: boot }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
