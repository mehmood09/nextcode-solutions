"use client";

import styles from "./Studentcase.module.css";
import {
  FaUserGraduate,
  FaChartBar,
  FaCalendarAlt,
  FaClipboardList,
  FaBell,
  FaShieldAlt,
  FaPython,
  FaJs,
  FaGithub,
  FaPlay,
  FaHome,
  FaChevronRight,
  FaCheckCircle,
  FaUsers,
  FaGlobe,
  FaBolt,
  FaCircle,
  FaArrowRight,
  FaDesktop,
  FaMobileAlt,
  FaTable,
  FaBrain,
} from "react-icons/fa";
import { SiDjango, SiPostgresql, SiNextdotjs, SiTailwindcss } from "react-icons/si";

/* ── data ─────────────────────────────────────────────────── */

const features = [
  {
    Icon: FaUserGraduate,
    title: "Student Enrollment & Profiles",
    desc: "Complete onboarding flow with profile management, course enrollment, and academic history tracking.",
  },
  {
    Icon: FaChartBar,
    title: "AI-Powered Analytics",
    desc: "Smart dashboards that surface attendance trends, grade patterns, and dropout risk predictions automatically.",
  },
  {
    Icon: FaCalendarAlt,
    title: "Timetable & Scheduling",
    desc: "Automated timetable generation with conflict detection, room assignment, and teacher availability checks.",
  },
  {
    Icon: FaClipboardList,
    title: "Exam & Result Management",
    desc: "Full exam lifecycle — paper setting, grading, result publication, and transcript generation in one place.",
  },
  {
    Icon: FaBell,
    title: "Notifications & Alerts",
    desc: "Real-time push, email, and SMS alerts for attendance, fee reminders, result announcements, and events.",
  },
  {
    Icon: FaShieldAlt,
    title: "Role-based Access Control",
    desc: "Granular permissions for admins, teachers, students, and parents — each seeing only their relevant data.",
  },
];

const techStack = [
  { Icon: SiDjango,       label: "Django",     category: "Backend"   },
  { Icon: FaPython,       label: "Python",     category: "Backend"   },
  { Icon: SiNextdotjs,    label: "Next.js",    category: "Frontend"  },
  { Icon: FaJs,           label: "JavaScript", category: "Frontend"  },
  { Icon: SiTailwindcss,  label: "Tailwind",   category: "Styling"   },
  { Icon: SiPostgresql,   label: "PostgreSQL", category: "Database"  },
];

const stats = [
  { Icon: FaUsers,  value: "500+", label: "Students Managed" },
  { Icon: FaBolt,   value: "5×",   label: "Faster Reporting" },
  { Icon: FaBrain,  value: "AI",   label: "Powered Engine"   },
  { Icon: FaGlobe,  value: "Live", label: "Status"           },
];

const archNodes = [
  { Icon: FaUserGraduate, label: "Student / Admin", sub: "Browser"    },
  { Icon: SiDjango,       label: "Django REST",     sub: "Backend"    },
  { Icon: SiPostgresql,   label: "PostgreSQL",      sub: "Database"   },
  { Icon: FaBrain,        label: "AI Engine",       sub: "Analytics"  },
];

const deployedModules = [
  { Icon: FaUserGraduate, label: "Enrollment"   },
  { Icon: FaChartBar,     label: "Analytics"    },
  { Icon: FaClipboardList,label: "Exam System"  },
  { Icon: FaBell,         label: "Notifications"},
];

const screenshots = [
  { Icon: FaDesktop,   label: "Admin Dashboard"   },
  { Icon: FaTable,     label: "Result Sheet"       },
  { Icon: FaMobileAlt, label: "Student Portal"     },
];

/* ── component ────────────────────────────────────────────── */

export default function StudentERPCaseStudy() {
  return (
    <div className={styles.root}>
      <div className={styles.gridOverlay} />

      <main className={styles.page}>

        {/* ── Breadcrumb ── */}
        <nav className={styles.breadcrumb}>
          <FaHome style={{ color: "#0d9488", fontSize: "0.8rem" }} />
          <span>Home</span>
          <FaChevronRight className={styles.bsep} />
          <span>Projects</span>
          <FaChevronRight className={styles.bsep} />
          <span className={styles.bactive}>AI Student ERP</span>
          <span className={styles.badge}>
            <FaCircle style={{ fontSize: "0.45rem", color: "#0d9488" }} />
            CASE STUDY
          </span>
        </nav>

        {/* ══════════════════════════════
            HERO — 8 / 4
        ══════════════════════════════ */}
        <section className={styles.heroGrid}>

          {/* LEFT */}
          <div className={styles.heroLeft}>
            <div className={styles.eyebrowPill}>
              <span className={styles.eyebrowDot} />
              EDUCATION · AI-POWERED PLATFORM
            </div>

            <h1 className={styles.heroTitle}>
              AI Student{" "}
              <span className={styles.heroAccent}>
                ERP &amp; Academic<br />Management
              </span>{" "}
              System
            </h1>

            <div className={styles.heroDivider} />

            <p className={styles.heroSub}>
              A full-featured educational ERP that digitises the entire student lifecycle —
              from enrollment and timetabling to exams, results, and AI-driven analytics —
              built to eliminate paperwork and give institutions real-time visibility.
            </p>

            <p className={styles.brandLine}>
              <strong>Alhamd Solutions</strong>
              <span className={styles.brandSep}>—</span>
              Software &amp; Training Institute
            </p>

            <div className={styles.ctaRow}>
              <a href="https://github.com/your-repo" className={styles.btnPrimary}>
                <FaGithub /> View on GitHub
              </a>
              <a href="https://your-live-demo.com" className={styles.btnOutline}>
                <FaPlay /> Live Demo
              </a>
            </div>
          </div>

          {/* RIGHT — animated glow info card */}
          <div className={styles.heroRight}>
            <div className={styles.infoCard}>
              <div className={styles.cardInner}>

                {/* TOP — Project Details */}
                <div className={styles.cardSection}>
                  <div className={styles.cardHeader}>
                    <span className={styles.cardDot} />
                    <span className={styles.cardLabel}>PROJECT DETAILS</span>
                  </div>
                  <div className={styles.metaList}>
                    {[
                      { k: "ROLE",  v: "Full-Stack Developer"         },
                      { k: "STACK", v: "Django · Next.js · PostgreSQL" },
                      { k: "TYPE",  v: "Education SaaS ERP"            },
                    ].map((m) => (
                      <div key={m.k} className={styles.metaRow}>
                        <span className={styles.metaKey}>{m.k}</span>
                        <span className={styles.metaVal}>{m.v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.cardDivider} />

                {/* BOTTOM — Live Modules */}
                <div className={styles.cardSection}>
                  <div className={styles.cardHeader}>
                    <span className={styles.cardDotGreen} />
                    <span className={styles.cardLabel}>LIVE MODULES</span>
                  </div>
                  <div className={styles.badgeRow}>
                    {deployedModules.map(({ Icon, label }) => (
                      <span key={label} className={styles.pill}>
                        <Icon style={{ color: "#0d9488", fontSize: "0.75rem" }} />
                        {label}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>

        </section>

        {/* ── Stats strip ── */}
        <div className={styles.statsStrip}>
          {stats.map(({ Icon, value, label }) => (
            <div key={label} className={styles.statItem}>
              <Icon style={{ color: "#0d9488", fontSize: "1.1rem", marginBottom: "0.3rem" }} />
              <span className={styles.statValue}>{value}</span>
              <span className={styles.statLabel}>{label}</span>
            </div>
          ))}
        </div>

        {/* ══════════════════════════════
            PROBLEM / SOLUTION
        ══════════════════════════════ */}
        <section className={styles.section}>
          <div className={styles.sectionEyebrow}>
            <span className={styles.sectionDot} />
            THE CHALLENGE &amp; SOLUTION
          </div>

          <div className={styles.psGrid}>

            <div className={styles.glassCardWrap}>
              <div className={styles.glassCard}>
                <div className={styles.glassCardTop}>
                  <div className={styles.glassCardNumber}>01</div>
                </div>
                <div className={styles.glassCardBody}>
                  <h3 className={styles.glassCardTitle}>The Problem</h3>
                  <p className={styles.glassCardText}>
                    Schools and colleges struggle with paper-based records, fragmented fee
                    systems, manual timetables, and zero visibility into student performance
                    trends — causing delays, errors, and administrative overload.
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.psArrow}>
              <FaArrowRight style={{ color: "#0d9488", fontSize: "1.6rem" }} />
            </div>

            <div className={styles.glassCardWrap}>
              <div className={styles.glassCard}>
                <div className={styles.glassCardTop}>
                  <div className={styles.glassCardNumber}>02</div>
                </div>
                <div className={styles.glassCardBody}>
                  <h3 className={styles.glassCardTitle}>The Solution</h3>
                  <p className={styles.glassCardText}>
                    A unified AI-powered ERP that handles enrollment, timetabling, exams,
                    results, fees, and notifications — with smart analytics surfacing
                    actionable insights for admins, teachers, and parents in real time.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ══════════════════════════════
            KEY FEATURES
        ══════════════════════════════ */}
        <section className={styles.section}>
          <div className={styles.sectionEyebrow}>
            <span className={styles.sectionDot} />
            KEY FEATURES
          </div>
          <h2 className={styles.sectionTitle}>Everything the institution needs</h2>

          <div className={styles.featuresGrid}>
            {features.map(({ Icon, title, desc }, i) => (
              <div
                key={title}
                className={styles.featureCardWrap}
                style={{ "--fd": `${i * 0.35}s` } as React.CSSProperties}
              >
                <div className={styles.featureCard}>
                  <div className={styles.featureCardTop}>
                    <Icon
                      className={styles.featureIcon}
                      style={{ color: "#0d9488", fontSize: "1.35rem" }}
                    />
                    <h3 className={styles.featureTitle}>{title}</h3>
                  </div>
                  <p className={styles.featureDesc}>{desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════
            TECH STACK
        ══════════════════════════════ */}
        <section className={styles.section}>
          <div className={styles.sectionEyebrow}>
            <span className={styles.sectionDot} />
            TECH STACK
          </div>
          <h2 className={styles.sectionTitle}>Built with</h2>

          <div className={styles.techGrid}>
            {techStack.map(({ Icon, label, category }) => (
              <div key={label} className={styles.techChip}>
                <span className={styles.techCategory}>
                  <Icon style={{ marginRight: "0.3rem", verticalAlign: "middle" }} />
                  {category}
                </span>
                <span className={styles.techLabel}>{label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════
            ARCHITECTURE
        ══════════════════════════════ */}
        <section className={styles.section}>
          <div className={styles.sectionEyebrow}>
            <span className={styles.sectionDot} />
            ARCHITECTURE
          </div>
          <h2 className={styles.sectionTitle}>How it fits together</h2>

          <div className={styles.archFlow}>
            {archNodes.map(({ Icon, label, sub }, i) => (
              <div
                key={label}
                className={styles.archStep}
              >
                <div className={styles.archNode}>
                  <Icon style={{ color: "#0d9488", fontSize: "1.3rem", marginBottom: "0.4rem" }} />
                  <span className={styles.archNodeMain}>{label}</span>
                  <span className={styles.archNodeSub}>{sub}</span>
                </div>
                {i < archNodes.length - 1 && (
                  <FaArrowRight className={styles.archArrow} />
                )}
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════
            SCREENSHOTS
        ══════════════════════════════ */}
        <section className={styles.section}>
          <div className={styles.sectionEyebrow}>
            <span className={styles.sectionDot} />
            SCREENSHOTS
          </div>
          <h2 className={styles.sectionTitle}>Product in action</h2>

          <div className={styles.screenshotsGrid}>
            {screenshots.map(({ Icon, label }) => (
              <div key={label} className={styles.screenshotCardWrap}>
                <div className={styles.screenshotCard}>
                  <div className={styles.screenshotInner}>
                    <Icon style={{ color: "#0d9488", fontSize: "2rem", position: "relative", zIndex: 1 }} />
                    <span className={styles.screenshotLabel}>{label}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════
            BOTTOM CTA
        ══════════════════════════════ */}
        <section className={styles.ctaSection}>
          <div className={styles.ctaCard}>
            <div className={styles.ctaInner}>
              <div>
                <p className={styles.ctaEyebrow}>
                  <FaCheckCircle style={{ marginRight: "0.4rem", verticalAlign: "middle" }} />
                  Ready to explore?
                </p>
                <h2 className={styles.ctaTitle}>See the full project</h2>
                <p className={styles.ctaSub}>
                  Explore the source code or try the live demo.
                </p>
              </div>
              <div className={styles.ctaButtons}>
                <a href="https://github.com/your-repo" className={styles.btnPrimary}>
                  <FaGithub /> View on GitHub
                </a>
                <a href="https://your-live-demo.com" className={styles.btnOutline}>
                  <FaPlay /> Live Demo
                </a>
              </div>
            </div>
          </div>
        </section>

      </main>
    </div>
  );
}