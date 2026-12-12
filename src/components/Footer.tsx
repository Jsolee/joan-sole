import Link from "next/link";
import MotionToggle from "./MotionToggle";
import Wordmark from "./Wordmark";
import { site } from "@/content";

export default function Footer() {
  return (
    <footer className="foot dark">
      <div className="fcols g">
        <div>
          <p>Built in Barcelona, where every pass on this page opens the real thing</p>
        </div>
        <div>
          <h3>Menu</h3>
          <ul>
            <li>
              <Link href="/#work">Work</Link>
            </li>
            <li>
              <Link href="/#apps">Apps</Link>
            </li>
            <li>
              <Link href="/#how">How I work</Link>
            </li>
            <li>
              <Link href="/#kit" translate="no">
                jsolee-kit
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3>Elsewhere</h3>
          <ul>
            <li>
              <a href={site.github}>GitHub</a>
            </li>
            <li>
              <a href={site.linkedin}>LinkedIn</a>
            </li>
            <li>
              <a href={site.cv}>CV (PDF)</a>
            </li>
          </ul>
        </div>
      </div>
      <Wordmark />
      <div className="legal g">
        <span>© 2026 Joan Solé</span>
        <MotionToggle />
        <span>Set in Anybody</span>
      </div>
    </footer>
  );
}
