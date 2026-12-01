"use client";
import Link from "next/link";
import { createContext, useContext, useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";
const MotionPreference = createContext(true);
export const useQuiet = () => useContext(MotionPreference);
const destinations = [
  ["Kollektionen", "/#kollektionen", "Studien über Form und Licht"],
  ["Uhrmacherkunst", "/#manufaktur", "Der Wert eines Details"],
  ["Die Maison", "/#atelier", "Unsere Idee von Zeit"],
  ["Service & Beratung", "/#boutique", "Ein persönliches Gespräch"],
  ["Journal", "/journal", "Gedanken aus dem Atelier"],
];
export function MaisonShell({ children }: { children: React.ReactNode }) {
  const systemQuiet = useReducedMotion();
  const [quiet, setQuiet] = useState(false);
  const [contrast, setContrast] = useState(false);
  const [ready, setReady] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [query, setQuery] = useState("");
  const [panel, setPanel] = useState<"menu" | "search" | "language" | null>(
    null,
  );
  const dialog = useRef<HTMLDialogElement>(null);
  const reduced = !ready || !!systemQuiet || quiet;
  useEffect(() => {
    try {
      setQuiet(localStorage.getItem("velor-quiet") === "true");
      setContrast(localStorage.getItem("velor-contrast") === "true");
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem("velor-quiet", String(quiet));
      localStorage.setItem("velor-contrast", String(contrast));
    } catch {}
  }, [quiet, contrast, ready]);
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40);
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  useEffect(() => {
    if (!panel) return;
    const el = dialog.current;
    el?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      el?.close();
      document.body.style.overflow = previous;
    };
  }, [panel]);
  useEffect(() => {
    if (reduced || panel) return;
    let disposed = false;
    let cleanup = () => {};
    import("lenis").then(({ default: Lenis }) => {
      if (disposed) return;
      const lenis = new Lenis({
        duration: 1.15,
        anchors: true,
        smoothWheel: true,
        autoRaf: true,
      });
      cleanup = () => lenis.destroy();
    });
    return () => {
      disposed = true;
      cleanup();
    };
  }, [reduced, panel]);
  const results = destinations.filter(([name, , description]) =>
    (name + description)
      .toLocaleLowerCase("de")
      .includes(query.toLocaleLowerCase("de")),
  );
  return (
    <MotionPreference.Provider value={reduced}>
      <div
        className={
          "maison" +
          (reduced ? " quiet" : "") +
          (contrast ? " high-contrast" : "")
        }
      >
        <a className="v-skip" href="#main">
          Zum Inhalt wechseln
        </a>
        <header className={"v-header" + (scrolled ? " is-scrolled" : "")}>
          <button
            className="v-menu-button"
            onClick={() => setPanel("menu")}
            aria-haspopup="dialog"
            aria-expanded={panel === "menu"}
          >
            <span aria-hidden="true" className="v-menu-lines" />
            Menü
          </button>
          <Link href="/" className="v-wordmark" aria-label="VELOR — Startseite">
            VELOR<span>ZEITKULTUR</span>
          </Link>
          <nav className="v-header-tools" aria-label="Service">
            <button
              onClick={() => setPanel("search")}
              aria-label="Suche öffnen"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="10" cy="10" r="6.5" />
                <path d="m15 15 5 5" />
              </svg>
            </button>
            <Link href="/#boutique" className="v-boutique-link">
              Boutique
            </Link>
            <button
              onClick={() => setPanel("language")}
              aria-label="Sprache wählen"
            >
              DE
            </button>
          </nav>
        </header>
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer className="v-footer">
          <div className="v-footer-top">
            <div>
              <p className="v-label">IN VERBINDUNG BLEIBEN</p>
              <h2>
                Zeit für <em>Neuigkeiten.</em>
              </h2>
              <p>Notizen zu Form, Material und Uhrmacherkunst.</p>
              <Link className="v-link" href="/#boutique">
                Newsletter vormerken <span aria-hidden="true">↗</span>
              </Link>
            </div>
            <Link href="/" className="v-footer-mark">
              VELOR<span>ZEITKULTUR</span>
            </Link>
          </div>
          <nav className="v-footer-nav" aria-label="Fußnavigation">
            {destinations.map(([name, href]) => (
              <Link key={name} href={href}>
                {name}
              </Link>
            ))}
          </nav>
          <div className="v-access">
            <button
              aria-pressed={quiet || !!systemQuiet}
              onClick={() => setQuiet(!quiet)}
              disabled={!!systemQuiet}
            >
              Bewegung reduzieren: {reduced ? "Ein" : "Aus"}
            </button>
            <button
              aria-pressed={contrast}
              onClick={() => setContrast(!contrast)}
            >
              Hoher Kontrast: {contrast ? "Ein" : "Aus"}
            </button>
            <button onClick={() => setPanel("language")}>
              Deutsch / Schweiz
            </button>
          </div>
          <div className="v-footer-bottom">
            <span>© {new Date().getFullYear()} VELOR · Markenentwurf</span>
            <div>
              <Link href="/legal/impressum">Impressum</Link>
              <Link href="/legal/datenschutz">Datenschutz</Link>
              <Link href="/admin">Administration</Link>
            </div>
          </div>
        </footer>
        {panel && (
          <dialog
            ref={dialog}
            className="v-dialog"
            aria-labelledby="v-dialog-title"
            onCancel={() => setPanel(null)}
            onClick={(e) => {
              if (e.target === e.currentTarget) setPanel(null);
            }}
          >
            <div className="v-dialog-inner">
              <button
                className="v-dialog-close"
                onClick={() => setPanel(null)}
                aria-label="Dialog schließen"
              >
                Schließen <span aria-hidden="true">×</span>
              </button>
              <p className="v-label">VELOR · ZEITKULTUR</p>
              <h2 id="v-dialog-title">
                {panel === "menu"
                  ? "Die Welt von VELOR."
                  : panel === "search"
                    ? "Was möchten Sie entdecken?"
                    : "Ihre Sprache."}
              </h2>
              {panel === "language" ? (
                <>
                  <p>
                    Diese Vorschau ist auf Deutsch verfügbar. Weitere Sprachen
                    folgen.
                  </p>
                  <button className="v-link" onClick={() => setPanel(null)}>
                    Deutsch · Schweiz <span>✓</span>
                  </button>
                </>
              ) : (
                <>
                  {panel === "search" && (
                    <label className="v-search-label">
                      Website durchsuchen
                      <input
                        autoFocus
                        type="search"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Zum Beispiel: Kollektionen"
                      />
                    </label>
                  )}
                  <nav
                    aria-label={
                      panel === "menu" ? "Hauptnavigation" : "Suchergebnisse"
                    }
                    className="v-mega"
                  >
                    {(panel === "search" ? results : destinations).map(
                      ([name, href, description], i) => (
                        <Link
                          key={name}
                          href={href}
                          onClick={() => setPanel(null)}
                        >
                          <span className="v-label">0{i + 1}</span>
                          <div>
                            <strong>{name}</strong>
                            <p>{description}</p>
                          </div>
                          <span aria-hidden="true">↗</span>
                        </Link>
                      ),
                    )}
                  </nav>
                  {panel === "search" && !results.length && (
                    <p role="status">Keine passenden Themen gefunden.</p>
                  )}
                </>
              )}
            </div>
          </dialog>
        )}
      </div>
    </MotionPreference.Provider>
  );
}
