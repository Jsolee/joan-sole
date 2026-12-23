import type { Metadata } from "next";
import { Alegreya_Sans, Londrina_Solid } from "next/font/google";
import StyleTab from "@/components/StyleTab";
import Sheet from "./Sheet";

const display = Londrina_Solid({ subsets: ["latin"], weight: ["400", "900"], variable: "--display" });
const text = Alegreya_Sans({ subsets: ["latin"], weight: ["500", "800"], variable: "--text" });

export const metadata: Metadata = { title: "The auca of Joan Solé", robots: { index: false } };

export default function Page() {
  return (
    <div className={`${display.variable} ${text.variable}`}>
      <Sheet />
      <StyleTab here="/auca" />
    </div>
  );
}
