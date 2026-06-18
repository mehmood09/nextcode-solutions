import Link from "next/link";
import styles from "./Hero.module.css";

const PROJECTS = [
  "Doctor–Patient Video System",
  "AI Student ERP",
  "Inventory Management",
  "Restaurant Automation",
  "Business Workflow Tools",
];

const ENROLLMENT = [
  { icon: "🛡", label: "Certificate Included" },
  { icon: "👥", label: "Small Batches" },
  { icon: "🌐", label: "Remote Friendly" },
];

const STATS = [
  { n: "10+", l: "Projects" },
  { n: "3+",  l: "Domains"  },
  { n: "500+",l: "Students" },
  { n: "2+",  l: "Years"    },
];

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>

        {/* ══ LEFT — 8 cols ══ */}
        <div>
          <div className={styles.badge}>
            <span className={styles.badgeDot} />
            Software Development Company &amp; Training Institute
          </div>

          <h3 className={styles.headline}>
            Transforming Business Ideas Into Powerful
            <span className={styles.accentLine}>Software Solutions</span>           
          </h3>

          <p className={styles.body}>
            Enterprise-grade solutions built for healthcare, education, and business
            automation — delivered by a senior engineer with real-world experience.
            From concept to deployment, and zero to job-ready.
          </p>

          <div className={styles.companyTag}>
            <span className={styles.companyName}>Next Code</span>
            {" "}— Software &amp; Training Institute
          </div>

          <div className={styles.ctaRow}>
            <Link href="/projects" className={styles.btnPrimary}>
              ⊞&nbsp; Explore Work
            </Link>
            <Link href="/training" className={styles.btnGhost}>
              &#128270;&nbsp; Training Programs
            </Link>
          </div>

          <div className={styles.statsGrid}>
            {STATS.map((s) => (
              <div key={s.l} className={styles.statCard}>
                <div className={styles.statNum}>{s.n}</div>
                <div className={styles.statLabel}>{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* ══ RIGHT — 4 cols ══ */}
        <div className={styles.cardWrap}>
          {/* animated rainbow border wrapper */}
          <div className={styles.glowBorder}>
            <div className={styles.card}>

              {/* ── TOP: Active Projects ── */}
              <div className={styles.cardTop}>
                <div className={styles.cardSectionBadge}>
                  <span className={styles.cardDot} />
                  ACTIVE PROJECTS OPEN
                </div>

                <ul className={styles.checkList}>
                  {PROJECTS.map((p) => (
                    <li key={p} className={styles.checkItem}>
                      <span className={styles.checkIcon}>✓</span>
                      {p}
                    </li>
                  ))}
                </ul>
              </div>

              {/* ── DIVIDER ── */}
              <hr className={styles.cardDivider} />

              {/* ── BOTTOM: Live Enrollment ── */}
              <div className={styles.cardBottom}>
                <div className={styles.enrollBadge}>
                  <span className={styles.enrollDot} />
                  LIVE ENROLLMENT OPEN
                </div>

                <div className={styles.pillRow}>
                  {ENROLLMENT.map((e) => (
                    <span key={e.label} className={styles.pill}>
                      <span className={styles.pillIcon}>{e.icon}</span>
                      {e.label}
                    </span>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
}