import Link from "next/link";
import { saasServices, servicePageHref } from "@/data/content";
import { ArrowRight, IconBadge } from "./ui";
import styles from "./SaasPartner.module.css";

export default function SaasPartner() {
  return (
    <section id="saas" className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <div>
          <span className="eyebrow">SaaS Partner Services</span>
          <h2 className="section-title">Your sales and onboarding partner</h2>
          <p className={styles.lead}>
            You build the product. We find the buyers, close the deals and get new
            customers using it.
          </p>
          <Link href="/saas-partner-services" className="btn btn-primary">
            See SaaS Partner Services <ArrowRight />
          </Link>
        </div>

        <ul className={styles.list}>
          {saasServices.map((s) => (
            <li key={s.title}>
              <Link href={servicePageHref(s.slug)}>
                <IconBadge src={s.icon} size={46} />
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
                <ArrowRight className={styles.arrow} />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
