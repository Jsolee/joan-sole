import type { Metadata } from "next";
import { Albert_Sans, Gloock } from "next/font/google";
import StyleTab from "@/components/StyleTab";
import Studio from "./Studio";

const display = Gloock({ subsets: ["latin"], weight: "400", variable: "--display" });
const text = Albert_Sans({ subsets: ["latin"], variable: "--text" });

export const metadata: Metadata = { title: "Joan Solé, fullstack developer", robots: { index: false } };

export default function Page() {
  return (
    <div className={`${display.variable} ${text.variable}`}>
      <Studio />
      <StyleTab here="/cara" />
    </div>
  );
}
