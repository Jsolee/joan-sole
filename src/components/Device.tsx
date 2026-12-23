import type { Ref } from "react";
import css from "./phone.module.css";

// The phone itself: frame, buttons, island. What goes on the screen is up to the page.
export default function Device({ children, screen }: { children: React.ReactNode; screen?: Ref<HTMLDivElement> }) {
  return (
    <div className={css.phone}>
      <i className={css.btn} aria-hidden /><i className={css.btn} aria-hidden /><i className={css.btn} aria-hidden />
      <div ref={screen} className={css.screen}>{children}</div>
      <i className={css.island} aria-hidden />
    </div>
  );
}
