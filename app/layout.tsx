import type { Metadata, Viewport } from "next";
import { headers } from "next/headers";
import { Manrope } from "next/font/google";
import "./globals.css";

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["cyrillic", "latin"],
  display: "swap",
});

const title = "TRINOVA — комплексный ремонт квартир в Москве и Химках";
const description =
  "Комплексный ремонт квартир от white box до готового жилья. Отделка, двери, сантехника, кухня, гардеробные, мебель и подключение техники одной командой.";

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host =
    requestHeaders.get("x-forwarded-host") ??
    requestHeaders.get("host") ??
    "trinova-remont.bichugan.chatgpt.site";
  const protocol =
    requestHeaders.get("x-forwarded-proto") ??
    (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    title,
    description,
    openGraph: {
      type: "website",
      locale: "ru_RU",
      title: "TRINOVA — создаём пространство для жизни",
      description:
        "Комплексный ремонт квартир в Москве и Химках от white box до полностью готового жилья.",
      siteName: "TRINOVA",
      images: [
        {
          url: `${origin}/og.png`,
          width: 1720,
          height: 907,
          alt: "TRINOVA — создаём пространство для жизни",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: "TRINOVA — создаём пространство для жизни",
      description:
        "Комплексный ремонт квартир в Москве и Химках от white box до полностью готового жилья.",
      images: [`${origin}/og.png`],
    },
    icons: {
      icon: "/favicon.svg",
      shortcut: "/favicon.svg",
      apple: "/favicon.svg",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0d0e0c",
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
