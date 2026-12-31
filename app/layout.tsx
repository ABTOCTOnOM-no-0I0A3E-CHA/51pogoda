import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import { SiteHeader } from "@/widgets/site-header";
import { CookieNotice } from "@/shared/ui";
import { SITE, NOINDEX } from "@/shared/config/site";
import "@/app/styles/globals.css";

/*
  Inter лежит в проекте (вариативный, 100–900): сборка не ходит в Google Fonts.
  Два файла = те же сабсеты, что отдавал Google. У латиницы фолбэк выключен,
  иначе кириллица бралась бы из него, не доходя до второго файла.
*/
const interLatin = localFont({
  src: "../src/app/fonts/inter-latin.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-latin",
  adjustFontFallback: false,
});
const interCyrillic = localFont({
  src: "../src/app/fonts/inter-cyrillic.woff2",
  weight: "100 900",
  display: "swap",
  variable: "--font-cyrillic",
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: `${SITE.name} — погода Мурманской области · норвежский сайт MET Norway`,
    template: `%s · ${SITE.name}`,
  },
  description: SITE.description,
  applicationName: SITE.name,
  keywords: ["погода Мурманск", "норвежский сайт погоды", "погода Мурманская область", "прогноз погоды Заполярье", "yr.no", "MET Norway"],
  icons: {
    apple: "/icon.svg",
  },
  authors: [{ name: SITE.name }],
  alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      locale: SITE.locale,
      siteName: SITE.name,
      title: `${SITE.name} — погода Мурманской области · норвежский сайт MET Norway`,
      description: SITE.description,
      url: SITE.url,
      images: [{ url: "/opengraph-image", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${SITE.name} — погода Мурманской области · норвежский сайт MET Norway`,
      description: SITE.description,
      images: ["/opengraph-image"],
    },
  robots: NOINDEX
    ? { index: false, follow: false }
    : {
        index: true,
        follow: true,
        googleBot: { index: true, follow: true, "max-image-preview": "large" },
      },
  verification: {
    yandex: "5da092ec326088b0",
  },
};

export const viewport: Viewport = {
  themeColor: "#0b5cad",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru" className={`${interLatin.variable} ${interCyrillic.variable}`}>
      <head>
        <link rel="preconnect" href="https://www.windy.com" />
        <link rel="dns-prefetch" href="https://www.windy.com" />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <CookieNotice />

        <Script id="yandex-metrika" strategy="afterInteractive">
          {`
            (function(m,e,t,r,i,k,a){m[i]=m[i]||function(){(m[i].a=m[i].a||[]).push(arguments)};
            m[i].l=1*new Date();
            k=e.createElement(t),a=e.getElementsByTagName(t)[0],k.async=1,k.src=r,a.parentNode.insertBefore(k,a)
            })(window,document,'script','https://mc.yandex.ru/metrika/tag.js','ym');

            ym(110283298,'init',{
              clickmap:true,
              trackLinks:true,
              accurateTrackBounce:true,
              webvisor:true
            });
          `}
        </Script>
        <noscript>
          <div>
            {/* next/image не работает внутри <noscript> — трекинг-пиксель Я.Метрики */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="https://mc.yandex.ru/watch/110283298" style={{ position: "absolute", left: -9999 }} alt="" />
          </div>
        </noscript>
      </body>
    </html>
  );
}
