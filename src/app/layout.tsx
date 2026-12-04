import type { Metadata, Viewport } from "next";
import { Anybody } from "next/font/google";
import Script from "next/script";
import "./globals.css";

const anybody = Anybody({
  variable: "--font-anybody",
  subsets: ["latin"],
  axes: ["wdth"],
});

const description =
  "Fullstack developer in Barcelona. AI products at TheEtailers, ticketing for clubs at bitllets.cat, and apps of my own on the App Store.";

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
    locale: "en",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#0b0d17",
};

// Runs before paint: restores the motion switch and skips the loader on repeat visits.
const boot = `try{var d=document.documentElement;if(localStorage.getItem("motion")==="off")d.dataset.motion="off";if(sessionStorage.getItem("seen")||matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.seen="1"}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${anybody.variable} antialiased`}>
      <body>
        <Script id="boot" strategy="beforeInteractive">
          {boot}
        </Script>
        {children}
      </body>
    </html>
  );
}
