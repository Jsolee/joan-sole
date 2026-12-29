import type { Metadata, Viewport } from "next";
import { Mona_Sans } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const mona = Mona_Sans({ subsets: ["latin"], variable: "--mona", axes: ["wdth"] });

const description =
  "Fullstack developer in Barcelona. AI products at TheEtailers, ticketing for clubs at bitllets.cat, and six apps on the App Store.";

export const metadata: Metadata = {
  metadataBase: new URL("https://joan-sole.com"),
  title: "Joan Solé, fullstack developer",
  description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Joan Solé, fullstack developer",
    description,
    url: "https://joan-sole.com",
    siteName: "Joan Solé",
    locale: "en_US",
    type: "website",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Joan Solé, fullstack developer: every commit as a block, green when it was built with AI" }],
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#dfe5e2",
};

// Runs before paint, so the pause switch holds between pages.
const boot = `try{if(localStorage.getItem("motion")==="off")document.documentElement.dataset.motion="off"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={mona.variable}>
      <body>
        <Script id="boot" strategy="beforeInteractive">
          {boot}
        </Script>
        {children}
      </body>
    </html>
  );
}
