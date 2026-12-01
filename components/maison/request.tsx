"use client";
import Link from "next/link";
import { useState } from "react";
export function Appointment() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  return (
    <form
      className="v-form"
      onSubmit={async (e) => {
        e.preventDefault();
        if (busy) return;
        const form = e.currentTarget;
        const data = new FormData(form);
        setBusy(true);
        setStatus("");
        try {
          const response = await fetch("/api/inquiries", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(Object.fromEntries(data)),
          });
          const result = await response.json();
          setStatus(
            result.message ||
              result.error ||
              "Die Anfrage konnte nicht übermittelt werden.",
          );
          if (response.ok) form.reset();
        } catch {
          setStatus(
            "Die Verbindung ist unterbrochen. Bitte versuchen Sie es später erneut.",
          );
        } finally {
          setBusy(false);
        }
      }}
    >
      <div className="v-form-row">
        <label>
          Ihr Name
          <input
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={100}
            placeholder="Vor- und Nachname"
          />
        </label>
        <label>
          E-Mail-Adresse
          <input
            name="email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            placeholder="name@beispiel.ch"
          />
        </label>
      </div>
      <label>
        Ihr Anliegen
        <select name="topic" defaultValue="beratung">
          <option value="beratung">Persönliche Beratung</option>
          <option value="termin">Termin vormerken</option>
          <option value="newsletter">Interesse am Newsletter</option>
        </select>
      </label>
      <label>
        Ihre Nachricht
        <textarea
          name="message"
          required
          minLength={10}
          maxLength={2000}
          rows={3}
          placeholder="Worüber möchten Sie mit uns sprechen?"
        />
      </label>
      <label className="v-honeypot" aria-hidden="true">
        Bitte leer lassen
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <label className="v-consent">
        <input name="consent" type="checkbox" required value="yes" />
        <span>
          Ich habe die{" "}
          <Link href="/legal/datenschutz">Datenschutzhinweise</Link> gelesen und
          stimme der Verarbeitung meiner Angaben zur Bearbeitung dieser Anfrage
          zu.
        </span>
      </label>
      <button className="v-submit" disabled={busy} type="submit">
        {busy ? "Wird übermittelt …" : "Anfrage senden"}
        <span aria-hidden="true">↗</span>
      </button>
      <p className="v-small">
        Unverbindliche Anfrage. Ein Termin oder Newsletter-Abonnement entsteht
        erst nach persönlicher Bestätigung.
      </p>
      <p role="status" aria-live="polite" className="v-form-status">
        {status}
      </p>
    </form>
  );
}
