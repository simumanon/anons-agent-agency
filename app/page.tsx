import {
  Bot,
  Brain,
  ArrowRight,
  Workflow,
  Megaphone,
  PenTool,
  Globe,
  Check,
  Mail,
  Phone,
  ArrowUpRight,
  Rocket,
} from "lucide-react";
import { Reveal, Counter, Marquee } from "@/components/motion";

/* ---------------- Data ---------------- */

const NAV = [
  ["work", "Work"],
  ["services", "Services"],
  ["policy", "Policy"],
  ["about", "About"],
];

const HERO_TAGS = ["Research", "Execution", "Growth", "Trust"];

/* The six engines, from the policy. */
const SERVICES = [
  {
    n: "01",
    icon: Brain,
    title: "Research & Strategy",
    desc: "We analyse a client's business, find the gaps, plan improvements, validate the plan, then apply it — including growth planning and strategy.",
    tag: "Analyse · Plan · Validate",
  },
  {
    n: "02",
    icon: Megaphone,
    title: "Consumer-Focused Execution",
    desc: "Marketing and operations built around what the target customer needs. Fulfil the consumer's need and they come to the business on their own.",
    tag: "Sales · Quality · Saving time",
  },
  {
    n: "03",
    icon: Globe,
    title: "Websites & Branding",
    desc: "We build websites, build or redefine brands into a new dimension, and make the business visible to consumers to gain trust.",
    tag: "Build · Rebrand · Get seen",
  },
  {
    n: "04",
    icon: Bot,
    title: "AI Automation",
    desc: "Customer support automated with AI, while keeping humans for crisis moments. Regular workflows automated so owners grow, not grind.",
    tag: "AI support · Workflow",
  },
  {
    n: "05",
    icon: PenTool,
    title: "Social Media Ops",
    desc: "We automate your social media: posts, replies to messages and comments, content — plus ads that are run and optimised, not set-and-forget.",
    tag: "Post · Reply · Advertise",
  },
  {
    n: "06",
    icon: Rocket,
    title: "Growth Focus",
    desc: "Everything is aimed at one outcome — taking the business to the top of its market.",
    tag: "One goal · Market top",
  },
];

const PROCESS = [
  ["01", "Analyse", "We dig into your business to find the gaps."],
  ["02", "Plan", "We map improvements and validate the plan first."],
  ["03", "Apply", "We build, launch and run it — consumer-first."],
  ["04", "Grow", "We optimise toward market-top, charging only for what helps."],
];

/* Proven growth record — Anon's results across roles (manager & client work), not a promise. */
const PROOF = [
  { value: 8, suffix: "×", label: "Return on ad spend" },
  { prefix: "$0.01", label: "Cost per click" },
  { value: 100, suffix: "+", label: "Calls generated / day" },
  { prefix: "1Cr BDT", label: "Run-rate scaled" },
];

const STACK = [
  "Research",
  "Strategy",
  "Websites",
  "Branding",
  "AI Support",
  "Social Ops",
  "Ads",
  "Growth",
  "24/7",
  "Value-based",
];

const CLIENTS = [
  {
    name: "Maisa Construction",
    role: "Digital Growth Partner",
    result: "8× ROAS · $0.01 CPC",
    desc: "Re-architected campaign creative and targeting as a data-led system — turning ad spend into a compounding growth machine.",
  },
  {
    name: "Beans & Bakes",
    role: "Digital Growth Partner",
    result: "Brand system · Campaigns",
    desc: "Full marketing foundation and creative campaign engine for a fast-moving F&B brand.",
  },
];

const POLICY_HIGHLIGHTS = [
  "FREE audit — we analyse your business, find the gaps, and recommend. You decide after.",
  "Written scope of work — what's in, what's out, timeline, price. No hidden costs.",
  "50% upfront, 50% on delivery. Retainers billed monthly in advance.",
  "2 revision rounds included per deliverable.",
  "IP transfers to you on final payment.",
  "Your data stays confidential. NDA on request.",
  "24/7 support — businesses don't stop at 6pm.",
];

/* ---------------- Page ---------------- */

export default function Page() {
  return (
    <div>
      <div className="grain" aria-hidden="true" />

      {/* Header */}
      <header className="container-x flex items-center justify-between py-6">
        <a href="#" className="font-heading text-xl font-black tracking-tight text-ink">
          ANON&rsquo;S<span className="text-accent">AGENT</span>
        </a>
        <nav className="hidden md:flex items-center gap-8">
          {NAV.map(([href, label]) => (
            <a key={href} href={`#${href}`} className="text-sm font-semibold text-ink hover:text-accent-ink transition-colors">
              {label}
            </a>
          ))}
        </nav>
        <a
          href="#cta"
          className="rounded-md bg-ink px-5 py-2.5 text-sm font-bold uppercase tracking-wide text-white hover:bg-accent-ink transition-colors"
        >
          Free audit
        </a>
      </header>

      {/* Hero — monumental stacked uppercase, Sparcley-style */}
      <section className="container-x pt-10 md:pt-16">
        <div className="border-t border-line" />
        <div className="mt-8 flex flex-wrap gap-3">
          {HERO_TAGS.map((t) => (
            <span key={t} className="rounded-full border border-line px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-muted">
              {t}
            </span>
          ))}
        </div>
        <h1 className="mt-6 font-heading text-6xl md:text-[7.5rem] font-black uppercase leading-[0.92] tracking-tight text-ink">
          We don&rsquo;t work
          <br />
          <span className="text-accent">for businesses.</span>
          <br />
          We work with
          <br />
          your business,
          <br />
          to reach
          <br />
          the <span className="hl-bar inline-block">market top.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-xl text-muted">
          Anon&rsquo;s Agent is a growth partner, not a vendor. Research, strategy, websites, branding,
          AI automation and social media ops — built around your customer, so growth follows on its own.
        </p>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a
            href="#cta"
            className="inline-flex items-center gap-2 rounded-md bg-ink px-7 py-3.5 font-bold uppercase tracking-wide text-white hover:bg-accent-ink transition-colors"
          >
            Get your free audit
            <ArrowRight className="h-5 w-5" />
          </a>
          <a
            href="#services"
            className="inline-flex items-center gap-2 rounded-md border-2 border-line px-7 py-3.5 font-bold uppercase tracking-wide text-ink hover:border-accent transition-colors"
          >
            See what we do
          </a>
        </div>
      </section>

      {/* Marquee */}
      <section className="container-x mt-14 border-y border-line py-5">
        <Marquee items={["RESEARCH", "STRATEGY", "WEBSITES", "BRANDING", "AI SUPPORT", "SOCIAL OPS", "ADS", "GROWTH", "24/7", "VALUE-BASED"]} />
      </section>

      {/* Stats — Anon's proven growth track record */}
      <section className="container-x section-pad">
        <span className="text-xs font-bold uppercase tracking-widest text-accent-ink">Track record</span>
        <p className="mt-2 text-lg text-muted">Results Anon has delivered across client work and leadership roles — proof of method, not a promise of your exact numbers.</p>
        <div className="mt-8 grid gap-6 grid-cols-2 md:grid-cols-4">
          {PROOF.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.05} className="rounded-lg border-2 border-line bg-white p-8 hover:shadow-hover">
              <p className="font-heading text-5xl md:text-6xl font-black tabular text-ink">
                {s.prefix ?? ""}
                {s.value ? <Counter value={s.value} suffix={s.suffix} /> : null}
              </p>
              <p className="mt-3 text-sm font-semibold text-muted">{s.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Agency / positioning */}
      <section id="about" className="container-x section-pad bg-white">
        <div className="grid gap-12 lg:grid-cols-2 items-start">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-accent-ink">THE ANON&rsquo;S AGENT</span>
            <h2 className="mt-6 font-heading text-4xl md:text-6xl font-black uppercase leading-[0.95] text-ink">
              A business focused
              <br />
              on <span className="text-accent">your business.</span>
            </h2>
          </div>
          <Reveal className="rounded-lg border-2 border-line bg-bg-2 p-8">
            <p className="text-lg text-ink">
              We are not only a provider of AI tools, websites or ads — we are the growth partner
              that takes your business to the top of its market.
            </p>
            <p className="mt-4 text-lg text-ink">
              We make business owners consumer-focused: we improve quality, save them time, and build
              trust with their customers. When the customer&rsquo;s need is fulfilled, customers come to
              your business automatically.
            </p>
            <p className="mt-4 text-lg font-semibold text-accent-ink">
              &ldquo;We don&rsquo;t work for businesses, we work with businesses — aiming to take the business to the market top.&rdquo;
            </p>
          </Reveal>
        </div>
      </section>

      {/* Services — numbered [01]–[06] */}
      <section id="services" className="container-x section-pad">
        <span className="text-xs font-bold uppercase tracking-widest text-accent-ink">What we do</span>
        <h2 className="mt-6 font-heading text-4xl md:text-6xl font-black uppercase text-ink">
          Six engines,
          <br />
          one <span className="text-accent">goal.</span>
        </h2>
        <div className="mt-10 space-y-4">
          {SERVICES.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.04} className="group grid gap-6 md:grid-cols-12 items-center rounded-lg border-2 border-line bg-white p-6 hover:border-accent hover:shadow-hover">
              <span className="font-heading text-2xl font-black tabular text-accent md:col-span-1">[{s.n}]</span>
              <div className="md:col-span-3">
                <s.icon className="mb-2 h-6 w-6 text-accent" strokeWidth={2.2} />
                <h3 className="font-heading text-2xl font-black uppercase text-ink">{s.title}</h3>
              </div>
              <p className="text-lg text-muted md:col-span-5">{s.desc}</p>
              <span className="justify-self-end hidden md:inline-block rounded-full border border-line px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-muted md:col-span-2">
                {s.tag}
              </span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="container-x section-pad">
        <span className="text-xs font-bold uppercase tracking-widest text-accent-ink">How we work</span>
        <h2 className="mt-6 font-heading text-4xl md:text-6xl font-black uppercase text-ink">
          From audit
          <br />
          to <span className="text-accent">growth.</span>
        </h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS.map(([n, t, d], i) => (
            <Reveal key={n} delay={i * 0.05} className="rounded-lg border-2 border-line bg-white p-6 hover:shadow-hover">
              <p className="font-heading text-5xl font-black tabular text-accent">{n}</p>
              <h3 className="mt-2 font-heading text-xl font-black uppercase text-ink">{t}</h3>
              <p className="mt-2 text-sm text-muted">{d}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Work / Proof */}
      <section id="work" className="container-x section-pad">
        <span className="text-xs font-bold uppercase tracking-widest text-accent-ink">Results</span>
        <h2 className="mt-6 font-heading text-4xl md:text-6xl font-black uppercase text-ink">
          Client results,
          <br />
          not <span className="text-accent">promises.</span>
        </h2>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {CLIENTS.map((c, i) => (
            <Reveal key={c.name} delay={i * 0.05} className="group rounded-lg border-2 border-line bg-white p-6 hover:shadow-hover sheen">
              <span className="font-heading text-2xl font-black tabular text-accent">0{i + 1}</span>
              <h3 className="mt-2 font-heading text-2xl font-black uppercase text-ink">{c.name}</h3>
              <p className="text-sm font-semibold text-muted">{c.role}</p>
              <p className="mt-3 text-sm font-bold text-accent-ink">{c.result}</p>
              <p className="mt-3 text-sm text-muted">{c.desc}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Policy highlights */}
      <section id="policy" className="container-x section-pad">
        <span className="text-xs font-bold uppercase tracking-widest text-accent-ink">Our policy</span>
        <h2 className="mt-6 font-heading text-4xl md:text-6xl font-black uppercase text-ink">
          Charged only for
          <br />
          what <span className="text-accent">helps.</span>
        </h2>
        <div className="mt-4 rounded-lg border-2 border-accent bg-accent-soft p-4 text-lg font-semibold text-accent-ink">
          We don&rsquo;t charge unconditionally. We only charge for what genuinely helps your business grow.
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {POLICY_HIGHLIGHTS.map((li, i) => (
            <Reveal key={li} delay={i * 0.04} className="flex items-start gap-3 rounded-lg border border-line bg-white p-5 hover:border-accent">
              <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
              <span className="text-sm text-ink">{li}</span>
            </Reveal>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="container-x section-pad">
        <div className="rounded-xl border-2 border-line bg-ink px-8 py-14 text-center text-white">
          <h2 className="font-heading text-4xl md:text-6xl font-black uppercase">
            Let&rsquo;s take your business
            <br />
            to the <span className="text-accent">market top.</span>
          </h2>
          <p className="mt-4 text-xl text-gray-300">Free audit call. No obligation. Plain answers.</p>
          <a
            href="mailto:hossainsimumanon@gmail.com"
            className="mt-8 inline-flex items-center gap-2 rounded-md bg-accent px-8 py-4 text-lg font-bold uppercase tracking-wide text-white hover:bg-accent-ink transition-colors"
          >
            <Mail className="h-5 w-5" />
            Start your audit
            <ArrowUpRight className="h-5 w-5" />
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="container-x border-t border-line py-10">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <a href="#" className="font-heading text-xl font-black tracking-tight text-ink">
            ANON&rsquo;S<span className="text-accent">AGENT</span>
          </a>
          <nav className="flex items-center gap-4">
            <a href="mailto:hossainsimumanon@gmail.com" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink">
              <Mail className="h-4 w-4" /> Email
            </a>
            <a href="tel:+8801827888314" className="inline-flex items-center gap-2 text-sm font-semibold text-muted hover:text-ink">
              <Phone className="h-4 w-4" /> +880 1827 888 314
            </a>
          </nav>
        </div>
        <p className="mt-6 text-xs text-muted">
          &copy; 2026 Anon&rsquo;s Agent — a growth partner that works with businesses to reach the market top. 24/7 support.
        </p>
      </footer>
    </div>
  );
}