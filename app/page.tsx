import {
  Bot,
  Brain,
  AudioLines,
  ArrowRight,
  Workflow,
  Megaphone,
  PenTool,
  Database,
  Check,
  Mail,
  Phone,
  ArrowUpRight,
} from "lucide-react";
import { Reveal, Counter, Marquee } from "@/components/motion";

/* ---------------- Data ---------------- */

const NAV = [
  ["work", "Work"],
  ["services", "Services"],
  ["process", "Process"],
  ["about", "About"],
];

const SERVICES = [
  {
    icon: Bot,
    title: "AI Chatbots & Assistants",
    desc: "Customer-facing bots and virtual assistants that answer, qualify and convert around the clock.",
    span: "lg:col-span-3",
    tag: "Support · Sales",
  },
  {
    icon: Workflow,
    title: "AI Automation & Agents",
    desc: "Multi-step AI agents and MCP-powered pipelines that run your back office — intake, ops, follow-ups — on their own.",
    span: "lg:col-span-3",
    tag: "Ops · MCP · Agents",
  },
  {
    icon: Megaphone,
    title: "AI-Growth Marketing",
    desc: "Meta ad campaigns, targeting and creative built the data-first way — 8× ROAS, $0.01 CPC proven, not promised.",
    span: "lg:col-span-2",
    tag: "Meta Ads · Growth",
  },
  {
    icon: PenTool,
    title: "AI Content & Copy",
    desc: "Conversion copy, social content and Bangla + English assets that sound human because they're strategy-first.",
    span: "lg:col-span-2",
    tag: "Copy · Content",
  },
  {
    icon: Database,
    title: "AI Apps & Prototypes",
    desc: "From internal tools to client-facing apps — I ship working products, not slideware.",
    span: "lg:col-span-2",
    tag: "Build · Ship",
  },
  {
    icon: Brain,
    title: "AI Strategy & Consulting",
    desc: "A clear map of exactly where AI saves you money and time in your business — before a single tool is bought.",
    span: "lg:col-span-3",
    tag: "Advisory",
  },
  {
    icon: AudioLines,
    title: "Voice, Video & Media",
    desc: "AI voice, narration and media production for campaigns, training and brand content.",
    span: "lg:col-span-3",
    tag: "Media · Voice",
  },
];

const PROCESS = [
  ["01", "Audit", "I study your business end to end to find the highest-leverage AI points."],
  ["02", "Build", "I design and ship the bot, agent, app or campaign — production-grade, not a demo."],
  ["03", "Automate", "The system runs in the background and tells you what it did, every day."],
  ["04", "Scale", "We double down on what moves the number and cut what doesn't."],
];

const PROOF = [
  { value: 8, suffix: "×", label: "Return on ad spend" },
  { prefix: "$0.01", label: "Cost per click" },
  { value: 100, suffix: "+", label: "Calls generated / day" },
  { prefix: "1Cr BDT", label: "Client run-rate" },
];

const STACK = [
  "Meta Ads",
  "OpenAI",
  "Claude",
  "Next.js",
  "MCP",
  "Automation",
  "Prompt Systems",
  "Vision AI",
  "Voice AI",
  "A/B Testing",
];

const CLIENTS = [
  {
    name: "Maisa Construction",
    role: "AI-Growth Partner",
    result: "8× ROAS · $0.01 CPC",
    desc: "Re-architected campaign creative and targeting as a data-led system — turned ad spend into a compounding growth machine.",
  },
  {
    name: "Nakshee Decor",
    role: "Growth Lead",
    result: "8× → 1Cr BDT run-rate",
    desc: "Daily A/B testing and creative iteration scaled revenue 8× toward a 1-crore BDT annual run-rate.",
  },
  {
    name: "Beans & Bakes",
    role: "Digital Growth Partner",
    result: "Brand system · Campaigns",
    desc: "Full marketing foundation and creative campaign engine for a fast-moving F&B brand.",
  },
];

const FAQ = [
  [
    "Do you work outside Bangladesh?",
    "Yes — almost everything I build is remote-first. I've shipped for local and international clients.",
  ],
  [
    "What's the first step?",
    "A free, no-obligation audit call where I map where AI helps you most. You decide after.",
  ],
  [
    "I have an idea but no technical background.",
    "Perfect. You bring the business, I handle the AI. I explain everything in plain language.",
  ],
  [
    "How fast can something ship?",
    "A chatbot or automation in days. A full agent or app in 1–3 weeks depending on scope.",
  ],
];

/* ---------------- Page ---------------- */

export default function Page() {
  return (
    <div className="scene-glow">
      <div className="grain" aria-hidden="true" />
      {/* Header */}
      <header className="container-x flex items-center justify-between py-5">
        <a href="#" className="font-heading text-lg font-bold tracking-tight text-fg">
          anon&rsquo;s<span className="text-accent">agent</span>
        </a>
        <nav className="hidden md:flex items-center gap-6">
          {NAV.map(([href, label]) => (
            <a key={href} href={`#${href}`} className="text-sm text-mfg hover:text-fg transition-colors">
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#cta"
          className="rounded-md border border-line bg-accent px-4 py-2 text-sm font-semibold text-white hover:bg-[#4a7bd8] transition-colors"
        >
          Start a project
        </a>
      </header>

      {/* Hero */}
      <section className="container-x pt-16 md:pt-24">
        <div className="border-t border-line bg-grid" style={{ minHeight: "6rem" }} />
        <p className="mt-6 text-sm text-mfg tracking-wide uppercase">
          One-man AI agency · Dhaka · Working worldwide
        </p>
        <h1 className="mt-4 font-heading text-6xl md:text-8xl leading-[0.95] text-fg">
          I build AI for
          <br />
          your <span className="text-accent relative z-10">business.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-xl text-mfg">
          Bots, agents, automation and AI-driven growth — I turn AI from a buzzword into something
          that <span className="text-fg">moves your number</span>.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#cta"
            className="inline-flex items-center gap-2 rounded-md bg-accent px-6 py-3 font-semibold text-white hover:bg-[#4a7bd8] transition-colors"
          >
            Get my free audit call
            <ArrowRight className="h-5 w-5" />
          </a>
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-md border border-line px-6 py-3 font-semibold text-fg hover:border-accent transition-colors"
          >
            See client results
          </a>
        </div>
      </section>

      {/* Marquee */}
      <section className="container-x mt-6 border-y border-line py-4">
        <Marquee items={["AI Chatbots", "Agents & Automation", "Meta Ad Growth", "AI Strategy", "Content & Copy", "Apps & Prototypes"]} />
      </section>

      {/* Stats */}
      <section className="container-x section-pad">
        <div className="grid gap-6 grid-cols-2 md:grid-cols-4">
          {PROOF.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05} className="rounded-lg border border-line bg-card p-8 hover:shadow-lift">
              <p className="font-heading text-4xl md:text-5xl tabular text-fg">
                {s.prefix ?? ""}
                {s.value ? <Counter value={s.value} suffix={s.suffix} /> : null}
              </p>
              <p className="mt-2 text-sm text-mfg">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Work / Proof */}
      <section id="work" className="container-x section-pad">
        <h2 className="font-heading text-4xl md:text-5xl text-fg">Client results, <span className="text-accent">not promises.</span></h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {CLIENTS.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.05} className="group rounded-lg border border-line bg-card p-6 hover:shadow-lift sheen">
              <span className="font-heading text-2xl text-mfg tabular">0{i + 1}</span>
              <h3 className="mt-2 font-heading text-2xl text-fg">{c.name}</h3>
              <p className="text-sm text-mfg">{c.role}</p>
              <p className="mt-3 text-sm font-semibold text-accent">{c.result}</p>
              <p className="mt-3 text-mfg">{c.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="container-x section-pad">
        <h2 className="font-heading text-4xl md:text-5xl text-fg">Every AI service, <span className="text-accent">one shop.</span></h2>
        <div className="mt-8 grid gap-4 lg:grid-cols-6">
          {SERVICES.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.04} className={`group ${s.span} rounded-lg border border-line bg-card p-6 hover:shadow-lift sheen`}>
              <s.icon className="mb-4 h-6 w-6 text-accent" />
              <h3 className="font-heading text-xl text-fg">{s.title}</h3>
              <p className="mt-2 text-sm text-mfg">{s.desc}</p>
              <span className="mt-4 inline-block rounded-full border border-line px-3 py-1 text-xs text-mfg">{s.tag}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section id="process" className="container-x section-pad">
        <h2 className="font-heading text-4xl md:text-5xl text-fg">
          From audit to <span className="text-accent">scale.</span>
        </h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 0.05} className="rounded-lg border border-line bg-card p-6 hover:shadow-lift">
              <p className="font-heading text-5xl tabular text-accent">{n}</p>
              <h3 className="mt-2 font-heading text-xl text-fg">{t}</h3>
              <p className="mt-2 text-sm text-mfg">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Stack marquee */}
      <section className="container-x border-y border-line py-4">
        <Marquee items={STACK} />
      </section>

      {/* About */}
      <section id="about" className="container-x section-pad">
        <h2 className="font-heading text-4xl md:text-5xl text-fg">Who&rsquo;s behind it.</h2>
        <div className="mt-6 grid gap-8 lg:grid-cols-2">
          <Reveal className="rounded-lg border border-line bg-card p-6">
            <h3 className="font-heading text-2xl text-fg">Hey, I&rsquo;m Anon.</h3>
            <p className="mt-3 text-mfg">
              A business person who learned to build — and an AI operator who knows how to sell. I run
              a one-man agency because I&rsquo;ve found the shortest path from idea to revenue is
              usually just one person who understands both sides.
            </p>
            <p className="mt-3 text-mfg">
              I&rsquo;ve built and scaled ventures, run 8× ROAS ad systems, patents included — and
              shipped AI agents, bots and command centers that run businesses in the background.
            </p>
          </Reveal>
          <Reveal className="rounded-lg border border-line bg-card p-6" delay={0.05}>
            <h3 className="font-heading text-2xl text-fg">How I work</h3>
            <ul className="mt-4 space-y-3">
              {[
                "Plain language — no jargon. You'll always understand what's being built.",
                "Production-grade output. I don't hand over demos, I ship working systems.",
                "Honest limits. If AI isn't the right answer, I'll tell you.",
                "The number is the goal — AI is just how we get there.",
              ].map((li) => (
                <li key={li} className="flex items-start gap-3 text-mfg">
                  <Check className="mt-0.5 h-5 w-5 text-accent" />
                  <span>{li}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="container-x section-pad">
        <h2 className="font-heading text-4xl md:text-5xl text-fg">Things people <span className="text-accent">ask.</span></h2>
        <div className="mt-6 space-y-3">
          {FAQ.map(([q, a], i) => (
            <Reveal key={q} delay={i * 0.04} className="rounded-lg border border-line bg-card px-6 py-5">
              <h3 className="font-heading text-lg text-fg">{q}</h3>
              <p className="mt-2 text-mfg">{a}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="container-x section-pad">
        <div className="rounded-xl border border-accent bg-accent-soft px-8 py-14 text-center">
          <h2 className="font-heading text-4xl md:text-6xl text-fg">
            Let&rsquo;s put AI to work <span className="text-accent">in your business.</span>
          </h2>
          <p className="mt-4 text-xl text-mfg">Free audit call. No obligation. Plain answers.</p>
          <a
            href="mailto:hossainsimumanon@gmail.com"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-8 py-4 text-lg font-semibold text-white hover:bg-[#4a7bd8] transition-colors"
          >
            <Mail className="h-5 w-5" />
            Start your audit
            <ArrowUpRight className="h-5 w-5" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="container-x border-t border-line py-10">
        <div className="flex flex-wrap items-center gap-6 justify-between">
          <a href="#" className="font-heading text-lg font-bold tracking-tight text-fg">
            anon&rsquo;s<span className="text-accent">agent</span>
          </a>
          <nav className="flex items-center gap-4">
            <a href="mailto:hossainsimumanon@gmail.com" className="inline-flex items-center gap-2 text-sm text-mfg hover:text-fg">
              <Mail className="h-4 w-4" /> Email
            </a>
            <a href="tel:+8801827888314" className="inline-flex items-center gap-2 text-sm text-mfg hover:text-fg">
              <Phone className="h-4 w-4" /> +880 1827 888 314
            </a>
          </nav>
        </div>
        <p className="mt-6 text-xs text-mfg">© 2026 Anon&rsquo;s Agent — an AI services agency. Built by one person, for many businesses.</p>
      </footer>
    </div>
  );
}