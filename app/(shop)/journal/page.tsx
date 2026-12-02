import Link from "next/link";
export const metadata = { title: "Journal" };
export default function Journal() {
  return (
    <article className="v-journal v-wrap">
      <p className="v-label">JOURNAL / REDAKTIONELLE VORSCHAU</p>
      <h1>Uhrengestaltung.</h1>
      <p className="v-large-copy">
        Ein Blick auf Zifferblatt, Gehäuse und Oberflächen.
      </p>
      {[
        [
          "Das Zifferblatt",
          "Stundenindizes helfen, die Zeigerstellung schnell abzulesen. Ihre Länge, Breite und Position bestimmen, wie das Zifferblatt wirkt. Eine zurückhaltende Beschriftung lässt mehr Raum für die Zeiger und die Minutenskala.",
        ],
        [
          "Die Oberfläche",
          "Poliertes Metall reflektiert das Licht gerichtet. Gebürstete Flächen streuen es entlang ihrer feinen Rillen. Der Wechsel zwischen beiden Bearbeitungen kann Kanten und Übergänge eines Gehäuses betonen.",
        ],
        [
          "Die Proportionen",
          "Der Durchmesser allein beschreibt eine Uhr nur unvollständig. Auch Gehäusehöhe, Bandanstöße und die Breite der Lünette beeinflussen, wie sie am Handgelenk sitzt und aussieht.",
        ],
      ].map(([title, text]) => (
        <section key={title}>
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
      <Link href="/#kollektionen" className="v-link">
        Zur Kollektion <span aria-hidden="true">→</span>
      </Link>
    </article>
  );
}
