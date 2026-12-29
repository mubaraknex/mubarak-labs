
const navigation = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Services", href: "#services" },
  { label: "Contact", href: "#contact" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080808] text-[#F5F5F5]">
      {/* Navigation */}
      <header className="relative z-10 mx-auto flex w-full max-w-7xl items-center justify-between px-6 py-7 md:px-10">
        <a href="/" className="text-xl font-semibold tracking-[-0.06em]">
          MUBARAK<span className="text-violet-400">.</span>
          <span className="ml-1 text-xs font-normal tracking-[0.18em] text-zinc-500">
            LABS
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex">
          {navigation.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-sm text-zinc-400 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href="#contact"
          className="rounded-full border border-white/15 px-5 py-2.5 text-sm transition-all hover:border-violet-400 hover:bg-violet-400/10"
        >
          Let&apos;s Talk <span className="ml-2">↗</span>
        </a>
      </header>

      {/* Hero */}
      <section className="relative mx-auto grid min-h-[760px] w-full max-w-7xl items-center gap-16 px-6 py-24 md:grid-cols-2 md:px-10">
        <div className="pointer-events-none absolute left-1/4 top-1/4 h-80 w-80 rounded-full bg-violet-700/10 blur-[120px]" />

        <div className="relative z-10">
          <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.03] px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-violet-400 shadow-[0_0_12px_#A78BFA]" />
            <span className="text-xs tracking-[0.16em] text-zinc-400">
              AI & DIGITAL INNOVATION
            </span>
          </div>

          <h1 className="max-w-3xl text-5xl font-semibold leading-[1.08] tracking-[-0.065em] sm:text-6xl md:text-7xl lg:text-[88px]">
            Building
            <br />
            beyond
            <br />
            <span className="bg-gradient-to-r from-violet-300 to-violet-600 bg-clip-text text-transparent">
              boundaries.
            </span>
          </h1>

          <p className="mt-8 max-w-lg text-base leading-8 text-zinc-400 md:text-lg">
            Exploring the intersection of artificial intelligence,
            technology, and digital creativity to build meaningful
            solutions for tomorrow.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href="#projects"
              className="rounded-full bg-violet-600 px-7 py-4 text-sm font-medium transition-all hover:bg-violet-500"
            >
              Explore Projects <span className="ml-2">↗</span>
            </a>
            <a
              href="#about"
              className="rounded-full border border-white/15 px-7 py-4 text-sm text-zinc-300 transition-all hover:border-white/40 hover:text-white"
            >
              Discover More
            </a>
          </div>
        </div>

        {/* Abstract visual */}
        <div className="relative mx-auto flex aspect-square w-full max-w-[470px] items-center justify-center">
          <div className="absolute inset-[5%] rounded-full border border-white/[0.07]" />
          <div className="absolute inset-[15%] rounded-full border border-violet-400/20" />
          <div className="absolute inset-[25%] rounded-full border border-white/[0.08]" />
          <div className="absolute h-[55%] w-[55%] rounded-full bg-violet-700/20 blur-[70px]" />

          <div className="relative flex h-44 w-44 items-center justify-center rounded-full border border-violet-300/30 bg-gradient-to-br from-violet-500/20 to-transparent shadow-[0_0_100px_rgba(124,58,237,0.18)]">
            <span className="text-7xl font-light tracking-[-0.1em] text-white">
              M<span className="text-violet-400">.</span>
            </span>
          </div>

          <div className="absolute right-[4%] top-[20%] rounded-xl border border-white/10 bg-[#111111]/90 px-4 py-3 backdrop-blur-xl">
            <p className="text-[10px] tracking-[0.18em] text-zinc-500">
              THINK
            </p>
            <p className="mt-1 text-sm text-zinc-200">Beyond limits.</p>
          </div>

          <div className="absolute bottom-[16%] left-[0%] rounded-xl border border-white/10 bg-[#111111]/90 px-4 py-3 backdrop-blur-xl">
            <p className="text-[10px] tracking-[0.18em] text-zinc-500">
              CREATE
            </p>
            <p className="mt-1 text-sm text-zinc-200">What&apos;s next.</p>
          </div>
        </div>
      </section>

      {/* Brand statement */}
      <section id="about" className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 py-16 md:flex-row md:items-center md:px-10">
          <div>
            <p className="text-xs tracking-[0.25em] text-violet-400">
              OUR PHILOSOPHY
            </p>
            <h2 className="mt-4 text-2xl font-medium tracking-tight md:text-3xl">
              Ideas into impact.
            </h2>
          </div>

          <p className="max-w-xl text-sm leading-7 text-zinc-500 md:text-base">
            Technology is more than a tool. It is an opportunity to
            rethink possibilities, solve problems, and create
            something that matters.
          </p>
        </div>
      </section>

      {/* Focus areas */}
      <section id="services" className="mx-auto max-w-7xl px-6 py-24 md:px-10">
        <p className="text-xs tracking-[0.25em] text-violet-400">
          WHAT WE EXPLORE
        </p>
        <h2 className="mt-4 text-3xl font-semibold tracking-tight md:text-5xl">
          Innovation in focus.
        </h2>

        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {[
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
          ].map((item) => (
            <article
              key={item.number}
              className="group rounded-2xl border border-white/[0.08] bg-white/[0.02] p-8 transition-all hover:-translate-y-1 hover:border-violet-400/40 hover:bg-violet-400/[0.04]"
            >
              <span className="text-sm text-violet-400">{item.number}</span>
              <h3 className="mt-12 text-xl font-medium">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-zinc-500">
                {item.description}
              </p>
              <div className="mt-8 text-xl text-zinc-600 transition-colors group-hover:text-violet-400">
                ↗
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Projects placeholder */}
      <section
        id="projects"
        className="border-y border-white/[0.08] bg-white/[0.015]"
      >
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10">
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
          <div className="mt-10 rounded-2xl border border-dashed border-white/15 px-6 py-16 text-center">
            <p className="text-sm text-zinc-400">The next chapter starts here.</p>
            <p className="mt-2 text-xs text-zinc-600">
              Project portfolio coming soon.
            </p>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="mx-auto max-w-7xl px-6 py-28 md:px-10">
        <p className="text-xs tracking-[0.25em] text-violet-400">
          HAVE AN IDEA?
        </p>
        <h2 className="mt-5 max-w-3xl text-4xl font-semibold leading-tight tracking-[-0.05em] md:text-6xl">
          Let&apos;s build something
          <span className="text-violet-400"> meaningful.</span>
        </h2>
        <a
          href="mailto:mubaraknex@gmail.com"
          className="mt-9 inline-flex rounded-full bg-white px-7 py-4 text-sm font-medium text-black transition-all hover:bg-violet-200"
        >
          Get in touch <span className="ml-3">↗</span>
        </a>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/[0.08]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 py-8 text-xs text-zinc-600 md:flex-row md:items-center md:justify-between md:px-10">
          <p>© 2026 MUBARAK LABS. All rights reserved.</p>
          <p className="tracking-[0.2em]">BUILD. INNOVATE. SCALE.</p>
        </div>
      </footer>
    </main>
  );
}
