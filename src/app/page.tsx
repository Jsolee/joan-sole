import Kit from "@/components/Kit";
import Laptop from "@/components/Laptop";
import Phone from "@/components/Phone";
import { Do, End, How, Numbers } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <a className="skip" href="#web">Skip the phone</a>
      <main>
        <Phone />
        <Laptop />
        <Kit />
        <Do />
        <How />
        <Numbers />
        <End />
      </main>
    </>
  );
}
