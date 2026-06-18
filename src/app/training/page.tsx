import Link from "next/link";
import {
  FiCode, FiServer, FiShield, FiDatabase, FiBriefcase,
  FiLayers, FiGitBranch, FiLock, FiPackage, FiUploadCloud,
  FiGrid, FiHardDrive, FiClipboard, FiFileText,
  FiCheckCircle, FiUsers, FiAward, FiBookOpen,
} from "react-icons/fi";
import {
  MdRocketLaunch, MdSchool, MdGroups, MdStar,
  MdWorkspacePremium, MdCalendarMonth, MdArrowForward,
  MdVerified, MdSupportAgent, MdLaptopMac, MdBusiness,
} from "react-icons/md";
import styles from "./training.module.css";

/* ════════════ COURSES DATA ════════════ */
const courses = [
  {
    title: "Django Backend Mastery",
    accent: "emerald",
    mainIcon: <FiServer size={22} />,
    description:
      "Master backend development from Python fundamentals to production-ready systems. Build real ERP, inventory, and business applications from day one.",
    points: [
      { label: "Python + Django Fundamentals", icon: FiCode },
      { label: "REST APIs Development",        icon: FiServer },
      { label: "Authentication & Security",    icon: FiShield },
      { label: "Database Design (SQL Server)", icon: FiDatabase },
      { label: "Real Projects (ERP, Inventory)", icon: FiBriefcase },
    ],
    tags:     ["Python", "Django", "SQL Server", "REST API", "ORM"],
    duration: "8 Weeks",
    fee:      "PKR 25,000",
    level:    "Beginner → Advanced",
  },
  {
    title: "Full Stack Web Development",
    accent: "blue",
    mainIcon: <FiLayers size={22} />,
    description:
      "Complete frontend + backend training. Build and ship a real SaaS product covering React, Next.js, Django APIs, authentication, and cloud deployment.",
    points: [
      { label: "Next.js + React",                       icon: FiLayers },
      { label: "Django Backend Integration",            icon: FiGitBranch },
      { label: "APIs + Authentication",                 icon: FiLock },
      { label: "SaaS Project Architecture",             icon: FiPackage },
      { label: "Deployment (Vercel / Docker basics)",   icon: FiUploadCloud },
    ],
    tags:     ["Next.js", "React", "Django", "Docker", "Vercel"],
    duration: "10 Weeks",
    fee:      "PKR 35,000",
    level:    "Intermediate",
  },
  {
    title: "Real World System Design",
    accent: "purple",
    mainIcon: <FiGrid size={22} />,
    description:
      "Learn how enterprise systems like ERP, Hospital Management, and Inventory platforms are architected. Think like a senior engineer from the start.",
    points: [
      { label: "System Architecture Design",  icon: FiGrid },
      { label: "Database Planning",           icon: FiHardDrive },
      { label: "Multi-module Applications",   icon: FiLayers },
      { label: "Real Business Logic",         icon: FiClipboard },
      { label: "Case Studies (Your Projects)", icon: FiFileText },
    ],
    tags:     ["Architecture", "ERP", "Scalability", "SQL", "Patterns"],
    duration: "6 Weeks",
    fee:      "PKR 20,000",
    level:    "All Levels",
  },
];

/* ════════════ WHY CHOOSE US ════════════ */
const reasons = [
  { icon: <MdLaptopMac size={20} />,   title: "100% Practical",       desc: "Every lesson is built around real projects, not slides."     },
  { icon: <MdSupportAgent size={20}/>, title: "1-on-1 Mentorship",    desc: "Direct access to the instructor throughout your program."    },
  { icon: <MdWorkspacePremium size={20}/>, title: "Job Placement Help", desc: "CV review, interview prep, and industry referrals."         },
  { icon: <MdBusiness size={20} />,    title: "Industry Projects",    desc: "Work on actual ERP, clinic, and SaaS codebases."             },
];

/* ════════════ HERO STATS ════════════ */
const heroStats = [
  { icon: <MdGroups size={17} />,          val: "500+",   label: "Students Trained"  },
  { icon: <MdStar size={17} />,            val: "4.9/5",  label: "Avg. Rating"       },
  { icon: <MdWorkspacePremium size={17}/>, val: "92%",    label: "Job Placement"     },
  { icon: <MdCalendarMonth size={17} />,   val: "3 Courses", label: "Specialisations" },
];

/* ════════════ ACCENT MAP ════════════ */
const accentMap = {
  emerald: { bar: styles.bar_emerald, icon: styles.icon_emerald, pointIcon: styles.pointIcon_emerald, btn: styles.btn_emerald },
  blue:    { bar: styles.bar_blue,    icon: styles.icon_blue,    pointIcon: styles.pointIcon_blue,    btn: styles.btn_blue    },
  purple:  { bar: styles.bar_purple,  icon: styles.icon_purple,  pointIcon: styles.pointIcon_purple,  btn: styles.btn_purple  },
};

/* ════════════ PAGE ════════════ */
export default function TrainingPage() {
  return (
    <main className={styles.page}>

      {/* ══════ HERO ══════ */}
      <section className={styles.hero}>
        <div className={styles.heroBadge}>
          <MdVerified size={13} />
          Training Programs — Lahore, Pakistan
        </div>

        <h1 className={styles.heroTitle}>
          Professional Software
          <br />
          <span className={styles.heroAccent}>Development Training</span>
        </h1>

        <p className={styles.heroSubtitle}>
          Industry-focused programs designed to make you job-ready in real-world
          software development, system design, and backend engineering.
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

      {/* ══════ COURSES ══════ */}
      <div className={styles.section}>
        <div className={styles.sectionHead}>
          <div className={styles.sectionLabel}>
            <FiBookOpen size={12} /> Our Programs
          </div>
          <h2 className={styles.sectionTitle}>Choose Your Learning Path</h2>
          <p className={styles.sectionSubtitle}>
            Each program is built around real deliverables — you graduate with
            working software, not just a certificate.
          </p>
        </div>
      </div>

      {/* ══════ COURSES GRID ══════ */}
      <div className={styles.grid}>
        {courses.map((course) => {
          const a = accentMap[course.accent as keyof typeof accentMap];
          return (
            <div key={course.title} className={styles.card}>

              {/* Top accent bar */}
              <div className={`${styles.cardAccentBar} ${a.bar}`} />

              {/* Header */}
              <div className={styles.cardHeader}>
                <div className={`${styles.cardIconWrap} ${a.icon}`}>
                  {course.mainIcon}
                </div>
                <div className={styles.cardTitleBlock}>
                  <h2 className={styles.cardTitle}>{course.title}</h2>
                  <div className={styles.cardBadgeRow}>
                    <span className={styles.metaBadge}>
                      <MdCalendarMonth size={11} /> {course.duration}
                    </span>
                    <span className={styles.metaBadge}>
                      <MdWorkspacePremium size={11} /> {course.level}
                    </span>
                  </div>
                </div>
              </div>

              {/* Description */}
              <p className={styles.cardDesc}>{course.description}</p>

              {/* Points as chips */}
              <ul className={styles.pointsList}>
                {course.points.map((point) => {
                  const Icon = point.icon;
                  return (
                    <li key={point.label} className={styles.pointChip}>
                      <span className={`${styles.pointIcon} ${a.pointIcon}`}>
                        <Icon size={14} aria-hidden="true" />
                      </span>
                      {point.label}
                    </li>
                  );
                })}
              </ul>

              {/* Technology tags */}
              <div className={styles.featureTags}>
                {course.tags.map((tag) => (
                  <span key={tag} className={styles.featureTag}>{tag}</span>
                ))}
              </div>

              {/* Fee + Enroll */}
              <div className={styles.metaBadge} style={{ marginBottom: "1rem", alignSelf: "flex-start" }}>
                💳 {course.fee}
              </div>

              <Link href="/lead" className={`${styles.enrollBtn} ${a.btn}`}>
                <MdRocketLaunch size={16} />
                Enroll Now
                <MdArrowForward size={15} />
              </Link>

            </div>
          );
        })}
      </div>

      {/* ══════ WHY CHOOSE US ══════ */}
      <section className={styles.whySection}>
        <div className={styles.sectionLabel}>
          <FiAward size={12} /> Why Choose Us
        </div>
        <h2 className={styles.sectionTitle} style={{ marginTop: "0.5rem" }}>
          Training Built Around Real Outcomes
        </h2>
        <div className={styles.whyGrid}>
          {reasons.map((r) => (
            <div key={r.title} className={styles.whyCard}>
              <div className={styles.whyIcon}>{r.icon}</div>
              <div className={styles.whyTitle}>{r.title}</div>
              <p className={styles.whyDesc}>{r.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════ CTA ══════ */}
      <section className={styles.ctaSection}>
        <h2 className={styles.ctaTitle}>
          Ready to Start Your{" "}
          <span className={styles.ctaAccent}>Developer Journey?</span>
        </h2>
        <p className={styles.ctaSubtitle}>
          Apply now and our team will reach out within 24 hours to confirm
          your seat and walk you through the onboarding process.
        </p>
        <div className={styles.ctaButtons}>
          <Link href="/lead" className={styles.btnPrimary}>
            <MdRocketLaunch size={16} />
            Apply Now
          </Link>
          <Link href="/about" className={styles.btnSecondary}>
            <MdSchool size={16} />
            About the Instructor
            <MdArrowForward size={15} />
          </Link>
        </div>
      </section>

    </main>
  );
}