import type { Metadata } from "next";
import { Sofia_Sans, Sofia_Sans_Extra_Condensed } from "next/font/google";
import StyleTab from "@/components/StyleTab";
import City from "./City";

const text = Sofia_Sans({ subsets: ["latin"], variable: "--text" });
const display = Sofia_Sans_Extra_Condensed({ subsets: ["latin"], variable: "--display" });

export const metadata: Metadata = { title: "Joan Solé, a day in the city", robots: { index: false } };

export default function Page() {
  return (
    <div className={`${text.variable} ${display.variable}`}>
      <City />
      <StyleTab here="/ciutat" />
    </div>
  );
}
