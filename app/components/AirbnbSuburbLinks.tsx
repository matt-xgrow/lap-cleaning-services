import Link from "./SafeLink";
import { airbnbSuburbLinks } from "../../lib/airbnb-content";

export function AirbnbSuburbLinks() {
  return (
    <section className="service-area-copy content-shell" aria-labelledby="airbnb-suburb-title">
      <div><span className="section-kicker">Short-stay turnover cleaning</span><h2 id="airbnb-suburb-title">Airbnb cleaning by suburb</h2><p>Choose a suburb to see local Airbnb cleaning details and request a quote.</p></div>
      <div className="area-chip-grid">{airbnbSuburbLinks.map((link) => <Link key={link.href} href={link.href}>{link.label}</Link>)}</div>
    </section>
  );
}
