import Link from "next/link";
import { saasServices } from "@/data/content";
import { ArrowRight, IconBadge } from "./ui";
import styles from "./SaasPartner.module.css";

export default function SaasPartner() {
  return (
    <section id="saas" className={styles.section}>
      <div className={`container ${styles.grid}`}>
        <div>
          <span className="eyebrow">SaaS Channel Partner</span>
          <h2 className="section-title">Your sales and onboarding partner</h2>
          <p className={styles.lead}>
            You build the product. We find the buyers, close the deals and get new
            customers using it.
          </p>
          <Link href="/#contact" data-interest="SaaS Partnership" className="btn btn-primary">
            Discuss a Partnership <ArrowRight />
          </Link>
        </div>

        <ul className={styles.list}>
          {saasServices.map((s) => (
            <li key={s.title}>
              <IconBadge src={s.icon} size={46} />
              <div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
