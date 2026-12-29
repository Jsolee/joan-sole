import Hero from "@/components/Hero";
import Kit from "@/components/Kit";
import { Been, Do, End, How, Numbers } from "@/components/Sections";
import { Street, StreetTwo } from "@/components/Work";

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">Skip to the work</a>
      <main>
        <Hero />
        <Street />
        <Kit />
        <StreetTwo />
        <Do />
        <How />
        <Numbers />
        <Been />
        <End />
      </main>
    </>
  );
}
