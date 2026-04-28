"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { ExternalLink, Globe, Mail, MapPin, Phone } from "lucide-react";

/** Add profile URLs when ready; empty string shows label only (not a broken link). */
const PROFILE = {
  linkedin: "",
  github: "",
  portfolioSite: "",
} as const;

const skills = {
  languages: "TypeScript, JavaScript, HTML, CSS, Python, Java",
  frameworks:
    "React, Tailwind CSS, Node.js, Express, MongoDB, Redux, Axios, Adonis",
  cloud: "AWS S3, AWS Lambda, Google Cloud Services",
  testing: "Jest, Sonarlint, PMD analysis, unit testing",
  vcs: "Git / GitHub",
  collaboration: "Figma, Jira, Slack, Notion, Trello",
  cicd: "GitHub Actions",
};

const skillLabels: Record<keyof typeof skills, string> = {
  languages: "Languages",
  frameworks: "Frameworks",
  cloud: "Cloud",
  testing: "Testing",
  vcs: "Version control",
  collaboration: "Collaboration",
  cicd: "CI/CD",
};

type Job = {
  company: string;
  title: string;
  range: string;
  stack: string;
  bullets: string[];
};

const experience: Job[] = [
  {
    company: "Preplocal",
    title: "Junior Software Engineer",
    range: "Nov 2024 – Present",
    stack:
      "JavaScript, Bubble.io, Make.com, APITemplate, Google Cloud Services",
    bullets: [
      "Designed and optimized delivery route algorithms, improving logistics efficiency by 40%.",
      "Architected complex data structures for companies to add a notion of brands.",
      "Implemented workflow automation and enhanced system responsiveness.",
    ],
  },
  {
    company: "Meyd.it",
    title: "Full Stack Software Engineer",
    range: "May 2024 – Oct 2024",
    stack:
      "TypeScript, JavaScript, React, Node.js, Adonis.js, PostgreSQL, Stripe, AWS",
    bullets: [
      "Integrated an escrow account infrastructure and managed Stripe for payments, payouts, and compliance.",
      "Developed critical backend services and optimized checkout processes for accuracy and efficiency.",
      "Conducted code reviews and approved pull requests in GitHub in an agile environment.",
    ],
  },
  {
    company: "EZiD",
    title: "Full Stack Software Engineer",
    range: "Jan 2023 – Feb 2023",
    stack: "MERN (MongoDB, Express, React, Node.js), Stripe, JavaScript, HTML, CSS",
    bullets: [
      "Integrated a custom subscription payment model using Stripe API, ensuring secure transactions.",
      "Designed an intuitive front end for EZiD’s developer portal, prioritizing user experience.",
      "Facilitated cross-functional collaboration, ensuring alignment with project objectives.",
    ],
  },
  {
    company: "Brainybucks",
    title: "Project Lead and Software Engineer",
    range: "Feb 2023 – Jul 2023",
    stack:
      "MERN (MongoDB, Express, React, Node.js), Axios, JavaScript, HTML, CSS",
    bullets: [
      "Led the development of a team of four students to a successful launch of a responsive website.",
      "Achieved an outstanding SEO score of 95, expanding online visibility and market reach.",
      "Managed project scope and delivery, maintaining alignment with stakeholder goals.",
    ],
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  animate: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  },
};

const staggerParent = {
  initial: {},
  animate: {
    transition: { staggerChildren: 0.06 },
  },
};

function SocialLink({
  href,
  label,
  icon: Icon,
}: {
  href: string;
  label: string;
  icon: LucideIcon;
}) {
  const pill =
    "rounded-full border px-3 py-1.5 text-xs font-medium transition-all duration-300";
  if (!href) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 ${pill} border-zinc-200/90 bg-white/40 text-zinc-500 shadow-sm dark:border-zinc-700/90 dark:bg-zinc-900/40 dark:text-zinc-400`}
      >
        <Icon className="size-3.5 shrink-0 opacity-70" aria-hidden />
        {label}
      </span>
    );
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 ${pill} border-emerald-200/80 bg-emerald-50/90 text-emerald-900 shadow-md shadow-emerald-900/5 hover:-translate-y-0.5 hover:border-emerald-400/80 hover:shadow-lg dark:border-emerald-800/80 dark:bg-emerald-950/50 dark:text-emerald-100 dark:shadow-emerald-950/40`}
    >
      <Icon className="size-3.5 shrink-0" aria-hidden />
      {label}
    </a>
  );
}

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-8 flex items-center gap-4">
      <span className="hidden h-px flex-1 bg-linear-to-r from-transparent via-emerald-400/40 to-transparent sm:block dark:via-emerald-500/30" />
      <h2 className="shrink-0 text-[0.65rem] font-bold uppercase tracking-[0.22em] text-emerald-700 dark:text-emerald-400">
        {children}
      </h2>
      <span className="h-px flex-1 bg-linear-to-r from-emerald-400/50 via-emerald-400/25 to-transparent dark:from-emerald-500/40 dark:via-emerald-500/15" />
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative isolate flex min-h-full flex-1 flex-col overflow-hidden bg-zinc-100 text-zinc-900 dark:bg-zinc-950 dark:text-zinc-50">
      {/* Ambient depth */}
      <div
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
        aria-hidden
      >
        <div className="absolute -top-32 left-1/2 h-[480px] w-[900px] -translate-x-1/2 rounded-[100%] bg-linear-to-b from-emerald-400/25 via-teal-400/10 to-transparent blur-3xl dark:from-emerald-500/20 dark:via-teal-600/10" />
        <div className="absolute top-[35%] -right-24 h-[420px] w-[420px] rounded-full bg-teal-400/15 blur-[100px] dark:bg-teal-500/12" />
        <div className="absolute bottom-0 left-[-15%] h-[380px] w-[380px] rounded-full bg-emerald-500/10 blur-[90px] dark:bg-emerald-600/15" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_-30%,rgba(16,185,129,0.12),transparent_55%)] dark:bg-[radial-gradient(ellipse_120%_80%_at_50%_-30%,rgba(16,185,129,0.18),transparent_55%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(250,250,250,0.85)_100%)] dark:bg-[linear-gradient(to_bottom,transparent,rgba(9,9,11,0.92)_85%)]" />
      </div>

      <motion.header
        className="relative px-6 pb-10 pt-14 sm:pb-14 sm:pt-20"
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }}
      >
        <div className="relative mx-auto max-w-3xl">
          <div className="absolute -inset-4 rounded-[2rem] bg-linear-to-br from-white/90 via-white/60 to-emerald-50/40 shadow-[0_1px_0_0_rgba(255,255,255,0.7)_inset,0_24px_80px_-24px_rgba(16,185,129,0.35)] ring-1 ring-emerald-500/15 backdrop-blur-xl dark:from-zinc-900/90 dark:via-zinc-900/70 dark:to-emerald-950/30 dark:shadow-[0_24px_80px_-24px_rgba(0,0,0,0.85)] dark:ring-emerald-500/10" />
          <div className="relative rounded-[1.65rem] border border-white/80 bg-white/75 p-8 shadow-xl shadow-zinc-900/[0.06] ring-1 ring-zinc-900/[0.04] backdrop-blur-md dark:border-zinc-700/60 dark:bg-zinc-900/75 dark:shadow-black/40 dark:ring-white/[0.06] sm:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-600 dark:text-emerald-400">
              Portfolio
            </p>
            <h1 className="mt-3 bg-linear-to-br from-zinc-900 via-zinc-800 to-zinc-600 bg-clip-text text-4xl font-semibold tracking-tight text-transparent sm:text-5xl dark:from-white dark:via-zinc-100 dark:to-zinc-400">
              Murtaza Aziz
            </h1>
            <p className="mt-3 max-w-xl text-lg leading-relaxed text-zinc-600 dark:text-zinc-400">
              Software Engineer / Full Stack Web Developer
            </p>
            <div className="mt-8 flex flex-col gap-3 text-sm text-zinc-600 dark:text-zinc-400 sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-8 sm:gap-y-3">
              <span className="inline-flex items-center gap-2 rounded-lg bg-zinc-500/5 px-2 py-1 dark:bg-white/5">
                <MapPin
                  className="size-4 shrink-0 text-emerald-600 dark:text-emerald-400"
                  aria-hidden
                />
                Sydney, NSW
              </span>
              <a
                className="inline-flex items-center gap-2 rounded-lg px-2 py-1 font-medium text-zinc-800 transition-colors hover:bg-emerald-500/10 hover:text-emerald-700 dark:text-zinc-200 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-300"
                href="tel:+61493416213"
              >
                <Phone className="size-4 shrink-0" aria-hidden />
                +61 493 416 213
              </a>
              <a
                className="inline-flex items-center gap-2 rounded-lg px-2 py-1 font-medium text-zinc-800 transition-colors hover:bg-emerald-500/10 hover:text-emerald-700 dark:text-zinc-200 dark:hover:bg-emerald-500/15 dark:hover:text-emerald-300"
                href="mailto:murtaza.aziz101@gmail.com"
              >
                <Mail className="size-4 shrink-0" aria-hidden />
                murtaza.aziz101@gmail.com
              </a>
            </div>
            <div className="mt-8 flex flex-wrap gap-2 border-t border-zinc-200/80 pt-8 dark:border-zinc-600/60">
              <SocialLink
                href={PROFILE.linkedin}
                label="LinkedIn"
                icon={ExternalLink}
              />
              <SocialLink
                href={PROFILE.github}
                label="GitHub"
                icon={ExternalLink}
              />
              <SocialLink
                href={PROFILE.portfolioSite}
                label="Portfolio"
                icon={Globe}
              />
            </div>
          </div>
        </div>
      </motion.header>

      <main className="relative mx-auto w-full max-w-3xl flex-1 px-6 pb-20">
        <motion.section
          className="mb-20"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-60px" }}
          variants={staggerParent}
        >
          <SectionTitle>Technical skills</SectionTitle>
          <div className="grid gap-3 sm:grid-cols-2">
            {(Object.keys(skills) as (keyof typeof skills)[]).map((key) => (
              <motion.div
                key={key}
                variants={fadeUp}
                className="group rounded-2xl border border-zinc-200/90 bg-white/70 p-4 shadow-lg shadow-zinc-900/[0.04] ring-1 ring-zinc-900/[0.03] backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-300/60 hover:shadow-xl hover:shadow-emerald-900/[0.07] dark:border-zinc-700/70 dark:bg-zinc-900/65 dark:shadow-black/30 dark:ring-white/[0.05] dark:hover:border-emerald-600/40 dark:hover:shadow-emerald-950/30"
              >
                <div className="text-[0.7rem] font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                  {skillLabels[key]}
                </div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {skills[key]}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section
          className="mb-20"
          initial="initial"
          whileInView="animate"
          viewport={{ once: true, margin: "-60px" }}
          variants={{
            initial: {},
            animate: {
              transition: { staggerChildren: 0.09 },
            },
          }}
        >
          <SectionTitle>Work experience</SectionTitle>
          <ul className="relative space-y-6 border-l-2 border-emerald-200/80 pl-8 dark:border-emerald-900/80">
            <span
              className="pointer-events-none absolute -left-[9px] top-8 bottom-8 w-4 bg-linear-to-b from-emerald-400/30 via-transparent to-teal-400/20 blur-md dark:from-emerald-600/25 dark:to-teal-700/15"
              aria-hidden
            />
            {experience.map((job) => (
              <motion.li
                key={`${job.company}-${job.range}`}
                variants={fadeUp}
                className="relative scroll-mt-28 rounded-2xl border border-zinc-200/90 bg-linear-to-br from-white/95 via-white/85 to-emerald-50/30 p-6 shadow-[0_12px_40px_-16px_rgba(15,118,110,0.15)] ring-1 ring-zinc-900/[0.04] backdrop-blur-md transition hover:shadow-[0_20px_50px_-20px_rgba(16,185,129,0.2)] dark:border-zinc-700/70 dark:from-zinc-900/95 dark:via-zinc-900/85 dark:to-emerald-950/25 dark:shadow-black/40 dark:ring-white/[0.05] dark:hover:shadow-[0_24px_60px_-24px_rgba(16,185,129,0.15)]"
              >
                <span className="absolute -left-[calc(2rem+7px)] top-8 flex size-3 items-center justify-center rounded-full border-2 border-emerald-400 bg-white shadow-[0_0_12px_rgba(16,185,129,0.45)] dark:border-emerald-500 dark:bg-zinc-950 dark:shadow-emerald-500/30" />
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                      {job.title}
                    </h3>
                    <p className="mt-0.5 font-medium text-emerald-700 dark:text-emerald-400">
                      {job.company}
                    </p>
                  </div>
                  <p className="mt-2 shrink-0 rounded-md bg-zinc-500/10 px-2.5 py-1 text-xs font-medium tabular-nums text-zinc-600 ring-1 ring-zinc-500/10 dark:bg-white/5 dark:text-zinc-400 dark:ring-white/10 sm:mt-0">
                    {job.range}
                  </p>
                </div>
                <p className="mt-4 rounded-lg bg-zinc-500/[0.06] px-3 py-2 text-sm text-zinc-600 ring-1 ring-zinc-500/10 dark:bg-white/[0.04] dark:text-zinc-400 dark:ring-white/[0.06]">
                  <span className="font-semibold text-zinc-700 dark:text-zinc-300">
                    Stack:{" "}
                  </span>
                  {job.stack}
                </p>
                <ul className="mt-4 space-y-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {job.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span className="mt-2 size-1.5 shrink-0 rounded-full bg-emerald-500/70 dark:bg-emerald-400/80" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </motion.li>
            ))}
          </ul>
        </motion.section>

        <motion.section
          className="mb-20"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
        >
          <SectionTitle>Personal projects</SectionTitle>
          <article className="rounded-2xl border border-zinc-200/90 bg-linear-to-br from-white/90 via-white/80 to-teal-50/25 p-6 shadow-xl shadow-teal-900/[0.06] ring-1 ring-zinc-900/[0.04] backdrop-blur-sm dark:border-zinc-700/70 dark:from-zinc-900/90 dark:via-zinc-900/80 dark:to-teal-950/20 dark:shadow-black/35 dark:ring-white/[0.05]">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              Recipe recommendation application
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              Stack: MERN (MongoDB, Express, React, Node.js), Axios,
              Spoonacular, JavaScript, HTML, CSS
            </p>
            <ul className="mt-5 space-y-2.5 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
              <li className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-500/70" />
                Developed an intuitive user interface with React and Node.js,
                enhancing user engagement.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-500/70" />
                Implemented dynamic ingredient highlighting, improving user
                comprehension.
              </li>
              <li className="flex gap-3">
                <span className="mt-2 size-1.5 shrink-0 rounded-full bg-teal-500/70" />
                Leveraged React hooks and mapping techniques for efficient data
                management and seamless UX.
              </li>
            </ul>
          </article>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] as const }}
        >
          <SectionTitle>Education</SectionTitle>
          <div className="rounded-2xl border border-zinc-200/90 bg-white/75 p-6 shadow-lg shadow-zinc-900/[0.05] ring-1 ring-zinc-900/[0.03] backdrop-blur-sm dark:border-zinc-700/70 dark:bg-zinc-900/70 dark:shadow-black/30 dark:ring-white/[0.05]">
            <h3 className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
              Macquarie University
            </h3>
            <p className="mt-2 inline-flex rounded-md bg-emerald-500/10 px-2 py-1 text-xs font-medium text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-300">
              Graduated July 2023
            </p>
            <p className="mt-4 leading-relaxed text-zinc-700 dark:text-zinc-300">
              Bachelor of Science in Information Technology — major: Web and
              Mobile App Development
            </p>
          </div>
        </motion.section>
      </main>

      <footer className="relative border-t border-zinc-200/80 bg-linear-to-t from-zinc-100/95 to-transparent px-6 py-10 text-center text-sm text-zinc-500 backdrop-blur-sm dark:border-zinc-800/80 dark:from-zinc-950/95 dark:text-zinc-500">
        <p>Murtaza Aziz — Sydney, NSW</p>
      </footer>
    </div>
  );
}
