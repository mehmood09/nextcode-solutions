import Link from "next/link";
import {
  FaCode,
  FaChalkboardTeacher,
  FaDatabase,
  FaCogs,
  FaCheckCircle,
  FaHospital,
  FaGraduationCap,
} from "react-icons/fa";
import {
  MdRocketLaunch,
  MdBusinessCenter,
  MdGroups,
  MdStar,
  MdWorkspacePremium,
  MdCalendarMonth,
  MdArrowForward,
  MdSchool,
  MdVerified,
  MdLightbulb,
  MdLayersClear,
} from "react-icons/md";
import { SiDjango, SiNextdotjs, SiPython } from "react-icons/si";
import { MdStorage } from "react-icons/md";
import styles from "./About.module.css";

/* ── Hero stats ── */
const heroStats = [
  { icon: <MdGroups size={17} />,         val: "500+",    label: "Students Trained"   },
  { icon: <MdStar size={17} />,           val: "4.9/5",   label: "Avg. Rating"        },
  { icon: <MdWorkspacePremium size={17}/>, val: "92%",     label: "Job Placement"      },
  { icon: <MdCalendarMonth size={17} />,  val: "10+",     label: "Years Experience"   },
];

/* ── Bio role chips ── */
const bioChips = [
  { label: "Software Solution Provider", color: "teal"   },
  { label: "Technical Trainer",          color: "blue"   },
  { label: "Founder · Alhamd Solutions", color: "purple" },
];

/* ── Professional highlights ── */
const highlights = [
  { icon: <FaCode size={16} />,              label: "Software Solution Provider"     },
  { icon: <MdBusinessCenter size={16} />,    label: "Founder of Alhamd Solutions"    },
  { icon: <FaChalkboardTeacher size={16} />, label: "Technical Trainer"              },
  { icon: <FaCode size={16} />,              label: "Full Stack Web Developer"        },
  { icon: <FaDatabase size={16} />,          label: "SQL Server Specialist"           },
  { icon: <SiDjango size={15} />,            label: "Django Backend Specialist"       },
  { icon: <FaCogs size={16} />,              label: "ERP & Business Systems Developer"},
  { icon: <FaHospital size={15} />,          label: "Healthcare Software Developer"   },
  { icon: <FaGraduationCap size={16} />,     label: "Educational Software Developer"  },
  { icon: <MdGroups size={16} />,            label: "Real World Project Mentor"       },
];

/* ── Expertise cards ── */
const expertise = [
  {
    icon:    <FaCode size={22} />,
    iconCls: "icon_blue",
    title:   "Software Development",
    desc:    "Custom web applications and business software tailored to real operational needs.",
    chips:   ["Python", "Django", "Next.js", "REST APIs"],
  },
  {
    icon:    <FaChalkboardTeacher size={22} />,
    iconCls: "icon_green",
    title:   "Training Programs",
    desc:    "Industry-focused technical training with project-based learning and mentorship.",
    chips:   ["Live Sessions", "Projects", "Mentorship", "Certification"],
  },
  {
    icon:    <FaDatabase size={22} />,
    iconCls: "icon_purple",
    title:   "Database Design",
    desc:    "SQL Server architecture, query optimization, reporting, and data modelling.",
    chips:   ["SQL Server", "Schema Design", "Reporting", "Optimization"],
  },
  {
    icon:    <FaCogs size={22} />,
    iconCls: "icon_amber",
    title:   "Business Automation",
    desc:    "ERP systems, workflow automation, and operational efficiency for growing businesses.",
    chips:   ["ERP", "Workflows", "Automation", "Integration"],
  },
  {
    icon:    <FaHospital size={22} />,
    iconCls: "icon_rose",
    title:   "Healthcare Software",
    desc:    "Domain-specific systems for clinics, hospitals, and medical record management.",
    chips:   ["Clinic Systems", "EMR", "Reporting", "Billing"],
  },
  {
    icon:    <MdLightbulb size={24} />,
    iconCls: "icon_teal",
    title:   "System Architecture",
    desc:    "Scalable, maintainable software architecture designed for long-term business growth.",
    chips:   ["Architecture", "Scalability", "API Design", "Security"],
  },
];

/* ── Bio paragraphs ── */
const bioParagraphs = [
  "I am a Software Solution Provider, Technical Trainer, and Founder of Alhamd Solutions. Over the years I have worked on software systems across multiple industries including healthcare, education, inventory management, business automation, and enterprise applications.",
  "My focus is not only on writing code but on understanding business challenges and delivering practical software solutions that create measurable impact. I specialize in backend development using Python Django, database design with SQL Server, full-stack web application development, and real-world business system architecture.",
  "Alongside software development, I am passionate about training aspiring developers and helping them gain practical industry-level skills through project-based learning. My training programs are structured around real projects, real codebases, and real outcomes — so students graduate job-ready, not just certificate-ready.",
  "My long-term vision is to build a software company and training ecosystem that empowers businesses through technology and prepares future developers for real-world challenges.",
];

export default function AboutPage() {
  return (
    <main className={styles.page}>

      {/* ══════════ HERO ══════════ */}
      <section className={styles.hero}>

        <div className={styles.heroBadge}>
          <MdVerified size={13} />
          Software Solution Provider · Technical Trainer · Founder
        </div>

        <h1 className={styles.heroTitle}>
          About{" "}
          <span className={styles.heroAccent}>Mehmood Qadir</span>
        </h1>

        <p className={styles.heroSubtitle}>
          Building software solutions that solve real business problems
          while training the next generation of professional developers.
        </p>

        <div className={styles.heroStats}>
          {heroStats.map((s) => (
            <div key={s.label} className={styles.heroPill}>
              <span className={styles.heroPillIcon}>{s.icon}</span>
              <span className={styles.heroPillVal}>{s.val}</span>
              <span className={styles.heroPillLabel}>{s.label}</span>
            </div>
          ))}
        </div>

      </section>

      {/* ══════════ BIO ══════════ */}
      <div className={styles.sectionNarrow}>

        <div className={styles.sectionLabel}>
          <MdBusinessCenter size={13} /> About
        </div>

        <div className={styles.bioCard}>

          <h2 className={styles.bioName}>Mehmood Qadir</h2>

          {/* Role chips */}
          <div className={styles.bioRole}>
            {bioChips.map((c) => (
              <span key={c.label} className={`${styles.bioChip} ${styles[`bioChip_${c.color}`]}`}>
                <MdVerified size={11} />
                {c.label}
              </span>
            ))}
          </div>

          {/* Justified paragraphs */}
          {bioParagraphs.map((p, i) => (
            <p key={i} className={styles.bioParagraph}>{p}</p>
          ))}

        </div>

      </div>

      <div className={styles.divider} />

      {/* ══════════ HIGHLIGHTS ══════════ */}
      <div className={styles.section}>

        <div className={styles.centerLabel}>
          <div className={styles.sectionLabel}>
            <FaCheckCircle size={12} /> Professional Highlights
          </div>
        </div>

        <h2 className={styles.sectionTitleCenter}>What I Bring to the Table</h2>

        <div className={styles.highlightsGrid}>
          {highlights.map((item, i) => (
            <div key={i} className={styles.highlightItem}>
              <div className={styles.highlightIcon}>{item.icon}</div>
              <span className={styles.highlightText}>{item.label}</span>
            </div>
          ))}
        </div>

      </div>

      <div className={styles.divider} />

      {/* ══════════ EXPERTISE ══════════ */}
      <div className={styles.section}>

        <div className={styles.centerLabel}>
          <div className={styles.sectionLabel}>
            <MdRocketLaunch size={13} /> Expertise
          </div>
        </div>

        <h2 className={styles.sectionTitleCenter}>Areas of Expertise</h2>

        <div className={styles.expertiseGrid}>
          {expertise.map((e, i) => (
            <div key={i} className={styles.expertiseCard}>
              <div className={`${styles.expertiseIconWrap} ${styles[e.iconCls]}`}>
                {e.icon}
              </div>
              <h3 className={styles.expertiseTitle}>{e.title}</h3>
              <p className={styles.expertiseDesc}>{e.desc}</p>
              <div className={styles.chipRow}>
                {e.chips.map((chip) => (
                  <span key={chip} className={styles.miniChip}>{chip}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>

      <div className={styles.divider} />

      {/* ══════════ CTA ══════════ */}
      <section className={styles.ctaSection}>

        <h2 className={styles.ctaTitle}>
          Let's Build Something{" "}
          <span className={styles.ctaAccent}>Valuable Together</span>
        </h2>

        <p className={styles.ctaSubtitle}>
          Looking for a software solution, technical training program, or a
          technology partner for your next project? Let's discuss how
          technology can help achieve your goals.
        </p>

        <div className={styles.ctaButtons}>
          <Link href="/lead" className={styles.btnPrimary}>
            <MdRocketLaunch size={16} />
            Book Consultation
          </Link>
          <Link href="/training" className={styles.btnSecondary}>
            <MdSchool size={16} />
            Explore Training Programs
            <MdArrowForward size={15} />
          </Link>
        </div>

      </section>

    </main>
  );
}