"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import {
  MdHome,
  MdPerson,
  MdRocketLaunch,
  MdSchool,
  MdMail,
  MdClose,
  MdMenu,
  MdArrowForward,
} from "react-icons/md";
import { FiCode } from "react-icons/fi";
import styles from "./Navbar.module.css";

const navLinks = [
  { href: "/",         label: "Home",     icon: <MdHome size={16} />         },
  { href: "/about",    label: "About",    icon: <MdPerson size={16} />        },
  { href: "/projects", label: "Projects", icon: <FiCode size={15} />          },
  { href: "/training", label: "Training", icon: <MdSchool size={16} />        },
  { href: "/lead",     label: "Contact",  icon: <MdMail size={16} />          },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <nav className={styles.nav}>
        <div className={styles.inner}>

          {/* ── Logo ── */}
          <Link href="/" className={styles.logo}>
            {/* Replace /logo.png with your actual logo path */}
            <Image
              src="/images/logo.png"
              alt="Next Code logo"
              width={70}
              height={70}
              className={styles.logoImg}
              priority
            />
            <div className={styles.logoText}>
              <span className={styles.logoName}>Al-Noor <br/>Training &amp; Solutions</span>
              <span className={styles.logoPhone}></span>
            </div>
          </Link>

          {/* ── Desktop links ── */}
          <div className={styles.desktopLinks}>
            {navLinks.map(({ href, label, icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={`${styles.navLink} ${active ? styles.navLinkActive : ""}`}
                >
                  <span className={styles.navLinkIcon}>{icon}</span>
                  {label}
                  {active && <span className={styles.activeDot} />}
                </Link>
              );
            })}
          </div>

          {/* ── CTA + hamburger ── */}
          <div className={styles.rightSlot}>
            <Link href="/lead" className={styles.ctaBtn}>
              <MdRocketLaunch size={15} />
              Get Started
              <MdArrowForward size={14} />
            </Link>

            <button
              className={styles.hamburger}
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
              aria-expanded={open}
            >
              {open ? <MdClose size={24} /> : <MdMenu size={24} />}
            </button>
          </div>

        </div>

        {/* ── Mobile drawer ── */}
        <div className={`${styles.mobileMenu} ${open ? styles.mobileMenuOpen : ""}`}>
          <div className={styles.mobileLinks}>
            {navLinks.map(({ href, label, icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className={`${styles.mobileLink} ${active ? styles.mobileLinkActive : ""}`}
                >
                  <span className={styles.mobileLinkIcon}>{icon}</span>
                  {label}
                  {active && <MdArrowForward size={14} className={styles.mobileArrow} />}
                </Link>
              );
            })}

            <Link
              href="/lead"
              onClick={() => setOpen(false)}
              className={styles.mobileCtaBtn}
            >
              <MdRocketLaunch size={15} />
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Spacer so page content clears fixed navbar */}
      <div className={styles.navSpacer} />
    </>
  );
}