import Link from "next/link";
import {
  FaFacebook,
  FaLinkedin,
  FaGithub,
  FaYoutube,
  FaTwitter,
  FaInstagram,
  FaWhatsapp,
} from "react-icons/fa";
import {
  MdHome,
  MdPerson,
  MdCode,
  MdSchool,
  MdMail,
  MdPhone,
  MdLocationOn,
  MdAccessTime,
  MdRocketLaunch,
  MdCalendarMonth,
  MdFolder,
  MdSupportAgent,
  MdHealthAndSafety,
  MdArrowForward,
  MdVerified,
} from "react-icons/md";
import { FiCode } from "react-icons/fi";
import styles from "./Footer.module.css";

const quickLinks = [
  { href: "/",         label: "Home",        icon: <MdHome size={14} />         },
  { href: "/about",    label: "About Us",     icon: <MdPerson size={14} />       },
  { href: "/projects", label: "Projects",     icon: <FiCode size={13} />         },
  { href: "/training", label: "Training",     icon: <MdSchool size={14} />       },
  { href: "/lead",     label: "Apply Now",    icon: <MdRocketLaunch size={14} /> },
];

const services = [
  { href: "/training", label: "Django Backend Mastery",      icon: <MdCode size={14} />          },
  { href: "/training", label: "Full Stack Web Development",  icon: <MdFolder size={14} />        },
  { href: "/training", label: "Real World System Design",    icon: <MdCalendarMonth size={14} /> },
  { href: "/lead",     label: "Business Automation",         icon: <MdSupportAgent size={14} />  },
  { href: "/lead",     label: "Healthcare Software",         icon: <MdHealthAndSafety size={14} />},
];

const socials = [
  { icon: <FaFacebook size={18} />,  href: "#", label: "Facebook",  cls: styles.socialFacebook  },
  { icon: <FaTwitter size={18} />,   href: "#", label: "Twitter",   cls: styles.socialTwitter   },
  { icon: <FaInstagram size={18} />, href: "#", label: "Instagram", cls: styles.socialInstagram },
  { icon: <FaLinkedin size={18} />,  href: "#", label: "LinkedIn",  cls: styles.socialLinkedin  },
  { icon: <FaGithub size={18} />,    href: "#", label: "GitHub",    cls: styles.socialGithub    },
  { icon: <FaYoutube size={18} />,   href: "#", label: "YouTube",   cls: styles.socialYoutube   },
];

const contactItems = [
  { icon: <MdLocationOn size={16} />, text: "Johar Town, Lahore, Pakistan"  },
  { icon: <MdPhone size={16} />,      text: "+92 333 7854361",  href: "tel:+923337854361"             },
  { icon: <MdMail size={16} />,       text: "nextcode8888@gmail.com", href: "mailto:nextcode8888@gmail.com" },
  { icon: <MdAccessTime size={16} />, text: "Mon – Sat, 9 am – 6 pm PKT"   },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>

      {/* ── Top CTA strip ── */}
      <div className={styles.ctaStrip}>
        <div className={styles.ctaStripInner}>
          <div>
            <p className={styles.ctaStripEyebrow}>
              <MdVerified size={13} /> Ready to start your journey?
            </p>
            <h3 className={styles.ctaStripTitle}>
              Let's build something valuable together
            </h3>
          </div>
          <div className={styles.ctaStripButtons}>
            <Link href="/lead" className={styles.ctaBtnPrimary}>
              <MdRocketLaunch size={15} /> Get Started
            </Link>
            <a
              href="https://wa.me/923337854361?text=Hello, I need help."
              target="_blank"
              rel="noopener noreferrer"
              className={styles.ctaBtnWhatsapp}
            >
              <FaWhatsapp size={16} /> WhatsApp Us
            </a>
          </div>
        </div>
      </div>

      {/* ── Main grid ── */}
      <div className={styles.mainGrid}>

        {/* Col 1 — Brand */}
        <div className={styles.brandCol}>
          <div className={styles.brandName}>Next Code</div>
          <p className={styles.brandTagline}>
            Software Development Company &amp; Training Institute providing
            real-world solutions and professional training in Lahore, Pakistan.
          </p>

          {/* Stats */}
          <div className={styles.statRow}>
            <div className={styles.statItem}>
              <span className={styles.statVal}>500+</span>
              <span className={styles.statLabel}>Students</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.statItem}>
              <span className={styles.statVal}>92%</span>
              <span className={styles.statLabel}>Placement</span>
            </div>
            <div className={styles.statDivider} />
            <div className={styles.statItem}>
              <span className={styles.statVal}>10+</span>
              <span className={styles.statLabel}>Yrs Exp.</span>
            </div>
          </div>

          {/* Socials */}
          <div className={styles.socialRow}>
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                aria-label={s.label}
                className={`${styles.socialBtn} ${s.cls}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                {s.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Col 2 — Quick Links */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Quick Links</h4>
          <ul className={styles.linkList}>
            {quickLinks.map(({ href, label, icon }) => (
              <li key={label}>
                <Link href={href} className={styles.footerLink}>
                  <span className={styles.footerLinkIcon}>{icon}</span>
                  {label}
                  <MdArrowForward size={12} className={styles.footerLinkArrow} />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3 — Services */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Our Services</h4>
          <ul className={styles.linkList}>
            {services.map(({ href, label, icon }) => (
              <li key={label}>
                <Link href={href} className={styles.footerLink}>
                  <span className={styles.footerLinkIcon}>{icon}</span>
                  {label}
                  <MdArrowForward size={12} className={styles.footerLinkArrow} />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4 — Contact */}
        <div className={styles.col}>
          <h4 className={styles.colTitle}>Contact Us</h4>
          <ul className={styles.contactList}>
            {contactItems.map(({ icon, text, href }) => (
              <li key={text} className={styles.contactItem}>
                <span className={styles.contactIcon}>{icon}</span>
                {href
                  ? <a href={href} className={styles.contactLink}>{text}</a>
                  : <span className={styles.contactText}>{text}</span>
                }
              </li>
            ))}
          </ul>
          {/* Doctor Dairy project credit */}
          <div className={styles.projectBadge}>
            <MdHealthAndSafety size={14} />
            <span>Live Project: <a href="https://doctordairy.com" target="_blank" rel="noopener noreferrer" className={styles.projectLink}>doctordairy.com</a></span>
          </div>
        </div>

      </div>

      {/* ── Bottom bar ── */}
      <div className={styles.bottomBar}>
        <p className={styles.copyright}>
          © {new Date().getFullYear()} Alhamd Solutions. All rights reserved.
        </p>
        <p className={styles.madeBy}>
          Developed by{" "}
          <a href="tel:+923337854361" className={styles.devLink}>
            Mehmood Qadir
          </a>
          {" "}·{" "}
          <a href="tel:+923337854361" className={styles.devLink}>
            +92 333 7854361
          </a>
        </p>
      </div>

    </footer>
  );
}