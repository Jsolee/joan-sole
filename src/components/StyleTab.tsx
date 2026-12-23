import Link from "next/link";
import css from "./StyleTab.module.css";

// Only for choosing: a tab on the edge to jump between the four directions. Goes away with the ones not picked.
const styles = [["/ciutat", "1 La ciutat"], ["/mobil", "2 El mòbil"], ["/auca", "3 L’auca"], ["/cara", "4 La cara"], ["/estils", "Compara’ls"], ["/", "La web d’ara"]];

export default function StyleTab({ here }: { here: string }) {
  return (
    <details className={css.tab} lang="ca">
      <summary>Estils</summary>
      <nav aria-label="Estils">{styles.map(([h, t]) => <Link key={h} href={h} aria-current={h === here ? "page" : undefined}>{t}</Link>)}</nav>
    </details>
  );
}
