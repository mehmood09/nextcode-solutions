"use client";

import styles from "./contact.module.css";
import {
  MdEmail,
  MdPhone,
  MdRocketLaunch,
  MdVerified,
  MdOutlineAccessTime,
  MdPerson,
  MdPhoneAndroid,
  MdAlternateEmail,
  MdSchool,
  MdChatBubbleOutline,
  MdSend,
  MdLock,
  MdGroups,
  MdStar,
  MdWorkspacePremium,
  MdCalendarMonth,
  MdCheckCircle,
  MdOndemandVideo,
  MdSupportAgent,
  MdPeople,
  MdPlayCircle,
} from "react-icons/md";

/* ── Steps data ── */
const steps = [
  {
    icon: <MdEmail size={22} />,
    title: "Confirmation email",
    sub: "You'll receive a confirmation email within 24 hours of applying.",
    chip: "24 hrs",
    chipColor: "blue",
  },
  {
    icon: <MdPhone size={22} />,
    title: "Intake call",
    sub: "Our team will schedule a short onboarding call with you.",
    chip: "Scheduled",
    chipColor: "purple",
  },
  {
    icon: <MdRocketLaunch size={22} />,
    title: "Enroll & start",
    sub: "Get immediate access to your first module and community.",
    chip: "Instant",
    chipColor: "green",
  },
  {
    icon: <MdVerified size={22} />,
    title: "Get certified",
    sub: "Earn your industry-recognized certificate upon completion.",
    chip: "Certificate",
    chipColor: "amber",
  },
];

/* ── Feature chips ── */
const features = [
  { icon: <MdOndemandVideo size={14} />, label: "100% Online" },
  { icon: <MdPlayCircle size={14} />, label: "Live Sessions" },
  { icon: <MdSupportAgent size={14} />, label: "Job Support" },
  { icon: <MdPeople size={14} />, label: "Community" },
  { icon: <MdCheckCircle size={14} />, label: "Recorded Lectures" },
  { icon: <MdVerified size={14} />, label: "Certified" },
];

/* ── Stats ── */
const stats = [
  { val: "500+", label: "Graduates", icon: <MdGroups size={18} /> },
  { val: "4.9/5", label: "Avg. Rating", icon: <MdStar size={18} /> },
  { val: "92%", label: "Job Placement", icon: <MdWorkspacePremium size={18} /> },
  { val: "3–6 mo", label: "To Placement", icon: <MdCalendarMonth size={18} /> },
];

export default function ContactPage() {
  return (
    <div className={styles.page}>

      {/* ── Centered Hero ── */}
      <section className={styles.hero}>
        <h1 className={styles.heroTitle}>
          Apply for Our{" "}
          <span className={styles.heroAccent}>Training Program</span>
        </h1>
        <p className={styles.heroSubtitle}>
          Take the first step toward your career in tech. Our hands-on training
          programs have placed hundreds of students into real jobs.
        </p>

        {/* Stats strip */}
        <div className={styles.statsRow}>
          {stats.map((s) => (
            <div key={s.label} className={styles.statPill}>
              <span className={styles.statIcon}>{s.icon}</span>
              <span className={styles.statVal}>{s.val}</span>
              <span className={styles.statLabel}>{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── Two equal columns ── */}
      <div className={styles.mainGrid}>

        {/* ══ LEFT: What happens next ══ */}
        <div className={styles.infoCard}>
          {/* Animated multicolor border via pseudo element — triggered on hover via CSS */}
          <div className={styles.cardBorderGlow} />

          <h3 className={styles.infoCardTitle}>
            <MdOutlineAccessTime size={20} />
            What happens next?
          </h3>

          {/* Steps timeline */}
          <div className={styles.stepsList}>
            {steps.map((step, i) => (
              <div key={i} className={styles.stepItem}>
                <div className={styles.stepIconCol}>
                  <div className={styles.stepIconBubble}>{step.icon}</div>
                  {i < steps.length - 1 && <div className={styles.stepConnector} />}
                </div>
                <div className={styles.stepBody}>
                  <div className={styles.stepTop}>
                    <span className={styles.stepTitle}>{step.title}</span>
                    <span className={`${styles.chip} ${styles[`chip_${step.chipColor}`]}`}>
                      {step.chip}
                    </span>
                  </div>
                  <p className={styles.stepSub}>{step.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Feature chips */}
          <div className={styles.featureChips}>
            {features.map((f) => (
              <span key={f.label} className={styles.featureChip}>
                {f.icon}
                {f.label}
              </span>
            ))}
          </div>
        </div>

        {/* ══ RIGHT: Application Form ══ */}
        <div className={styles.formCard}>
          <div className={styles.cardBorderGlow} />

          <h2 className={styles.formTitle}>Submit Your Application</h2>
          <p className={styles.formSubtitle}>
            Fill the form below and we&apos;ll contact you shortly.
          </p>

          <form>
            {/* Name + Phone */}
            <div className={styles.fieldRow}>
              <div className={styles.field}>
                <label htmlFor="fullName">Full name</label>
                <div className={styles.inputWrap}>
                  <span className={styles.inputIcon}><MdPerson size={16} /></span>
                  <input id="fullName" type="text" placeholder="Ahmad Khan" autoComplete="name" />
                </div>
              </div>
              <div className={styles.field}>
                <label htmlFor="phone">Phone number</label>
                <div className={styles.inputWrap}>
                  <span className={styles.inputIcon}><MdPhoneAndroid size={16} /></span>
                  <input id="phone" type="tel" placeholder="+92 300 0000000" autoComplete="tel" />
                </div>
              </div>
            </div>

            {/* Email */}
            <div className={styles.field}>
              <label htmlFor="email">Email address</label>
              <div className={styles.inputWrap}>
                <span className={styles.inputIcon}><MdAlternateEmail size={16} /></span>
                <input id="email" type="email" placeholder="you@example.com" autoComplete="email" />
              </div>
            </div>

            {/* Course */}
            <div className={styles.field}>
              <label htmlFor="course">Select course</label>
              <div className={styles.inputWrap}>
                <span className={styles.inputIcon}><MdSchool size={16} /></span>
                <select id="course" defaultValue="">
                  <option value="" disabled>— Choose a program —</option>
                  <option value="django">Django Backend Mastery</option>
                  <option value="fullstack">Full Stack Web Development</option>
                  <option value="sysdesign">System Design</option>
                </select>
              </div>
            </div>

            {/* Message */}
            <div className={styles.field}>
              <label htmlFor="message">Why do you want to join?</label>
              <div className={`${styles.inputWrap} ${styles.textareaWrap}`}>
                <span className={`${styles.inputIcon} ${styles.inputIconTop}`}>
                  <MdChatBubbleOutline size={16} />
                </span>
                <textarea id="message" rows={4} placeholder="Tell us about your goals and background..." />
              </div>
            </div>

            <button type="submit" className={styles.submitBtn}>
              <MdSend size={17} />
              Submit Application
            </button>
          </form>

          <p className={styles.privacy}>
            <MdLock size={13} />
            Your data is used solely for admission purposes and kept private.
          </p>
        </div>

      </div>
    </div>
  );
}