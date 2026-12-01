"use client";
import Image from "next/image";
import Link from "next/link";
import dynamic from "next/dynamic";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { useQuiet } from "./shell";
import { Appointment } from "./request";
const WatchScene = dynamic(() => import("./watch-scene"), { ssr: false });
const ease = [0.22, 1, 0.36, 1] as const;
export function Reveal({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const quiet = useQuiet();
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -30px 0px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={false}
      animate={{ opacity: quiet || seen ? 1 : 0, y: quiet || seen ? 0 : 24 }}
      transition={{ duration: quiet ? 0 : 1, ease }}
    >
      {children}
    </motion.div>
  );
}
export function Home({ hasVideo }: { hasVideo: boolean }) {
  const quiet = useQuiet();
  const video = useRef<HTMLVideoElement>(null);
  const [paused, setPaused] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const showcase = useRef<HTMLElement>(null);
  const visible = useInView(showcase, { margin: "200px" });
  const [capable, setCapable] = useState(false);
  const { scrollYProgress } = useScroll({
    target: showcase,
    offset: ["start end", "end start"],
  });
  const lineScale = useTransform(scrollYProgress, [0.15, 0.75], [0, 1]);
  useEffect(() => {
    const nav = navigator as Navigator & {
      deviceMemory?: number;
      connection?: { saveData?: boolean };
    };
    setCapable(
      (nav.deviceMemory ?? 8) >= 4 &&
        (nav.hardwareConcurrency ?? 4) >= 4 &&
        !nav.connection?.saveData,
    );
  }, []);
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    if (quiet || paused) v.pause();
    else v.play().catch(() => setPaused(true));
  }, [quiet, paused]);
  return (
    <>
      <section className="v-hero" aria-labelledby="hero-title">
        <Image
          className="v-hero-poster"
          src="/media/watch-poster.webp"
          alt="Eigene Uhrenstudie mit dunklem Zifferblatt, feinen Indizes und champagnerfarbenem Gehäuse"
          fill
          priority
          sizes="100vw"
        />
        {hasVideo && !videoFailed && !quiet && (
          <video
            ref={video}
            className="v-hero-video"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster="/media/watch-poster.webp"
            aria-hidden="true"
            onError={() => setVideoFailed(true)}
            src="/media/hero.mp4"
          />
        )}
        <div className="v-hero-shade" />
        <div className="v-hero-copy">
          <p className="v-label">DIE KUNST DES WESENTLICHEN</p>
          <h1 id="hero-title">
            <span>Zeit bleibt.</span>
            <em>Das Wesentliche auch.</em>
          </h1>
          <p>
            Eine neue Perspektive auf die Uhr.
            <br />
            Geschaffen als Ausdruck Ihrer Zeit.
          </p>
          <a className="v-link" href="#kollektionen">
            Die Kollektionen entdecken <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="v-hero-bottom">
          <a href="#manufaktur">
            <span className="v-scroll-line" aria-hidden="true" />
            Weiter entdecken
          </a>
          <span>STUDIE 01 · FORM IN RUHE</span>
          {hasVideo && !videoFailed ? (
            <button onClick={() => setPaused(!paused)} disabled={quiet}>
              {quiet || paused ? "Film fortsetzen" : "Film pausieren"}
            </button>
          ) : (
            <span>VISUELLE STUDIE · FILM FOLGT</span>
          )}
        </div>
      </section>
      <section className="v-philosophy v-wrap" id="manufaktur">
        <Reveal>
          <p className="v-label">01 / UNSERE PHILOSOPHIE</p>
          <h2>
            Nicht mehr.
            <br />
            <em>Mehr Bedeutung.</em>
          </h2>
        </Reveal>
        <Reveal className="v-philosophy-copy">
          <p className="v-large-copy">
            Eine Uhr misst Zeit.
            <br />
            Was sie uns bedeutet,
            <br />
            geht weit darüber hinaus.
          </p>
          <p>
            Eine klare Linie. Die Balance eines Gehäuses. Licht, das über eine
            Oberfläche wandert. VELOR beginnt mit der Frage, was bleibt, wenn
            man alles Überflüssige weglässt.
          </p>
          <a href="#atelier" className="v-link">
            Die Idee unserer Maison <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
      </section>
      <section
        className={"v-showcase" + (quiet ? " is-static" : "")}
        id="zeitmesser"
        ref={showcase}
      >
        <div className="v-showcase-sticky">
          <div className="v-showcase-title">
            <p className="v-label">02 / DIE FORM DER ZEIT</p>
            <h2>
              In jedem Winkel.
              <br />
              <em>Ein Gedanke.</em>
            </h2>
          </div>
          <div className="v-watch-stage">
            <Image
              src="/media/watch-detail.webp"
              alt="Uhrenentwurf mit Metallgehäuse und feinen Stundenindizes"
              fill
              sizes="(max-width: 700px) 100vw, 65vw"
            />
            {visible && capable && !quiet && (
              <WatchScene progress={scrollYProgress} />
            )}
          </div>
          <div className="v-showcase-note">
            <span className="v-label">STUDIE 01</span>
            <p>
              Klare Proportionen.
              <br />
              Ein leiser Charakter.
            </p>
            <span className="v-small">
              Prozedurales 3D-Modell · Designplatzhalter
            </span>
          </div>
          <motion.div
            className="v-showcase-line"
            style={{ scaleX: quiet ? 1 : lineScale }}
          />
        </div>
      </section>
      <section className="v-collections v-wrap" id="kollektionen">
        <Reveal className="v-section-heading">
          <div>
            <p className="v-label">03 / KOLLEKTIONSSTUDIEN</p>
            <h2>
              Zwei Ausdrücke.
              <br />
              <em>Eine Haltung.</em>
            </h2>
          </div>
          <p>
            Entwürfe zwischen Licht und Schatten.
            <br />
            Ein erster Blick auf unsere Formensprache.
          </p>
        </Reveal>
        <div className="v-collection-grid">
          {[
            {
              name: "Obscur",
              label: "01 / DIE TIEFE",
              image: "/media/collection-dark.webp",
              description:
                "Dunkle Flächen. Präzise Konturen. Eine Studie in Zurückhaltung.",
            },
            {
              name: "Clair",
              label: "02 / DAS LICHT",
              image: "/media/collection-light.webp",
              description:
                "Helle Nuancen. Warme Reflexe. Eine Studie in Leichtigkeit.",
            },
          ].map((c) => (
            <article key={c.name} className="v-collection">
              <div className="v-collection-image">
                <Image
                  src={c.image}
                  alt={
                    c.name +
                    " – eigenständiger Uhrenentwurf, kein verkäufliches Produkt"
                  }
                  fill
                  sizes="(max-width: 700px) 100vw, 50vw"
                />
                <span className="v-label">{c.label}</span>
              </div>
              <div className="v-collection-copy">
                <div>
                  <h3>{c.name}</h3>
                  <p>{c.description}</p>
                  <span className="v-small">
                    Kollektionsplatzhalter · nicht im Verkauf
                  </span>
                </div>
                <a
                  href="#boutique"
                  className="v-round-link"
                  aria-label={c.name + " im Gespräch entdecken"}
                >
                  ↗
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="v-details v-wrap" id="details">
        <Reveal>
          <p className="v-label">04 / PRÄZISION IM DETAIL</p>
          <h2>
            Die Schönheit liegt
            <br />
            <em>im Zusammenspiel.</em>
          </h2>
        </Reveal>
        <div className="v-detail-grid">
          {[
            [
              "01",
              "Das Werk",
              "Ein ruhiger Takt. Die mechanische Bewegung steht im Mittelpunkt unserer gestalterischen Studie.",
            ],
            [
              "02",
              "Das Material",
              "Gebürstete und polierte Flächen lassen Licht unterschiedlich wirken. Kontraste, die sich erst im Detail zeigen.",
            ],
            [
              "03",
              "Der Anspruch",
              "Proportion, Lesbarkeit und Haptik bilden eine Einheit. Technische Daten und Zertifizierungen sind noch offen.",
            ],
          ].map(([number, title, text]) => (
            <Reveal key={number}>
              <span className="v-detail-number">{number}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </Reveal>
          ))}
        </div>
        <p className="v-small">
          Konzeptbeschreibung. Keine bestätigten Material-, Herkunfts- oder
          Leistungsangaben.
        </p>
      </section>
      <section className="v-atelier" id="atelier">
        <div className="v-atelier-image">
          <Image
            src="/media/atelier-detail.webp"
            alt="Grafische Nahstudie von Zifferblatt, Zeigern und gebürstetem Metall"
            fill
            sizes="(max-width: 700px) 100vw, 55vw"
          />
        </div>
        <Reveal className="v-atelier-copy">
          <p className="v-label">DIE MAISON / ATELIER & JOURNAL</p>
          <h2>
            Raum für
            <br />
            <em>das Bleibende.</em>
          </h2>
          <p>
            Handwerk beginnt mit Aufmerksamkeit. Unser digitales Atelier
            versammelt Gedanken zu Form, Material und der Beziehung zwischen
            Mensch und Zeit.
          </p>
          <Link className="v-link" href="/journal">
            Das Journal öffnen <span aria-hidden="true">↗</span>
          </Link>
          <p className="v-small">
            Redaktioneller Entwurf. Ein reales Atelier oder Museum ist noch
            nicht hinterlegt.
          </p>
        </Reveal>
      </section>
      <section className="v-appointment v-wrap" id="boutique">
        <Reveal>
          <p className="v-label">05 / EIN PERSÖNLICHER MOMENT</p>
          <h2>
            Wir nehmen uns
            <br />
            <em>Zeit für Sie.</em>
          </h2>
          <p>
            Für Ihre Fragen, Ihre Perspektive und ein Gespräch über das, was
            Ihnen wichtig ist.
          </p>
          <div className="v-location">
            <span className="v-label">BOUTIQUE & BERATUNG</span>
            <p>
              Standort und Öffnungszeiten folgen.
              <br />
              Derzeit ist keine Boutique hinterlegt.
            </p>
          </div>
        </Reveal>
        <Appointment />
      </section>
    </>
  );
}
