"use client";

import Image from "next/image";
import styles from "./Doctorcase.module.css";
import {
  FaLock,
  FaCalendarCheck,
  FaVideo,
  FaThLarge,
  FaFileMedical,
  FaCreditCard,
  FaPython,
  FaJs,
  FaDatabase,
  FaGithub,
  FaPlay,
  FaHome,
  FaChevronRight,
  FaCheckCircle,
  FaBolt,
  FaGlobe,
  FaDownload,
  FaCircle,
  FaUser,
  FaServer,
  FaArrowRight,
  FaCameraRetro,
  FaDesktop,
  FaBookMedical,
} from "react-icons/fa";
import { SiDjango, SiWebrtc, SiJitsi, SiPostgresql } from "react-icons/si";

/* ── data ────────────────────────────────────────────────── */

const features = [
  {
    Icon: FaLock,
    title: "Doctor & Patient Auth",
    desc: "Secure JWT-based role authentication with separate onboarding flows for doctors and patients.",
  },
  {
    Icon: FaCalendarCheck,
    title: "Appointment Booking",
    desc: "Real-time slot availability, instant confirmation, and automated email reminders.",
  },
  {
    Icon: FaVideo,
    title: "Live Video Consultation",
    desc: "WebRTC peer-to-peer video calls integrated with Jitsi — zero install required.",
  },
  {
    Icon: FaThLarge,
    title: "Role-based Dashboards",
    desc: "Tailored views for admins, doctors, and patients — each with relevant workflows only.",
  },
  {
    Icon: FaFileMedical,
    title: "Medical History",
    desc: "Structured patient records with prescription history, visit notes, and uploaded reports.",
  },
  {
    Icon: FaCreditCard,
    title: "Payment Integration",
    desc: "End-to-end payment workflow with transaction tracking and revenue reporting for admins.",
  },
];

const techStack = [
  { Icon: SiDjango,     label: "Django",     category: "Backend"  },
  { Icon: FaPython,     label: "Python",     category: "Backend"  },
  { Icon: FaJs,         label: "JavaScript", category: "Frontend" },
  { Icon: SiWebrtc,     label: "WebRTC",     category: "Video"    },
  { Icon: SiJitsi,      label: "Jitsi",      category: "Video"    },
  { Icon: SiPostgresql, label: "PostgreSQL",  category: "Database" },
];

const stats = [
  { Icon: FaBolt,     value: "3×",    label: "Faster Booking"  },
  { Icon: FaGlobe,    value: "100%",  label: "Remote Access"   },
  { Icon: FaDownload, value: "0",     label: "Install Required"},
  { Icon: FaCircle,   value: "Live",  label: "Status"          },
];

const archNodes = [
  { Icon: FaUser,     label: "Patient / Doctor", sub: "Browser"     },
  { Icon: SiDjango,   label: "Django REST",      sub: "Backend"     },
  { Icon: SiPostgresql,label: "PostgreSQL",       sub: "Database"    },
  { Icon: FaVideo,    label: "Jitsi / WebRTC",   sub: "Video Layer" },
];

const deployedFeatures = [
  { Icon: FaVideo,       label: "Video Calls"      },
  { Icon: FaLock,        label: "Role Auth"        },
  { Icon: FaCreditCard,  label: "Payments"         },
  { Icon: FaFileMedical, label: "Medical Records"  },
];

// const screenshots = [
//   { Icon: FaDesktop,    label: "Doctor Dashboard" },
//   { Icon: FaVideo,      label: "Video Call UI"    },
//   { Icon: FaBookMedical,label: "Booking Flow"     },
// ];
const screenshots = [
  { img: "/images/doctors/dashboard.png",   label: "Admin Dashboard" },
  { img: "/images/doctors/home.png",        label: "Patient Dashboard"    },
  { img: "/images/doctors/appointments.png",        label: "Appointments"     },
];
/* ── component ───────────────────────────────────────────── */

export default function DoctorSystemCaseStudy() {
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
          <span className={styles.bactive}>Doctor–Patient System</span>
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
              HEALTHCARE · FULL-STACK PLATFORM
            </div>

            <h1 className={styles.heroTitle}>
              Doctor–Patient{" "}
              <span className={styles.heroAccent}>
                Video<br />Consultation
              </span>{" "}
              System
            </h1>

            <div className={styles.heroDivider} />

            <p className={styles.heroSub}>
              A full-stack healthcare platform that lets patients and doctors connect
              through online appointments and real-time video consultation — built to
              replace the friction of in-person scheduling with a single digital workflow.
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
              {/* cardInner holds the two card sections */}
              <div className={styles.cardInner}>

                {/* TOP — Project Details */}
                <div className={styles.cardSection}>
                  <div className={styles.cardHeader}>
                    <span className={styles.cardDot} />
                    <span className={styles.cardLabel}>PROJECT DETAILS</span>
                  </div>
                  <div className={styles.metaList}>
                    {[
                      { k: "ROLE",  v: "Full-Stack Developer"    },
                      { k: "STACK", v: "Django · WebRTC · Jitsi" },
                      { k: "TYPE",  v: "Healthcare SaaS"          },
                    ].map((m) => (
                      <div key={m.k} className={styles.metaRow}>
                        <span className={styles.metaKey}>{m.k}</span>
                        <span className={styles.metaVal}>{m.v}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className={styles.cardDivider} />

                {/* BOTTOM — Live Deployment */}
                <div className={styles.cardSection}>
                  <div className={styles.cardHeader}>
                    <span className={styles.cardDotGreen} />
                    <span className={styles.cardLabel}>LIVE DEPLOYMENT</span>
                  </div>
                  <div className={styles.badgeRow}>
                    {deployedFeatures.map(({ Icon, label }) => (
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

            {/* Problem card */}
            <div className={styles.glassCardWrap}>
              <div className={styles.glassCard}>
                <div className={styles.glassCardTop}>
                  <div className={styles.glassCardNumber}>01</div>
                </div>
                <div className={styles.glassCardBody}>
                  <h3 className={styles.glassCardTitle}>The Problem</h3>
                  <p className={styles.glassCardText}>
                    Patients face long delays for physical appointments, limited access to
                    specialists, and fragmented records across clinics. Traditional scheduling
                    is phone-based, error-prone, and opaque.
                  </p>
                </div>
              </div>
            </div>

            <div className={styles.psArrow}>
              <FaArrowRight style={{ color: "#0d9488", fontSize: "1.6rem" }} />
            </div>

            {/* Solution card */}
            <div className={styles.glassCardWrap}>
              <div className={styles.glassCard}>
                <div className={styles.glassCardTop}>
                  <div className={styles.glassCardNumber}>02</div>
                </div>
                <div className={styles.glassCardBody}>
                  <h3 className={styles.glassCardTitle}>The Solution</h3>
                  <p className={styles.glassCardText}>
                    A unified digital platform handling the entire doctor–patient interaction:
                    booking, video consultation, payment, and record management — all from any
                    device, zero install required.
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
          <h2 className={styles.sectionTitle}>Everything the workflow needs</h2>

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

          <div
            className={styles.archFlow}
            style={{ display: "flex", alignItems: "center", width: "100%" }}
          >
            {archNodes.map(({ Icon, label, sub }, i) => (
              <div
                key={label}
                className={styles.archStep}
                style={{ flex: 1, justifyContent: "center" }}
              >
                <div className={styles.archNode} style={{ width: "100%" }}>
                  <Icon style={{ color: "#0d9488", fontSize: "1.3rem", marginBottom: "0.4rem" }} />
                  <span className={styles.archNodeMain}>{label}</span>
                  <span className={styles.archNodeSub}>{sub}</span>
                </div>
                {i < archNodes.length - 1 && (
                  <FaArrowRight
                    className={styles.archArrow}
                    style={{ color: "#0d9488", flexShrink: 0, margin: "0 0.4rem" }}
                  />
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
            {screenshots.map(({ img, label }) => (
              <div key={label} className={styles.screenshotCardWrap}>
                <div className={styles.screenshotCard}>
                  <div className={styles.screenshotInner}>
                     <Image
              src={img}
              alt={label}
              fill
              style={{ objectFit: "cover", borderRadius: "inherit" }}
            />
                    {/* <Icon style={{ color: "#0d9488", fontSize: "2rem", marginBottom: "0.5rem", position: "relative", zIndex: 1 }} /> */}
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