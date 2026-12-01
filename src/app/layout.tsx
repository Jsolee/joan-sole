import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

const description =
  "Fullstack developer in Barcelona. I build generative AI products at TheEtailers with Next.js and Postgres.";

export const metadata: Metadata = {
  metadataBase: new URL("https://joan-sole.com"),
  title: "Joan Solé · Fullstack developer",
  description,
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
  themeColor: "#f3f0e8",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${archivo.variable} antialiased`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var d=document.documentElement;if(localStorage.getItem("motion")==="off")d.dataset.motion="off";var p=new URLSearchParams(location.search).get("palette");if(p)d.dataset.palette=p}catch(e){}`,
          }}
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
