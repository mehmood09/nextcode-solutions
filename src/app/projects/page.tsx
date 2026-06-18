import Link from "next/link";
import {
  FiFolder,
  FiLayers,
  FiCode,
  FiExternalLink,
  FiGithub,
  FiArrowUpRight,
  FiDatabase,
  FiVideo,
  FiCpu,
} from "react-icons/fi";
import {
  SiDjango,
  SiPython,
  SiReact,
  SiNextdotjs,
  SiPostgresql,
  SiMysql,
  SiTypescript,
  SiJavascript,
  SiTailwindcss,
} from "react-icons/si";
import styles from "./Projects.module.css";

const projects = [
  {
    title: "Doctor Patient System",
    description:
      "Full-stack healthcare platform with video consultation, appointments, and dashboards.",
    tech: ["Django", "WebRTC", "SQL"],

    demoUrl: "https://your-demo-url.com",
    githubUrl: "https://github.com/yourusername/doctor-system",
    caseStudyUrl: "/projects/doctor-system",
  },
  {
    title: "AI Student ERP",
    description:
      "Smart ERP system for student management, automation, and reporting.",
    tech: ["Django", "AI Logic", "SQL"],

    demoUrl: "#",
    githubUrl: "#",
    caseStudyUrl: "/projects/ai-student-erp",
  },
  {
    title: "Medical Inventory System",
    description:
      "Healthcare inventory management system for medicines, stock monitoring, suppliers, and expiry tracking.",
    tech: ["Django", "SQL Server"],

    demoUrl: "#",
    githubUrl: "#",
    caseStudyUrl: "/projects/medical-inventory-system",
  },
  {
    title: "Online Student Portal",
    description:
      "Student self-service portal for profiles, assignments, attendance, results, and academic records.",
    tech: ["Django", "SQL Server"],

    demoUrl: "#",
    githubUrl: "#",
    caseStudyUrl: "#", 
  },
  {
    title: "Inventory System",
    description:
      "Business inventory management with reporting and stock control.",
    tech: ["Django", "SQL Server"],

    demoUrl: "#",
    githubUrl: "#",
    caseStudyUrl: "#",
  },
  {
    title: "Restaurant Management System",
    description:
      "Restaurant operations platform with order management, billing, menu control, and reporting.",
    tech: ["Django", "SQL Server"],

    demoUrl: "#",
    githubUrl: "#",
    caseStudyUrl: "#",
  },
];

// Maps each tech tag to a recognizable brand/category icon.
// Falls back to a generic code icon for anything not listed here,
// so adding new tech tags later never breaks the UI.
const techIconMap = {
  django: SiDjango,
  python: SiPython,
  react: SiReact,
  "next.js": SiNextdotjs,
  nextjs: SiNextdotjs,
  sql: FiDatabase,
  "sql server": FiDatabase,
  postgresql: SiPostgresql,
  mysql: SiMysql,
  typescript: SiTypescript,
  javascript: SiJavascript,
  tailwind: SiTailwindcss,
  webrtc: FiVideo,
  "ai logic": FiCpu,
};

function getTechIcon(tech: string): React.ElementType { 
  return techIconMap[tech.toLowerCase() as keyof typeof techIconMap] ?? FiCode;
}

export default function Page() {
  return (
    <section id="projects" className="px-6 py-20">
      {/* Section heading */}
      <div className="max-w-2xl mx-auto text-center mb-16">
        <span className="inline-flex items-center gap-2 text-[11px] font-semibold tracking-widest uppercase text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 rounded-full px-4 py-1.5">
          <FiLayers className="w-3.5 h-3.5" />
          Selected Work
        </span>

        <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mt-5">
          Projects That Deliver{" "}
          <span className="text-emerald-600 dark:text-emerald-400">
            Results
          </span>
        </h2>

        <p className="mt-4 text-slate-500 dark:text-slate-400">
          A selection of full-stack systems built for real clients across
          healthcare, education, and retail.
        </p>
      </div>

      {/* Card grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {projects.map((p, index) => (
          <div key={index} className="group relative rounded-3xl">
            {/* Animated multicolor border ring — visible on hover only */}
            <div
              className={`${styles.cardGlowBorder} absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              aria-hidden="true"
            />

            {/* Card body */}
            <div className="relative h-full flex flex-col rounded-3xl overflow-hidden bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm group-hover:shadow-2xl group-hover:shadow-emerald-900/10 transition-all duration-500 group-hover:-translate-y-1.5">
              {/* Navy gradient header */}
              <div className="relative px-6 pt-6 pb-10 bg-gradient-to-br from-[#0B1F3A] via-[#102E2C] to-[#0F766E] overflow-hidden">
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-emerald-400/20 rounded-full blur-2xl" />
                <div className="relative flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-emerald-300 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full px-3 py-1">
                    <FiFolder className="w-3 h-3" />
                    Case Study
                  </span>
                  <span className="inline-flex items-center gap-1 text-[11px] text-emerald-200/80">
                    <FiLayers className="w-3 h-3" />
                    {p.tech.length} stack
                  </span>
                </div>
              </div>

              {/* Floating icon badge bridging header & body */}
              <div className="relative px-6">
                <div className="absolute -top-7 left-6 w-14 h-14 rounded-2xl bg-white dark:bg-slate-800 shadow-lg ring-1 ring-slate-100 dark:ring-slate-700 flex items-center justify-center">
                  <FiCode className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
                </div>
              </div>

              {/* Content */}
              <div className="px-6 pt-10 pb-6 flex flex-col flex-1">
                <h3 className="font-serif text-xl font-bold text-slate-900 dark:text-white group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors duration-300">
                  {p.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {p.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {p.tech.map((t, i) => {
                    const Icon = getTechIcon(t);
                    return (
                      <span
                        key={i}
                        className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1.5 rounded-lg bg-emerald-50 dark:bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-100 dark:border-emerald-500/20"
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {t}
                      </span>
                    );
                  })}
                </div>

                {/* Actions */}
                <div className="mt-6 flex items-center gap-2 border-t border-slate-100 dark:border-slate-800 pt-5">
                  {p.demoUrl && (
                    <a
                      href={p.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-sm font-semibold shadow-sm shadow-emerald-500/30 hover:shadow-md hover:shadow-emerald-500/40 hover:-translate-y-0.5 transition-all duration-300"
                    >
                      <FiExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}

                  {p.githubUrl && (
                    <a
                      href={p.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${p.title} source on GitHub`}
                      className="inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors duration-300"
                    >
                      <FiGithub className="w-4 h-4" />
                    </a>
                  )}

                  {p.caseStudyUrl && (
                    <Link
                      href={p.caseStudyUrl}
                      className="inline-flex items-center gap-1 text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors duration-300 px-2"
                    >
                      Details
                      <FiArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}