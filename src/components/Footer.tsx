import Link from "next/link";
import { nav, saasServices, servicePageHref, services, site } from "@/data/content";
import { Logo } from "./ui";
import styles from "./Footer.module.css";

const company = nav.filter((n) => ["About Us", "Industries", "Contact"].includes(n.label));

// The mockup ends at the CTA banner; this is a minimal footer in the same style.
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.grid}`}>
        <div className={styles.brand}>
          <Logo height={40} />
          <p>
            Digital marketing for growing businesses, and a sales and onboarding
            partner for SaaS companies. Based in Coimbatore, Tamil Nadu.
          </p>
        </div>

        <div>
          <h3>Marketing Services</h3>
          <ul>
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={servicePageHref(s.slug)}>{s.title.replace(/ \(.*\)$/, "")}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>
            <Link href="/saas-partner-services">SaaS Partner Services</Link>
          </h3>
          <ul>
            {saasServices.map((s) => (
              <li key={s.slug}>
                <Link href={servicePageHref(s.slug)}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3>Company</h3>
          <ul>
            {company.map((n) => (
              <li key={n.label}>
                <Link href={n.href}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className={`container ${styles.bottom}`}>
        <p>© {site.copyrightYear} Khayra. All rights reserved.</p>
      </div>
    </footer>
  );
}
