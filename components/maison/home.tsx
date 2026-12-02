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
          <p className="v-label">VELOR — KOLLEKTIONSENTWURF</p>
          <h1 id="hero-title">Obscur.</h1>
          <p>
            Dunkles Zifferblatt. Feine Indizes.
            <br />
            Der erste Uhrenentwurf von VELOR.
          </p>
          <a className="v-link" href="#kollektionen">
            Kollektion ansehen <span aria-hidden="true">↗</span>
          </a>
        </div>
        <div className="v-hero-bottom">
          <a href="#manufaktur">
            <span className="v-scroll-line" aria-hidden="true" />
            Weiter entdecken
          </a>
          <span>OBSCUR / DUNKLES ZIFFERBLATT</span>
          {hasVideo && !videoFailed ? (
            <button onClick={() => setPaused(!paused)} disabled={quiet}>
              {quiet || paused ? "Film fortsetzen" : "Film pausieren"}
            </button>
          ) : (
            <span>DESIGNVORSCHAU</span>
          )}
        </div>
      </section>
      <section className="v-philosophy v-wrap" id="manufaktur">
        <Reveal>
          <p className="v-label">DER ENTWURF</p>
          <h2>
            Eine Form.
            <br />
            Zwei Zifferblätter.
          </h2>
        </Reveal>
        <Reveal className="v-philosophy-copy">
          <p className="v-large-copy">
            Obscur und Clair verbinden ein rundes Gehäuse mit einem reduzierten
            Zifferblatt.
          </p>
          <p>
            Schmale Stundenindizes und zwei zentrale Zeiger bestimmen die
            Gestaltung. Die dunkle und die helle Variante setzen
            unterschiedliche Akzente.
          </p>
          <a href="#details" className="v-link">
            Gestaltung im Detail <span aria-hidden="true">→</span>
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
            <p className="v-label">3D-ANSICHT</p>
            <h2>Obscur im Detail.</h2>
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
            <span className="v-label">GEHÄUSE & ZIFFERBLATT</span>
            <p>
              Der Entwurf aus
              <br />
              verschiedenen Blickwinkeln.
            </p>
            <span className="v-small">Interaktive Entwurfsansicht</span>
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
            <p className="v-label">VELOR</p>
            <h2>Die Kollektion.</h2>
          </div>
          <p>
            Zwei Varianten des aktuellen Entwurfs.
            <br />
            Noch nicht im Verkauf.
          </p>
        </Reveal>
        <div className="v-collection-grid">
          {[
            {
              name: "Obscur",
              label: "DUNKLES ZIFFERBLATT",
              image: "/media/collection-dark.webp",
              description:
                "Dunkles Zifferblatt mit champagnerfarbenen Zeigern und Indizes.",
            },
            {
              name: "Clair",
              label: "HELLES ZIFFERBLATT",
              image: "/media/collection-light.webp",
              description:
                "Helles Zifferblatt mit feinen Indizes und dunklem Armband.",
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
                  <span className="v-small">Designstudie</span>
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
        <Reveal className="v-details-heading">
          <p className="v-label">GESTALTUNG</p>
          <h2>Die Details.</h2>
          <p>
            Gehäuse, Zifferblatt und Armband
            <br />
            des aktuellen Entwurfs.
          </p>
        </Reveal>
        <Reveal className="v-specification">
          <dl>
            <div>
              <dt>Zifferblatt</dt>
              <dd>
                Zwölf Stundenindizes, eine umlaufende Minutenskala und zwei
                zentrale Zeiger.
              </dd>
            </div>
            <div>
              <dt>Gehäuse</dt>
              <dd>Runde Kontur mit schmaler Lünette und seitlicher Krone.</dd>
            </div>
            <div>
              <dt>Armband</dt>
              <dd>Dunkle Ausführung mit geradem Ansatz am Gehäuse.</dd>
            </div>
          </dl>
          <p className="v-small">
            Die Abbildungen zeigen Designstudien. Technische Spezifikationen
            werden mit den finalen Modellen veröffentlicht.
          </p>
        </Reveal>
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
          <p className="v-label">JOURNAL</p>
          <h2>Über Uhrengestaltung.</h2>
          <p>
            Wie verändern Indizes die Lesbarkeit? Was unterscheidet polierte von
            gebürsteten Oberflächen? Im Journal betrachten wir einzelne Elemente
            einer Uhr.
          </p>
          <Link className="v-link" href="/journal">
            Beiträge lesen <span aria-hidden="true">↗</span>
          </Link>
          <p className="v-small">Redaktionelle Vorschau</p>
        </Reveal>
      </section>
      <section className="v-appointment v-wrap" id="boutique">
        <Reveal>
          <p className="v-label">KONTAKT</p>
          <h2>Ihre Anfrage.</h2>
          <p>
            Sie möchten mehr über einen Entwurf erfahren? Schreiben Sie uns.
          </p>
          <div className="v-location">
            <span className="v-label">PERSÖNLICHE BERATUNG</span>
            <p>Ein Boutique-Standort steht noch nicht fest.</p>
          </div>
        </Reveal>
        <Appointment />
      </section>
    </>
  );
}
