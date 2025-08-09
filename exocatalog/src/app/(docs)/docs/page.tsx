export default function DocsPage() {
  return (
    <div className="prose prose-slate mx-auto max-w-3xl px-4 py-8">
      <h1>ExoCatalog documentation</h1>
      <h2>Data source</h2>
      <p>Primary: NASA Exoplanet Archive, Planetary Systems (ps) table via TAP API (<a href="https://exoplanetarchive.ipac.caltech.edu/" target="_blank" rel="noreferrer">exoplanetarchive.ipac.caltech.edu</a>).</p>
      <h2>Schema</h2>
      <ul>
        <li><code>Planet</code>: name, host star, discovery data, physical/orbital params, derived fields (<code>analog</code>, <code>inHabitableZone</code>).</li>
        <li>Host star: <code>st_teff</code>, <code>st_rad</code>, <code>st_mass</code>, <code>st_lum</code>, <code>st_spectype</code>, etc.</li>
      </ul>
      <h2>API endpoints</h2>
      <ul>
        <li><code>/api/planets</code>: returns cached normalized dataset if available, else live TAP. JSON includes <code>citation</code>.</li>
        <li><code>/api/search</code>: proxies to TAP with ADQL; supports <code>q</code>, radius/period/year ranges. Client filters add HZ and analog.</li>
      </ul>
      <h2>Habitable zone</h2>
      <p>We approximate the stellar HZ using luminosity L in solar units: inner ≈ 0.95·√L AU, outer ≈ 1.67·√L AU (Kasting/Kopparapu conservative bounds). If <code>st_lum</code> is unavailable, we estimate L from <code>st_rad</code> and <code>st_teff</code> via L ≈ R^2·(T/5772)^4.</p>
      <h2>Analog categories</h2>
      <p>Configurable thresholds (defaults): Earth-like ≤ 1.5 R⊕, Neptune-like 1.5–3.5 R⊕, Jupiter-like ≥ 6 R⊕.</p>
      <h2>Update cadence</h2>
      <p>Nightly ingestion job fetches latest ps table and writes <code>data/cache/planets.json</code>.</p>
      <h2>Citation</h2>
      <p>Please cite: NASA Exoplanet Archive, IPAC/Caltech. Include access date and the ps table.</p>
      <h2>Accessibility & performance</h2>
      <p>Mobile-first, WCAG AA contrast, semantic HTML, keyboard navigation, and optimized Tailwind utility classes. React Query caching and ISR for performance.</p>
    </div>
  );
}