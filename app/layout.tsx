import type { Metadata } from "next";
import { Inter, Manrope, Noto_Sans_TC } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-base-latin",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-display-latin",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const notoTC = Noto_Sans_TC({
  subsets: ["latin"],
  variable: "--font-tc",
  weight: ["300", "400", "500", "700", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "PROOF. — FOR THOSE WHO DARE.",
  description:
    "PROOF. 不囤現貨。100 件,一件一件裱。17 天,我們替你磨好。5/13 開賣,5/30 出貨。",
  openGraph: {
    title: "PROOF. — FOR THOSE WHO DARE.",
    description:
      "100 件,一件一件裱。17 天,我們替你磨好。掛上去之前,它是作品;掛上去之後,它是你。",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="zh-Hant"
      className={`${inter.variable} ${manrope.variable} ${notoTC.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
