import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["cyrillic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "TRINOVA — комплексный ремонт квартир в Москве и Химках",
  description:
    "Комплексный ремонт квартир от white box до готового жилья. Отделка, двери, сантехника, кухня, гардеробные, мебель и подключение техники одной командой.",
  openGraph: {
    type: "website",
    locale: "ru_RU",
    title: "TRINOVA — создаём пространство для жизни",
    description:
      "Комплексный ремонт квартир в Москве и Химках от white box до полностью готового жилья.",
    siteName: "TRINOVA",
  },
  twitter: {
    card: "summary",
    title: "TRINOVA — создаём пространство для жизни",
    description:
      "Комплексный ремонт квартир в Москве и Химках от white box до полностью готового жилья.",
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#10110f",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body className={manrope.variable}>{children}</body>
    </html>
  );
}
