<template>
  <div class="legal">
    <article class="legal-card">
      <h1>Datenschutzerklärung</h1>

      <h2>1. Überblick &amp; Grundsatz</h2>
      <p>
        Der Schutz Ihrer personenbezogenen Daten ist mir wichtig. Diese Website dient als
        persönliches Entwickler-Portfolio und Bewerbungsunterlage. Es werden weder
        Analyse-/Tracking-Dienste (wie Google Analytics) noch Marketing-Cookies oder externe
        Font-CDNs eingesetzt.
      </p>

      <h2>2. Verantwortlicher</h2>
      <p>
        Dominik Dörrier<br>
        Lothringerstraße 41<br>
        42107 Wuppertal, Deutschland<br>
        E-Mail: <a href="mailto:mail@dominik-webdeveloper.com">mail@dominik-webdeveloper.com</a><br>
        Telefon: <a href="tel:015252813804">01525 281 38 04</a>
      </p>

      <h2>3. Hosting &amp; Server-Logfiles</h2>
      <p>
        Beim Aufruf dieser Website erhebt und speichert der Hosting-Provider automatisch
        technische Zugriffsdaten in sogenannten Server-Logfiles (z. B. IP-Adresse, Datum und
        Uhrzeit des Zugriffs, aufgerufene URL, Browsertyp und Betriebssystem). Diese Verarbeitung
        erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO zur Sicherstellung eines
        störungsfreien und sicheren Betriebs der Website.
      </p>

      <h2>4. Lokale Browser-Speicherung (localStorage) &amp; Schriftarten</h2>
      <p>
        Zur Speicherung Ihrer Darstellungs-Einstellungen (gewähltes Farbschema, Sprache DE/EN
        sowie Sichtbarkeit des Hintergrund-Sternenfelds) nutzt die Website ausschließlich den
        lokalen Speicher Ihres Browsers (<code>localStorage</code>). Diese Informationen werden
        nicht an Server übertragen und dienen keinem Tracking. Alle eingesetzten Schriftarten
        (Space Grotesk, Inter, Space Mono) sind lokal eingebunden, sodass beim Laden keine
        Verbindung zu externen Schriftarten-Servern aufgebaut wird.
      </p>

      <h2>5. Kontaktaufnahme per E-Mail</h2>
      <p>
        Wenn Sie per E-Mail Kontakt aufnehmen, werden Ihre angegebenen Kontaktdaten und Ihre
        Nachricht zur Bearbeitung der Anfrage gespeichert (Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO).
        Eine Weitergabe an Dritte erfolgt nicht ohne Ihre Einwilligung.
      </p>

      <h2>6. Ihre Rechte nach der DSGVO</h2>
      <ul>
        <li>Recht auf Auskunft über gespeicherte Daten (Art. 15 DSGVO)</li>
        <li>Recht auf Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
        <li>Recht auf Löschung („Recht auf Vergessenwerden“, Art. 17 DSGVO)</li>
        <li>Recht auf Einschränkung der Verarbeitung (Art. 18 DSGVO)</li>
        <li>Recht auf Datenübertragbarkeit (Art. 20 DSGVO)</li>
        <li>Recht auf Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
        <li>Recht auf Beschwerde bei einer Datenschutz-Aufsichtsbehörde (Art. 77 DSGVO)</li>
      </ul>

      <h2>7. Zuständige Aufsichtsbehörde (Nordrhein-Westfalen)</h2>
      <p>
        Landesbeauftragte für Datenschutz und Informationsfreiheit Nordrhein-Westfalen (LDI NRW)<br>
        Kavalleriestraße 2–4, 40213 Düsseldorf<br>
        E-Mail: <a href="mailto:poststelle@ldi.nrw.de">poststelle@ldi.nrw.de</a><br>
        Website: <a href="https://www.ldi.nrw.de/" rel="noopener" target="_blank">https://www.ldi.nrw.de/</a>
      </p>

      <router-link class="back" to="/">← Zurück zur Startseite</router-link>
    </article>
  </div>
</template>

<script setup lang="ts">
  // Datenschutzerklärung
</script>

<style scoped>
.legal {
  min-height: 100vh;
  display: flex;
  justify-content: center;
  padding: 120px 24px 80px;
}
.legal-card {
  width: 100%;
  max-width: 820px;
  background: var(--panel);
  border: 1px solid var(--hairline);
  border-radius: 16px;
  padding: 40px;
  box-shadow: var(--shadow-card);
  backdrop-filter: blur(14px);
}
.legal-card h1 {
  font-family: var(--font-display, sans-serif);
  font-size: 2rem;
  margin-bottom: 1.5rem;
}
.legal-card h2 {
  font-family: var(--font-display, sans-serif);
  font-size: 1.18rem;
  margin: 1.9rem 0 0.55rem;
  color: var(--ink);
}
.legal-card p,
.legal-card li {
  color: var(--ink-dim);
  line-height: 1.75;
  margin-bottom: 0.6rem;
}
.legal-card ul {
  padding-left: 1.4rem;
  margin-bottom: 0.8rem;
}
.legal-card code {
  font-family: var(--font-mono);
  font-size: 0.86em;
  color: var(--aurora-teal);
}
.legal-card a {
  color: var(--signal);
  word-break: break-word;
}
.legal-card .back {
  display: inline-block;
  margin-top: 2rem;
  font-family: var(--font-mono, monospace);
  font-size: 0.8rem;
  letter-spacing: 0.08em;
  text-decoration: none;
  color: var(--signal);
}
.legal-card .back:hover { text-decoration: underline; }
</style>
