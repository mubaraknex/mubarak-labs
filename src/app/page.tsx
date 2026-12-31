"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

const focusAreas = [
  {
    number: "01",
    title: "Artificial Intelligence",
    description:
      "Exploring intelligent systems and practical AI-powered experiences.",
  },
  {
    number: "02",
    title: "Digital Products",
    description:
      "Building thoughtful digital experiences, tools, and applications.",
  },
  {
    number: "03",
    title: "Creative Technology",
    description:
      "Combining technology and creativity to explore new possibilities.",
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const reduceMotion = useReducedMotion();

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);

  const smoothX = useSpring(pointerX, { stiffness: 55, damping: 22 });
  const smoothY = useSpring(pointerY, { stiffness: 55, damping: 22 });

  const spaceX = useTransform(smoothX, [-1, 1], [12, -12]);
  const spaceY = useTransform(smoothY, [-1, 1], [9, -9]);

  const reveal = (delay = 0) => ({
    initial: reduceMotion ? false : { opacity: 0, y: 28 },
    whileInView: reduceMotion
      ? undefined
      : { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.2 },
    transition: { duration: 0.7, delay, ease: "easeOut" as const },
  });

  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-[#F5F5F5]">
      {/* Navigation */}
      <header className="relative z-50 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-6 md:px-10 md:py-7">
        <Link
          href="/"
          aria-label="MUBARAK.LABS home"
          className="text-xl font-semibold tracking-[-0.06em]"
        >
          MUBARAK<span className="text-violet-400">.</span>
          <span className="ml-1 text-xs font-normal tracking-[0.18em] text-zinc-500">
            LABS
          </span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-zinc-400 transition-colors duration-300 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full border border-white/15 px-5 py-2.5 text-sm transition-all duration-300 hover:border-violet-400 hover:bg-violet-400/10 sm:inline-flex"
          >
            Let&apos;s Talk <span className="ml-2">&#x2197;</span>
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-xl text-zinc-200 md:hidden"
          >
            {menuOpen ? "Ã—" : "â˜°"}
          </button>
        </div>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              initial={reduceMotion ? false : { opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="absolute left-4 right-4 top-[76px] rounded-2xl border border-white/10 bg-[#111111]/95 p-5 shadow-2xl backdrop-blur-xl md:hidden"
            >
              <div className="flex flex-col">
                {navigation.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="border-b border-white/[0.06] py-4 text-sm text-zinc-300 transition-colors hover:text-violet-300 last:border-0"
                  >
                    {item.label}
                  </a>
                ))}
                <a
                  href="#contact"
                  onClick={() => setMenuOpen(false)}
                  className="mt-4 rounded-xl bg-violet-600 px-5 py-3 text-center text-sm font-medium text-white"
                >
                  Let&apos;s Talk
                </a>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Hero */}
      <section onPointerMove={(event) => {
          if (reduceMotion || event.pointerType === "touch") return;
          const rect = event.currentTarget.getBoundingClientRect();
          pointerX.set(((event.clientX - rect.left) / rect.width - 0.5) * 2);
          pointerY.set(((event.clientY - rect.top) / rect.height - 0.5) * 2);
        }}
        onPointerLeave={() => {
          pointerX.set(0);
          pointerY.set(0);
        }}
        className="relative mx-auto grid min-h-[760px] w-full max-w-7xl items-center gap-12 px-6 pb-20 pt-16 md:grid-cols-2 md:gap-10 md:px-10 md:py-24">
        <div className="hero-grid pointer-events-none absolute inset-0 opacity-70" />

        <motion.div style={{ x: spaceX, y: spaceY }}
  className="infinite-space pointer-events-none absolute inset-0 overflow-hidden"
  aria-hidden="true"
>
  <div className="space-nebula space-nebula-one" />
  <div className="space-nebula space-nebula-two" />

  <div className="space-orbit space-orbit-one">
    <span />
  </div>
  <div className="space-orbit space-orbit-two">
    <span />
  </div>
  <div className="space-orbit space-orbit-three">
    <span />
  </div>

  <div className="space-core" />

  <span className="space-particle particle-one" />
  <span className="space-particle particle-two" />
  <span className="space-particle particle-three" />
  <span className="space-particle particle-four" />
</motion.div>

        <div className="pointer-events-none absolute left-[10%] top-[15%] h-80 w-80 rounded-full bg-violet-700/10 blur-[120px]" />

        {/* Hero copy */}
        <div className="relative z-10">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2"
          >
            <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_12px_#A78BFA]" />
            <span className="text-[10px] tracking-[0.16em] text-zinc-400 sm:text-xs">
              AI & DIGITAL INNOVATION
            </span>
          </motion.div>

          <motion.h1
            initial={reduceMotion ? false : { opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: "easeOut" }}
            className="max-w-3xl text-[clamp(3.3rem,9vw,5.5rem)] font-semibold leading-[1.04] tracking-[-0.065em] md:text-7xl lg:text-[88px]"
          >
            Building
            <br />
            beyond
            <br />
            <span className="bg-gradient-to-r from-violet-300 via-violet-400 to-violet-600 bg-clip-text text-transparent">
              boundaries.
            </span>
          </motion.h1>

          <motion.p
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-8 max-w-lg text-base leading-8 text-zinc-400 md:text-lg"
          >
            Exploring the intersection of artificial intelligence,
            technology, and digital creativity to build meaningful
            solutions for tomorrow.
          </motion.p>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group rounded-full bg-violet-600 px-7 py-4 text-sm font-medium transition-all duration-300 hover:-translate-y-1 hover:bg-violet-500 hover:shadow-[0_10px_35px_rgba(124,58,237,0.25)]"
            >
              Explore Projects
              <span className="ml-2 inline-block transition-transform group-hover:translate-x-1">
                &#x2197;
              </span>
            </a>

            <a
              href="#about"
              className="rounded-full border border-white/15 px-7 py-4 text-sm text-zinc-300 transition-all duration-300 hover:border-white/40 hover:text-white"
            >
              Discover More
            </a>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.9 }}
            className="mt-16 hidden items-center gap-4 sm:flex"
          >
            <div className="h-px w-12 bg-violet-400/60" />
            <span className="text-[10px] tracking-[0.22em] text-zinc-600">
              THINK DIFFERENTLY. BUILD MEANINGFULLY.
            </span>
          </motion.div>
        </div>

        {/* Portrait composition */}
        <motion.div
          initial={
            reduceMotion
              ? false
              : { opacity: 0, scale: 0.94, x: 25 }
          }
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1.1, delay: 0.2, ease: "easeOut" }}
          className="relative mx-auto flex w-full max-w-[470px] items-center justify-center py-8 md:py-0"
        >
          {/* Ambient glow */}
          <div className="portrait-glow pointer-events-none absolute inset-[12%] rounded-full bg-violet-700/20 blur-[90px]" />

          {/* Outer orbital rings */}
          <div className="orbit-slow pointer-events-none absolute inset-[2%] rounded-full border border-violet-400/10">
            <span className="absolute left-[18%] top-[9%] h-2 w-2 rounded-full bg-violet-300 shadow-[0_0_15px_#A78BFA]" />
          </div>

          <div className="orbit-reverse pointer-events-none absolute inset-[10%] rounded-full border border-dashed border-white/[0.09]" />

          <div className="pointer-events-none absolute inset-[18%] rounded-full border border-violet-400/15" />

          {/* Portrait frame */}
          <div className="relative z-10 w-[76%] max-w-[350px]">
            <div className="absolute -inset-3 -z-10 rounded-[2rem] border border-violet-400/20" />

            <div className="portrait-frame relative aspect-[4/5] overflow-hidden border border-white/10 bg-[#15121c] shadow-[0_25px_100px_rgba(124,58,237,0.2)]">
              <Image
                src="/images/mubarak-new1.png"
                alt="Mubarak wearing sunglasses"
                fill
                priority
                sizes="(max-width: 767px) 76vw, 350px"
                className="object-cover object-center"
              />

              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
            </div>

            {/* Frame accents */}
            <div className="absolute -left-3 top-[18%] h-12 w-[2px] bg-gradient-to-b from-transparent via-violet-400 to-transparent" />
            <div className="absolute -right-3 bottom-[18%] h-12 w-[2px] bg-gradient-to-b from-transparent via-violet-400 to-transparent" />

            <div className="absolute -bottom-5 right-5 h-10 w-10 border-b border-r border-violet-400/70" />
          </div>

          {/* Floating THINK card */}
          <div className="float-card absolute right-0 top-[16%] z-20 rounded-xl border border-white/10 bg-[#111111]/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:right-[-1%]">
            <p className="text-[10px] tracking-[0.18em] text-zinc-500">
              THINK
            </p>
            <p className="mt-1 text-sm text-zinc-200">
              Beyond limits.
            </p>
          </div>

          {/* Floating CREATE card */}
          <div className="float-card-delayed absolute bottom-[12%] left-0 z-20 rounded-xl border border-white/10 bg-[#111111]/90 px-4 py-3 shadow-xl backdrop-blur-xl sm:left-[-2%]">
            <p className="text-[10px] tracking-[0.18em] text-zinc-500">
              CREATE
            </p>
            <p className="mt-1 text-sm text-zinc-200">
              What&apos;s next.
            </p>
          </div>

          {/* Small decorative label */}
          <div className="absolute bottom-[1%] right-[8%] z-20 hidden sm:block">
            <span className="text-[9px] tracking-[0.25em] text-violet-300/70">
              M / 2026
            </span>
          </div>
        </motion.div>
      </section>

      {/* Brand statement */}
      <section id="about" className="scroll-mt-20 border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 py-20 md:flex-row md:items-center md:px-10 md:py-24">
          <motion.div {...reveal()}>
            <p className="text-xs tracking-[0.25em] text-violet-400">
              OUR PHILOSOPHY
            </p>
            <h2 className="mt-4 text-2xl font-medium tracking-tight md:text-3xl">
              Ideas into impact.
            </h2>
          </motion.div>

          <motion.p
            {...reveal(0.15)}
            className="max-w-xl text-sm leading-7 text-zinc-500 md:text-base"
          >
            Technology is more than a tool. It is an opportunity to
            rethink possibilities, solve problems, and create
            something that matters.
          </motion.p>
        </div>
      </section>

      {/* Focus areas */}
      <section
        id="services"
        className="mx-auto max-w-7xl scroll-mt-20 px-6 py-24 md:px-10"
      >
        <motion.div {...reveal()}>
          <p className="text-xs tracking-[0.25em] text-violet-400">
            WHAT WE EXPLORE
          </p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
            Innovation in focus.
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {focusAreas.map((item, index) => (
            <motion.article
              key={item.number}
              {...reveal(index * 0.12)}
              whileHover={
                reduceMotion
                  ? undefined
                  : { y: -7, transition: { duration: 0.25 } }
              }
              className="group rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 transition-colors duration-300 hover:border-violet-400/40 hover:bg-violet-400/[0.04]"
            >
              <span className="text-sm text-violet-400">
                {item.number}
              </span>
              <h3 className="mt-12 text-xl font-medium">
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-zinc-500">
                {item.description}
              </p>
              <div className="mt-8 text-xl text-zinc-600 transition-all duration-300 group-hover:translate-x-1 group-hover:text-violet-400">
                &#x2197;
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="scroll-mt-20 border-y border-white/[0.08] bg-white/[0.015]"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10">
          <motion.div {...reveal()}>
            <p className="text-xs tracking-[0.25em] text-violet-400">
              SELECTED WORK
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
              Ideas in progress.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-500">
              A space for experiments, concepts, and future digital
              products. Project showcases will appear here as they
              develop.
            </p>
          </motion.div>

          <motion.div
            {...reveal(0.15)}
            className="group relative mt-10 overflow-hidden rounded-2xl border border-dashed border-white/15 px-6 py-20 text-center transition-colors duration-500 hover:border-violet-400/30"
          >
            <div className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-700/10 opacity-0 blur-[70px] transition-opacity duration-500 group-hover:opacity-100" />
            <p className="relative text-sm text-zinc-400">
              The next chapter starts here.
            </p>
            <p className="relative mt-2 text-xs text-zinc-600">
              Project portfolio coming soon.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="mx-auto max-w-7xl scroll-mt-20 px-6 py-28 md:px-10"
      >
        <motion.div {...reveal()}>
          <p className="text-xs tracking-[0.25em] text-violet-400">
            HAVE AN IDEA?
          </p>
          <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.05em] md:text-6xl">
            Let&apos;s build something
            <span className="text-violet-400"> meaningful.</span>
          </h2>
          <a
            href="mailto:mubaraknex@gmail.com"
            className="mt-9 inline-flex rounded-full bg-white px-7 py-4 text-sm font-medium text-black transition-all duration-300 hover:-translate-y-1 hover:bg-violet-200 hover:shadow-[0_10px_35px_rgba(167,139,250,0.15)]"
          >
            Get in touch <span className="ml-3">&#x2197;</span>
          </a>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-xs text-zinc-600 md:flex-row md:items-center md:justify-between md:px-10">
          <p>Â© 2026 MUBARAK LABS. All rights reserved.</p>
          <p className="tracking-[0.2em]">
            BUILD. INNOVATE. SCALE.
          </p>
        </div>
      </footer>
    </main>
  );
}







