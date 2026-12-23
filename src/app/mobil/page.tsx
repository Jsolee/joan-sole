import type { Metadata } from "next";
import { Mona_Sans } from "next/font/google";
import StyleTab from "@/components/StyleTab";
import Phone from "./Phone";

const mona = Mona_Sans({ subsets: ["latin"], variable: "--mona", axes: ["wdth"] });

export const metadata: Metadata = { title: "Joan Solé, on a phone you can use", robots: { index: false } };

export default function Page() {
  return (
    <div className={mona.variable}>
      <Phone />
      <StyleTab here="/mobil" />
    </div>
  );
}
