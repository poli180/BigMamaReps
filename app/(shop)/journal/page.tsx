import Link from "next/link";
export const metadata = { title: "Journal" };
export default function Journal() {
  return (
    <article className="v-journal v-wrap">
      <p className="v-label">DAS JOURNAL / REDAKTIONELLER ENTWURF</p>
      <h1>
        Über das,
        <br />
        <em>was bleibt.</em>
      </h1>
      <p className="v-large-copy">
        Drei Gedanken aus unserem digitalen Atelier.
      </p>
      {[
        [
          "01",
          "Die Linie",
          "Eine Kontur gibt Orientierung. Bei einer Uhr verbindet sie das Gehäuse mit dem Zifferblatt, den Zeiger mit dem Index. Erst wenn diese Beziehungen stimmen, entsteht Ruhe.",
        ],
        [
          "02",
          "Das Licht",
          "Gebürstetes Metall streut das Licht. Eine polierte Kante bündelt es. Zwischen beiden liegt ein Spiel mit der Wahrnehmung, das sich mit jeder Bewegung verändert.",
        ],
        [
          "03",
          "Die Zeit",
          "Ein Zeitmesser ist ein Gegenstand, den wir mit uns tragen. Seine Bedeutung entsteht auch durch die Momente, die wir mit ihm verbinden.",
        ],
      ].map(([n, t, p]) => (
        <section key={n}>
          <p className="v-label">NOTIZ {n}</p>
          <h2>{t}</h2>
          <p>{p}</p>
        </section>
      ))}
      <Link href="/#atelier" className="v-link">
        Zur Maison <span>↗</span>
      </Link>
    </article>
  );
}
