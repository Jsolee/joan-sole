import type { Metadata, Viewport } from "next";
import { Albert_Sans, Boldonse } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const text = Albert_Sans({ subsets: ["latin"], variable: "--text" });
const display = Boldonse({ subsets: ["latin"], weight: "400", variable: "--display", adjustFontFallback: false });

const description =
  "Fullstack developer in Barcelona. AI products at TheEtailers, ticketing for clubs at bitllets.cat, and five apps on the App Store.";

export const metadata: Metadata = {
  metadataBase: new URL("https://joan-sole.com"),
  title: "Joan Solé · Fullstack developer",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Joan Solé · Fullstack developer",
    description,
    url: "https://joan-sole.com",
    siteName: "Joan Solé",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og/home.jpg", width: 1200, height: 630, alt: "Joan Solé in relief on a yellow wall. The accent on his name is a sundial, and its shadow points at his projects." }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#ffc917",
};

// Runs before paint, so the pause switch holds between pages.
const boot = `try{if(localStorage.getItem("motion")==="off")document.documentElement.dataset.motion="off"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${text.variable} ${display.variable}`}>
      <body>
        <Script id="boot" strategy="beforeInteractive">
          {boot}
        </Script>
        {children}
      </body>
    </html>
  );
}
