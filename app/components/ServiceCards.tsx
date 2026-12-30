import Link from "./SafeLink";
import { services } from "../../lib/site-data";

export function ServiceCards({ headingLevel = "h3", airbnbLink }: { headingLevel?: "h2" | "h3"; airbnbLink?: { href: string; text: string } }) {
  const Heading = headingLevel;
  return (
    <div className="service-card-grid">
      {services.map((service, index) => (
        <article className="service-card" key={service.slug}>
          <Link href={airbnbLink && service.baseSlug === "airbnb-cleaning" ? airbnbLink.href : `/services/${service.slug}`} aria-label={airbnbLink && service.baseSlug === "airbnb-cleaning" ? airbnbLink.text : `View ${service.baseSlug === "airbnb-cleaning" ? service.shortName : service.shortName.toLowerCase()} services`}>
            <span className="service-card-number" aria-hidden="true">0{index + 1}</span>
            <Heading>{airbnbLink && service.baseSlug === "airbnb-cleaning" ? airbnbLink.text : service.shortName}</Heading>
          </Link>
        </article>
      ))}
    </div>
  );
}
