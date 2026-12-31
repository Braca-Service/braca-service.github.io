// What people ask before they come by: how long, how much, how to pay.
const durations = [
  ["Schlüssel nachmachen", "wenige Minuten"],
  ["Kleine Schuhreparaturen", "30–60 Minuten"],
  ["Stempel", "24 Stunden"],
  ["Schuhe besohlen", "1–3 Werktage"],
];

const TrustSection = () => (
  <section className="py-14 sm:py-20">
    <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-x-[min(3.5rem,4.5vw)]">
      <div className="lg:col-span-6">
        <h2 className="h-section">So lange dauert es meistens</h2>
        <dl className="mt-6 border-t border-rule sm:text-[1.1875rem]">
          {durations.map(([work, time]) => (
            <div key={work} className="flex flex-wrap justify-between gap-x-4 border-b border-rule py-3.5">
              <dt>{work}</dt>
              <dd className="ml-auto text-right font-bold text-ink">{time}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="space-y-7 lg:col-span-5 lg:col-start-8">
        <div>
          <h3 className="h-item">Was kostet ein Autoschlüssel?</h3>
          <p className="mt-1.5">
            Das hängt vom Modell ab. Mit Marke, Modell und Jahrgang sagen wir Ihnen den Preis am Telefon.
          </p>
        </div>
        <div>
          <h3 className="h-item">Bezahlen mit TWINT oder bar</h3>
          <p className="mt-1.5">Kartenzahlung ist derzeit nicht möglich.</p>
        </div>
        <div>
          <h3 className="h-item">Sicherheitsschlüssel</h3>
          <p className="mt-1.5">Wir sind verifizierter Partner von dormakaba, Sea, EVVA, Abus und VOX.</p>
        </div>
        <div>
          <h3 className="h-item">Ausgesperrt?</h3>
          <p className="mt-1.5">Wir öffnen Türen im Notfall. Einen 24/7-Notdienst bieten wir nicht an.</p>
        </div>
      </div>
    </div>
  </section>
);

export default TrustSection;
