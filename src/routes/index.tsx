import { createFileRoute } from "@tanstack/react-router";
import vitruvianImg from "@/assets/vitruvian.jpg.asset.json";
import heliosImg from "@/assets/helios.jpg.asset.json";
import homebridgeImg from "@/assets/homebridge.jpg.asset.json";
import whyEng from "@/assets/why-engineering.jpg.asset.json";
import whyInn from "@/assets/why-innovation.jpg.asset.json";
import whyAda from "@/assets/why-adaptable.jpg.asset.json";
import whyPar from "@/assets/why-partnership.jpg.asset.json";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Code2, Brain, Network, Cloud, Compass, Check, X, ArrowRight, Mail, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Synexis Technologies — Engineering Beyond the Expected" },
      { name: "description", content: "Synexis Technologies builds intelligent software, AI and business systems for organisations in Zimbabwe and beyond." },
      { property: "og:title", content: "Synexis Technologies — Engineering Beyond the Expected" },
      { property: "og:description", content: "Intelligent digital solutions that help businesses operate smarter and innovate faster." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const services = [
  { icon: Code2, title: "Custom Software Development", text: "Purpose-built software designed around your workflows, users and business goals." },
  { icon: Brain, title: "Artificial Intelligence & Automation", text: "Apply intelligent tools and automation to reduce friction and create new possibilities." },
  { icon: Network, title: "Business Systems & Digital Transformation", text: "Connect the systems, processes and information that move your organisation forward." },
  { icon: Cloud, title: "Cloud & Infrastructure Solutions", text: "Build a reliable, considered foundation for the services your organisation depends on." },
  { icon: Compass, title: "Technology Consulting", text: "Make confident technology decisions with clear, independent technical guidance." },
];

const solutions = [
  { name: "VITRUVIAN", img: vitruvianImg.url, tag: "Business Operating Platform", line: "Operations, in sync", text: "A modular business operating platform designed to help organisations manage and coordinate their business operations.", href: "https://synexistech.co.zw/solutions/#vitruvian" },
  { name: "HELIOS OPS", img: heliosImg.url, tag: "Solar Operations & CRM Platform", line: "Powering every project", text: "A specialised platform designed for solar businesses to manage customers, projects, installations and operational workflows.", href: "https://synexistech.co.zw/solutions/#helios-ops" },
  { name: "HOMEBRIDGE", img: homebridgeImg.url, tag: "Student Accommodation Platform", line: "A more connected future", text: "A Zimbabwe-first student accommodation marketplace in development, connecting students searching for housing with landlords.", href: "https://synexistech.co.zw/solutions/#homebridge" },
];

const principles = [
  { icon: Code2, img: whyEng.url, title: "Engineering Excellence", text: "We value clarity, craft and care at every stage of the engineering process.", problem: "Fragile, rushed software", problemText: "Systems built in a hurry break under real use, slow teams down and cost more to fix later.", cta: "Build it right the first time" },
  { icon: Brain, img: whyInn.url, title: "Practical Innovation", text: "We focus innovation on real needs, useful outcomes and lasting value.", problem: "Tech for tech's sake", problemText: "New tools adopted without a clear purpose add complexity without improving how work gets done.", cta: "Innovate with purpose" },
  { icon: Network, img: whyAda.url, title: "Adaptable Solutions", text: "We design with change in mind, so systems can evolve as your organisation does.", problem: "Systems that can't grow", problemText: "Rigid software forces you to work around its limits as your organisation changes and expands.", cta: "Plan for what's next" },
  { icon: Compass, img: whyPar.url, title: "Long-Term Partnerships", text: "We build trusted relationships through open collaboration and shared ambition.", problem: "Vendors who disappear", problemText: "Handover-and-leave projects leave you without support when you need it most.", cta: "Find a lasting partner" },
];

const contacts = [
  { label: "Direct contact", name: "Shelton Moyo", email: "shelton.moyo@synexistech.co.zw", wa: "+48 796 776 003", waLink: "https://wa.me/48796776003" },
  { label: "General enquiries", name: "General enquiries", email: "info@synexistech.co.zw" },
  { label: "Direct contact", name: "Cipher", email: "cipher@synexistech.co.zw", wa: "+267 71 493 735", waLink: "https://wa.me/26771493735" },
];
const partners = ["Businesses", "Government institutions", "Corporate organisations", "International partners", "Technology collaborators"];
const nav = [["About", "#about"], ["Services", "#services"], ["Solutions", "#solutions"], ["Why Synexis", "#why"], ["Contact", "#contact"]];

function Eyebrow({ children }: { children: string }) {
  return <p className="mb-4 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent"><span className="h-1.5 w-1.5 rounded-full bg-accent" />{children}</p>;
}

function PrimaryButton({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} className="inline-flex items-center gap-2 rounded-xl bg-gradient-primary px-7 py-4 font-display font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5">
      {children} <ArrowUpRight className="h-4 w-4" />
    </a>
  );
}

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { setV(to); return; }
    const io = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - start) / 1600);
        setV(Math.round(to * (1 - Math.pow(1 - p, 3))));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
    io.observe(el);
    return () => io.disconnect();
  }, [to]);
  return <span ref={ref}>{v}</span>;
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); } });
    }, { threshold: 0.15 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Index() {
  useReveal();
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/70 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 py-4">
          <a href="#top" className="flex items-center gap-3">
            <img src="/brand/synexis-emblem.webp" alt="" className="h-9 w-9 object-contain" />
            <span className="leading-none">
              <span className="block font-display text-lg font-bold tracking-[0.15em]">SYNEXIS</span>
              <span className="block font-display text-[10px] font-semibold tracking-[0.35em] text-accent">TECHNOLOGIES</span>
            </span>
          </a>
          <nav className="hidden items-center gap-8 text-sm text-muted-foreground lg:flex">
            {nav.map(([label, href]) => <a key={href} href={href} className="transition-colors hover:text-foreground">{label}</a>)}
          </nav>
          <a href="#contact" className="inline-flex shrink-0 items-center gap-2 rounded-full border border-border bg-card/60 px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary">
            Discuss a Project <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </header>

      <main id="top">
        <section className="relative overflow-hidden bg-gradient-hero">
          <img src={heliosImg.url} alt="" aria-hidden fetchPriority="high" className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-40 mix-blend-screen [mask-image:radial-gradient(ellipse_80%_90%_at_70%_45%,black_30%,transparent_80%)]" />
          <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-background via-background/70 to-transparent" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-background to-transparent" />
          <div className="pointer-events-none absolute inset-0 bg-dots opacity-60" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 py-24 lg:grid-cols-[1.1fr_1fr] lg:py-32">
            <div data-reveal>
              <Eyebrow>Technology built for what's next</Eyebrow>
              <h1 className="font-display text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
                Engineering Beyond the <span className="text-gradient animate-shine">Expected.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
                We design and build <strong className="text-foreground">intelligent digital solutions</strong> that help businesses <strong className="text-foreground">operate smarter</strong>, <strong className="text-foreground">innovate faster</strong> and embrace the future.
              </p>
              <div className="mt-10 flex flex-wrap items-center gap-6">
                <PrimaryButton href="#solutions">Explore Our Solutions</PrimaryButton>
                <a href="#contact" className="font-display font-semibold text-accent hover:text-foreground">Discuss a Project →</a>
              </div>
              <p className="mt-10 text-sm text-muted-foreground">Zimbabwe · Building for a connected world</p>
            </div>
            <div data-reveal style={{ ["--d" as string]: "200ms" }} className="relative mx-auto aspect-square w-full max-w-md">
              <div className="absolute inset-12 animate-pulse-glow rounded-full bg-primary/30 blur-3xl" />
              <div className="absolute inset-0 animate-orbit-slow rounded-full border border-dashed border-primary/30" />
              <div className="absolute inset-10 rounded-full border border-accent/20 shadow-[inset_0_0_60px_var(--primary)]" />
              <img src="/brand/synexis-emblem.webp" alt="Synexis dragon emblem" fetchPriority="high" className="absolute inset-16 h-[calc(100%-8rem)] w-[calc(100%-8rem)] animate-floaty rounded-full object-contain mix-blend-screen" />
              <div className="absolute inset-0 animate-orbit">
                {[Code2, Brain, Cloud, Network].map((Icon, i) => (
                  <div key={i} className="absolute left-1/2 top-1/2" style={{ transform: `translate(-50%, -50%) rotate(${i * 90 + 30}deg) translateY(-48%) translateY(-11rem) rotate(${-(i * 90 + 30)}deg)` }}>
                    <div className="flex h-14 w-14 animate-counter-orbit items-center justify-center rounded-full border border-border bg-card/80 text-muted-foreground backdrop-blur">
                      <Icon className="h-6 w-6" />
                    </div>
                  </div>
                ))}
              </div>
              {[[10, 20], [85, 15], [92, 70], [15, 85], [50, 2]].map(([x, y], i) => (
                <span key={i} className="absolute h-1.5 w-1.5 animate-twinkle rounded-full bg-accent opacity-40" style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${i * 0.6}s` }} />
              ))}
            </div>
          </div>
          <svg className="pointer-events-none absolute inset-x-0 bottom-0 h-40 w-full" viewBox="0 0 1440 160" preserveAspectRatio="none" aria-hidden>
            <path d="M0 140 C 360 20, 720 20, 1080 90 S 1440 120, 1440 120" fill="none" stroke="var(--primary)" strokeOpacity=".5" strokeWidth="1.5" />
            <path d="M0 150 C 400 60, 800 160, 1440 40" fill="none" stroke="var(--accent)" strokeOpacity=".4" strokeWidth="1" strokeDasharray="4 8" className="animate-dash" />
          </svg>
        </section>

        <section id="about" className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2">
          <div data-reveal>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">Technology with purpose. <span className="text-gradient">Engineering with perspective.</span></h2>
          </div>
          <div data-reveal style={{ ["--d" as string]: "150ms" }} className="space-y-5 text-lg leading-relaxed text-muted-foreground">
            <p>Synexis Technologies is a technology and software engineering company helping businesses and institutions turn complex challenges into practical digital solutions.</p>
            <p>We bring together thoughtful engineering, intelligent technology and a clear understanding of how organisations work. The result is a trusted partner for progress—today and over the long term.</p>
            <ul className="grid gap-3 pt-4 sm:grid-cols-3">
              {["Innovation with intention", "Engineering that delivers", "Partnership for the long term"].map((f) => (
                <li key={f} className="rounded-xl border border-border bg-card p-4 text-sm font-medium text-foreground">{f}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mx-auto grid max-w-7xl grid-cols-2 gap-5 px-6 pb-24 md:grid-cols-4">
          {[[5, "+", "Core Capabilities"], [3, "", "Proprietary Platforms"], [5, "", "Partner Sectors"], [100, "%", "Commitment to Quality"]].map(([n, suf, label], i) => (
            <div key={String(label)} data-reveal style={{ ["--d" as string]: `${i * 100}ms` }} className="rounded-2xl border border-border bg-card p-6 text-center">
              <p className="font-display text-4xl font-bold text-gradient"><Counter to={Number(n)} />{suf}</p>
              <p className="mt-2 text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </section>

        <section id="services" className="border-y border-border bg-card/30 py-24">
          <div className="mx-auto max-w-7xl px-6">
            <div data-reveal className="max-w-2xl"><Eyebrow>What we do</Eyebrow>
              <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">Capability for every <span className="text-gradient">next step.</span></h2>
              <p className="mt-4 text-muted-foreground">From the first conversation to long-term evolution, we bring the right expertise to your most important technology challenges.</p>
            </div>
            <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s, i) => (
                <article key={s.title} data-reveal style={{ ["--d" as string]: `${i * 100}ms` }} className="group rounded-2xl border border-border bg-card p-8 transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-glow">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-primary text-primary-foreground"><s.icon className="h-6 w-6" /></div>
                    <span className="font-display text-3xl font-bold text-muted-foreground/30">0{i + 1}</span>
                  </div>
                  <h3 className="mt-6 font-display text-xl font-semibold">{s.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="solutions" className="mx-auto max-w-7xl px-6 py-24">
          <div data-reveal className="max-w-2xl"><Eyebrow>Our solutions</Eyebrow>
            <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">Made by Synexis. <span className="text-gradient">Built to move business forward.</span></h2>
            <p className="mt-4 text-muted-foreground">A growing portfolio of proprietary platforms, designed to solve meaningful operational challenges.</p>
          </div>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {solutions.map((s, i) => (
              <article key={s.name} data-reveal style={{ ["--d" as string]: `${i * 120}ms` }} className="group transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-glow flex flex-col overflow-hidden rounded-2xl border border-border bg-card">
                <div className="relative flex h-52 items-end overflow-hidden p-6">
                  <img src={s.img} alt={s.name} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-linear-to-t from-card via-card/40 to-transparent" />
                  <span className="relative font-display text-7xl font-bold text-gradient">{s.name[0]}</span>
                  <span className="relative ml-auto text-xs uppercase tracking-[0.2em] text-muted-foreground">{s.line}</span>
                </div>
                <div className="flex flex-1 flex-col p-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">{s.tag}</p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-wide">{s.name}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{s.text}</p>
                  <a href={s.href} className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-foreground hover:text-accent">Explore {s.name.charAt(0) + s.name.slice(1).toLowerCase()} <ArrowUpRight className="h-4 w-4" /></a>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-8 text-center text-sm text-muted-foreground">More solutions are taking shape.</p>
        </section>

        <section id="why" className="relative border-y border-border py-24 md:py-32">
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -right-[10%] top-[5%] h-[45vw] w-[45vw] rounded-full bg-primary-glow/10 blur-[150px]" />
            <div className="absolute -left-[5%] bottom-[15%] h-[40vw] w-[40vw] rounded-full bg-primary/10 blur-[130px]" />
            <div className="absolute inset-0 bg-dots opacity-40" />
          </div>
          <div className="relative mx-auto max-w-6xl px-6">
            <div data-reveal className="mb-20 text-center">
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-accent">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary-glow" />Why Synexis
              </span>
              <h2 className="mt-6 font-display text-4xl font-bold tracking-tight md:text-6xl">The way forward is <span className="text-gradient">built together.</span></h2>
              <p className="mx-auto mt-5 max-w-2xl text-muted-foreground">Good technology starts with good questions. Our principles keep us grounded in what matters most.</p>
            </div>
            <div className="space-y-8">
              {principles.map((p, i) => (
                <div key={p.title} className="relative lg:sticky" style={{ top: `${90 + i * 16}px`, zIndex: 10 + i }}>
                  <article className="group relative rounded-3xl border border-border bg-card p-6 shadow-[0_20px_50px_-10px_oklch(0_0_0/0.85)] backdrop-blur-xl transition-colors duration-500 hover:border-primary-glow/40 lg:p-8">
                    <div className="pointer-events-none absolute right-6 top-4 text-right">
                      <span className="block font-display text-4xl font-black leading-none text-primary/25">0{i + 1}</span>
                      <div className="ml-auto mt-1 h-0.5 w-6 bg-primary-glow/40" />
                    </div>
                    <div className="flex flex-col gap-8 lg:flex-row">
                      <div className="relative flex min-h-80 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-gradient-hero lg:w-[35%]">
                        <img src={p.img} alt={p.title} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <div className="absolute inset-0 bg-linear-to-t from-background/80 via-transparent to-transparent" />
                        <div className="absolute bottom-4 left-4 flex h-12 w-12 items-center justify-center rounded-xl border border-border bg-card/70 backdrop-blur"><p.icon className="h-6 w-6" /></div>
                      </div>
                      <div className="flex flex-1 flex-col">
                        <p className="border-b border-border pb-4 font-mono text-sm font-semibold uppercase tracking-[0.15em] text-accent">{p.title}</p>
                        <div className="mt-6 grid gap-5 md:grid-cols-2">
                          <div className="rounded-2xl border border-destructive/20 bg-destructive/5 p-5">
                            <p className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-destructive"><X className="h-3.5 w-3.5" />The challenge</p>
                            <h4 className="mt-3 font-display font-semibold">{p.problem}</h4>
                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.problemText}</p>
                          </div>
                          <div className="rounded-2xl border border-accent/20 bg-accent/5 p-5">
                            <p className="flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-widest text-accent"><Check className="h-3.5 w-3.5" />Our approach</p>
                            <h4 className="mt-3 font-display font-semibold">{p.title}</h4>
                            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                          </div>
                        </div>
                        <a href="#contact" className="mt-8 inline-flex w-fit items-center gap-2 rounded-xl bg-gradient-primary px-6 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition-transform hover:-translate-y-0.5">{p.cta} <ArrowRight className="h-4 w-4" /></a>
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-7xl px-6 py-24">
          <div data-reveal className="relative overflow-hidden rounded-3xl border border-border bg-gradient-hero p-10 md:p-16">
            <div className="absolute inset-0 bg-dots opacity-50" />
            <div className="relative grid gap-12 lg:grid-cols-[1.3fr_1fr]">
              <div><Eyebrow>Let's build what's next</Eyebrow>
                <h2 className="font-display text-4xl font-bold tracking-tight md:text-6xl">Have a challenge worth <span className="text-gradient">solving?</span></h2>
                <p className="mt-5 max-w-lg text-muted-foreground">We welcome conversations with organisations looking for a thoughtful technology partner—across Zimbabwe and beyond.</p>
                <div className="mt-8"><PrimaryButton href="mailto:info@synexistech.co.zw">Email info@synexistech.co.zw</PrimaryButton></div>
              </div>
              <div>
                <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-muted-foreground">We're open to working with</p>
                <ul className="space-y-3">
                  {partners.map((p) => <li key={p} className="flex items-center gap-3"><Check className="h-5 w-5 text-accent" />{p}</li>)}
                </ul>
              </div>
            </div>
            <div className="relative mt-12 grid gap-5 md:grid-cols-3">
              {contacts.map((c, i) => (
                <div key={c.email} className="rounded-2xl border border-border bg-card/70 p-6 backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-wider text-accent">0{i + 1} — {c.label}</p>
                  <h3 className="mt-2 font-display text-xl font-bold">{c.name}</h3>
                  <a href={`mailto:${c.email}`} className="mt-4 flex min-w-0 items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><Mail className="h-4 w-4 shrink-0 text-primary" /><span className="truncate">{c.email}</span></a>
                  {c.wa && <a href={c.waLink} target="_blank" rel="noreferrer" className="mt-2 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><MessageCircle className="h-4 w-4 shrink-0 text-primary" />WhatsApp {c.wa}</a>}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border py-10 text-sm text-muted-foreground">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 md:flex-row">
          <p>© {new Date().getFullYear()} Synexis Technologies · Zimbabwe · Building for a connected world</p>
          <div className="flex flex-wrap justify-center gap-5">
            <a href="mailto:info@synexistech.co.zw" className="hover:text-foreground">info@synexistech.co.zw</a>
            <a href="https://wa.me/48796776003" target="_blank" rel="noreferrer" className="hover:text-foreground">WhatsApp +48 796 776 003</a>
            <a href="https://wa.me/26771493735" target="_blank" rel="noreferrer" className="hover:text-foreground">WhatsApp +267 71 493 735</a>
          </div>
        </div>
      </footer>
    </div>
  );
}