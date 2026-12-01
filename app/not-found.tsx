import Link from "next/link";
export default function NotFound() {
  return (
    <main className="empty">
      <h1>Diese Seite ist nicht verfügbar.</h1>
      <p>Entdecken Sie die Welt von VELOR.</p>
      <Link href="/" className="btn">
        Zur Startseite
      </Link>
    </main>
  );
}
