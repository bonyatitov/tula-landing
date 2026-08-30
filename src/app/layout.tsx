import type { Metadata } from "next";
import "./globals.css";
import { LangProvider } from "@/i18n";
import YandexMetrika from "@/components/YandexMetrika";

export const metadata: Metadata = {
  metadataBase: new URL("https://samovarcapital.ru"),
  title: "Самоварная столица — частные экскурсии по Туле",
  description:
    "Авторские экскурсии по Туле и области: Пятницкая улица, Ясная Поляна, Куликово поле, корпоративный квест и пряничные мастер-классы. Веду сама.",
  authors: [{ name: "Частный гид по Туле" }],
  openGraph: {
    title: "Самоварная столица — частные экскурсии по Туле",
    description:
      "Пятницкая за два часа, Ясная Поляна, Куликово поле, тимбилдинг-квест и пряничные мастер-классы.",
    images: [{ url: "/og-image.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <head>
        <link rel="icon" type="image/png" href="/favicon.png" />
        <link rel="preload" as="image" href="/img/hero.webp" fetchPriority="high" />
        <link rel="preload" as="font" type="font/woff2" href="/fonts/onest-300-cyrillic.woff2" crossOrigin="anonymous" />
        <link rel="preload" as="font" type="font/woff2" href="/fonts/inter-400-cyrillic.woff2" crossOrigin="anonymous" />
        <link rel="stylesheet" href="/fonts/fonts.css" />
      </head>
      <body>
        <LangProvider>{children}</LangProvider>
        <YandexMetrika />
      </body>
    </html>
  );
}
