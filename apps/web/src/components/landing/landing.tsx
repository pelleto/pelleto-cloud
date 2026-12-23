"use client";

import * as React from "react";
import {
  ArrowRight,
  Menu,
  Star,
  Truck,
  Users,
  User,
  MapPin,
  Home,
  Building2,
  CreditCard,
  Repeat,
  Snowflake,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";

/* ---------- bits ---------- */

function Wordmark({ light }: { light?: boolean }) {
  return (
    <a href="#" className="flex items-end leading-none">
      <span
        className={cn(
          "text-2xl font-extrabold lowercase tracking-tight",
          light ? "text-snow" : "text-foreground",
        )}
      >
        pelleto
      </span>
      <span className="mb-[3px] ml-0.5 inline-block h-2 w-2 rounded-full bg-accent" />
    </a>
  );
}

function Label({
  children,
  className,
}: React.PropsWithChildren<{ className?: string }>) {
  return (
    <span
      className={cn(
        "font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-accent",
        className,
      )}
    >
      {children}
    </span>
  );
}

function ArrowBtn({
  children,
  tone = "accent",
  href = "#",
}: React.PropsWithChildren<{ tone?: "accent" | "snow" | "ghost" | "dark"; href?: string }>) {
  return (
    <a
      href={href}
      className={cn(
        "group inline-flex items-center gap-3 rounded-full py-1.5 pl-6 pr-1.5 text-sm font-bold transition",
        tone === "accent" && "bg-accent text-accent-foreground hover:brightness-105",
        tone === "snow" && "bg-snow text-nuit hover:bg-white",
        tone === "dark" && "bg-nuit text-snow hover:brightness-110",
        tone === "ghost" && "border border-white/30 text-snow hover:bg-white/10",
      )}
    >
      {children}
      <span
        className={cn(
          "grid h-8 w-8 place-items-center rounded-full transition group-hover:translate-x-0.5",
          tone === "ghost" ? "bg-white/15" : "bg-black/15",
        )}
      >
        <ArrowRight className="h-4 w-4" />
      </span>
    </a>
  );
}

/* ---------- nav ---------- */

const NAV = [
  { title: "Fleet", href: "#fleet" },
  { title: "How it works", href: "#how" },
  { title: "Who it's for", href: "#signup" },
  { title: "Pricing", href: "#pricing" },
];

function Nav() {
  return (
    <header className="absolute inset-x-0 top-0 z-50">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
        <Wordmark light />
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <a
              key={n.title}
              href={n.href}
              className="text-sm font-semibold text-snow/70 transition-colors hover:text-snow"
            >
              {n.title}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-4 md:flex">
          <a href="#" className="text-sm font-semibold text-snow/70 hover:text-snow">
            Sign in
          </a>
          <ArrowBtn tone="accent" href="#signup">
            Sign up
          </ArrowBtn>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <button className="grid h-10 w-10 place-items-center rounded-full border border-white/25 text-snow md:hidden">
              <Menu className="h-5 w-5" />
            </button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetTitle className="normal-case">
              <Wordmark />
            </SheetTitle>
            <nav className="mt-6 flex flex-col gap-1">
              {NAV.map((n) => (
                <SheetClose asChild key={n.title}>
                  <a
                    href={n.href}
                    className="rounded-md px-3 py-2 text-base font-semibold hover:bg-secondary"
                  >
                    {n.title}
                  </a>
                </SheetClose>
              ))}
            </nav>
            <div className="mt-6">
              <ArrowBtn tone="accent" href="#signup">
                Sign up
              </ArrowBtn>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

/* ---------- hero + fleet board ---------- */

function FleetBoard() {
  const rows = [
    { truck: "Truck 01 · F-350", driver: "Marc L.", stops: 6, status: "Plowing" },
    { truck: "Truck 02 · Loader", driver: "Jess T.", stops: 4, status: "Plowing" },
    { truck: "Truck 03 · F-250", driver: "Dave O.", stops: 5, status: "Idle" },
    { truck: "Truck 04 · Skid", driver: "Unassigned", stops: 0, status: "Garage" },
  ];
  return (
    <div className="rotate-[1.5deg] rounded-[1.4rem] border border-white/10 bg-[#16308f] p-1.5 shadow-2xl">
      <div className="rounded-[1.1rem] bg-snow p-4 text-nuit">
        <div className="mb-3 flex items-center justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
              Fleet · tonight
            </p>
            <p className="text-xl font-extrabold">4 trucks · 15 crew</p>
          </div>
          <span className="rounded-full bg-accent px-3 py-1 text-[11px] font-bold text-nuit">
            STORM LIVE
          </span>
        </div>
        <div className="space-y-2">
          {rows.map((r) => (
            <div
              key={r.truck}
              className="flex items-center justify-between rounded-lg bg-frost px-3 py-2.5"
            >
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-primary" />
                <div className="leading-tight">
                  <p className="text-sm font-bold">{r.truck}</p>
                  <p className="font-mono text-[10px] uppercase text-muted-foreground">
                    {r.driver} · {r.stops} stops
                  </p>
                </div>
              </div>
              <span
                className={cn(
                  "font-mono text-[11px] font-bold uppercase",
                  r.status === "Plowing"
                    ? "text-accent"
                    : r.status === "Garage"
                      ? "text-muted-foreground"
                      : "text-primary",
                )}
              >
                {r.status}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-3 flex items-center justify-between rounded-lg bg-nuit px-4 py-3 text-snow">
          <span className="text-sm font-semibold">Collected tonight</span>
          <span className="text-lg font-extrabold">$4,820</span>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden bg-nuit text-snow">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,.7) 1px, transparent 1.4px)",
          backgroundSize: "56px 56px",
          maskImage: "linear-gradient(to bottom, #000 30%, transparent)",
          WebkitMaskImage: "linear-gradient(to bottom, #000 30%, transparent)",
        }}
      />
      <Nav />
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-28 md:grid-cols-[1.1fr_0.9fr] md:pb-20 md:pt-40">
        <div>
          <div className="mb-6 flex items-center gap-3">
            <Snowflake className="h-4 w-4 text-accent" />
            <Label className="text-snow/60">
              Fleet management for snow removal · Montréal
            </Label>
          </div>

          <h1 className="font-display text-[clamp(3rem,8.5vw,6.5rem)] font-black uppercase leading-[0.86] tracking-tight">
            Your whole
            <br />
            <span className="text-accent">snow fleet,</span>
            <br />
            one screen.
          </h1>

          <p className="mt-7 max-w-md text-lg text-snow/75">
            Vehicles, drivers, routes, clients and payouts — assign every truck,
            track every crew and run the whole storm from a single platform.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ArrowBtn tone="accent" href="#signup">
              Start free
            </ArrowBtn>
            <ArrowBtn tone="ghost">See the platform</ArrowBtn>
          </div>

          <div className="mt-7 flex items-center gap-3">
            <div className="flex gap-0.5 text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <span className="font-mono text-xs uppercase tracking-wide text-snow/60">
              4.9 · 120+ crews across Canada
            </span>
          </div>
        </div>

        <FleetBoard />
      </div>
    </section>
  );
}

/* ---------- signup paths ---------- */

const PATHS = [
  {
    icon: Home,
    tag: "Client",
    t: "I need my snow cleared",
    d: "Enter your address, see the price, pay by phone. A local crew clears it and sends you the photo.",
    cta: "Order a clearing",
  },
  {
    icon: User,
    tag: "Solo",
    t: "I plow on my own",
    d: "Take pre-paid jobs near you between your contracts. Get the route, snap proof, get paid instantly.",
    cta: "Plow for Pelleto",
  },
  {
    icon: Building2,
    tag: "Company",
    t: "We run a fleet",
    d: "Manage trucks, assign drivers, dispatch routes, keep your client book and get paid — all in one place.",
    cta: "Run my fleet",
  },
];

function Signup() {
  return (
    <section id="signup" className="bg-snow py-24 text-foreground">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <Label>Sign up directly</Label>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.5rem)] font-black uppercase leading-[0.9] tracking-tight">
            However you do winter.
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Clients, solo removers and companies all sign up on the same
            platform — pick your lane and you&rsquo;re running the same night.
          </p>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {PATHS.map((p) => (
            <div
              key={p.tag}
              className="group flex flex-col rounded-2xl border border-border bg-secondary/40 p-7 transition hover:border-accent/50 hover:bg-secondary"
            >
              <div className="flex items-center justify-between">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-nuit text-snow">
                  <p.icon className="h-5 w-5" />
                </div>
                <span className="font-mono text-[11px] font-bold uppercase tracking-widest text-accent">
                  {p.tag}
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-black uppercase tracking-tight">
                {p.t}
              </h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">
                {p.d}
              </p>
              <a
                href="#"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-nuit group-hover:text-accent"
              >
                {p.cta}
                <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- fleet features ---------- */

const FEATURES = [
  {
    icon: Truck,
    t: "Vehicle fleet",
    d: "Every truck, loader and skid in one registry — hours, status and maintenance at a glance.",
  },
  {
    icon: Users,
    t: "Driver assignments",
    d: "Assign a driver to each vehicle, set shifts, and reassign on the fly when a truck goes down.",
  },
  {
    icon: MapPin,
    t: "Live routes & map",
    d: "Build routes, order the stops and watch the whole fleet move in real time through the storm.",
  },
  {
    icon: Home,
    t: "Clients & CRM",
    d: "Your whole client book — addresses, contracts, history and notes, synced to every job.",
  },
  {
    icon: CreditCard,
    t: "Jobs & payments",
    d: "Charge on completion, send receipts, track payouts per driver and per truck.",
  },
  {
    icon: Repeat,
    t: "Buy & sell runs",
    d: "Too many jobs? Sell a run. Empty truck? Buy pre-paid jobs in your area from other crews.",
  },
];

function Fleet() {
  return (
    <section id="fleet" className="bg-nuit py-24 text-snow">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-3xl">
          <Label>The platform</Label>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.5rem)] font-black uppercase leading-[0.9] tracking-tight">
            Complete fleet
            <br />
            management.
          </h2>
        </div>
        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <div key={f.t} className="bg-nuit p-7 transition-colors hover:bg-[#16308f]">
              <div className="grid h-11 w-11 place-items-center rounded-xl bg-accent/15 text-accent">
                <f.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-black uppercase tracking-tight">
                {f.t}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-snow/65">{f.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- how ---------- */

function How() {
  const steps = [
    { n: "01", t: "Add your fleet", d: "Register your trucks and crew, draw your service area." },
    { n: "02", t: "Assign & dispatch", d: "Put a driver on each truck and push routes to their phones." },
    { n: "03", t: "Clear & cash in", d: "Crews follow the route, snap proof and get paid the moment it's done." },
  ];
  return (
    <section id="how" className="bg-frost py-24 text-foreground">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <Label>How it works</Label>
          <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,3.75rem)] font-black uppercase leading-[0.9] tracking-tight">
            Live before the
            <br />
            next snowfall.
          </h2>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n}>
              <span className="font-display text-6xl font-black text-accent/30">
                {s.n}
              </span>
              <h3 className="mt-2 font-display text-2xl font-black uppercase tracking-tight">
                {s.t}
              </h3>
              <p className="mt-2 text-muted-foreground">{s.d}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- reviews ---------- */

const REVIEWS = [
  {
    q: "We run six trucks now and I finally see every one of them on a single screen. Dispatch takes minutes.",
    n: "Marc Lavoie",
    r: "Owner · Déneigement Boréal",
  },
  {
    q: "The photo proof killed every callback we used to fight about. My drivers just plow and move on.",
    n: "Jessica Tremblay",
    r: "Ops · SnowPro Rive-Sud",
  },
  {
    q: "Money hits before the truck is back in the garage. I stopped chasing invoices entirely.",
    n: "Dave O'Connor",
    r: "Owner · Yukon Ops",
  },
];

function Reviews() {
  return (
    <section className="bg-snow py-24 text-foreground">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <Label>From the crews</Label>
            <h2 className="mt-4 font-display text-[clamp(2.2rem,5vw,3.75rem)] font-black uppercase leading-[0.9] tracking-tight">
              Built with the
              <br />
              people who plow.
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5 text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-5 w-5 fill-current" />
              ))}
            </div>
            <span className="font-mono text-sm font-bold">4.9 · 120+ crews</span>
          </div>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {REVIEWS.map((rv) => (
            <figure
              key={rv.n}
              className="flex flex-col justify-between rounded-2xl border border-border bg-secondary/40 p-7"
            >
              <div>
                <div className="flex gap-0.5 text-accent">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <blockquote className="mt-4 text-[17px] font-medium leading-relaxed">
                  &ldquo;{rv.q}&rdquo;
                </blockquote>
              </div>
              <figcaption className="mt-6 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-nuit font-display text-sm font-black text-snow">
                  {rv.n[0]}
                </span>
                <div>
                  <p className="font-semibold">{rv.n}</p>
                  <p className="font-mono text-[11px] uppercase tracking-wide text-muted-foreground">
                    {rv.r}
                  </p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- CTA + footer ---------- */

function CTA() {
  return (
    <section id="pricing" className="bg-nuit text-snow">
      <div className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid items-center gap-8 md:grid-cols-[1.4fr_0.6fr]">
          <div>
            <Label>Before the next storm</Label>
            <h2 className="mt-4 font-display text-[clamp(2.6rem,7vw,5.5rem)] font-black uppercase leading-[0.86] tracking-tight">
              Run your fleet
              <br />
              like you mean it.
            </h2>
          </div>
          <div className="md:text-right">
            <p className="mb-6 text-snow/70">
              Start free tonight. No card, no contract — you only pay when
              you&rsquo;re making money.
            </p>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <ArrowBtn tone="accent" href="#signup">
                Start free
              </ArrowBtn>
              <ArrowBtn tone="ghost">Talk to us</ArrowBtn>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    { h: "Platform", links: ["Fleet", "Dispatch", "Payments", "Mobile app"] },
    { h: "Sign up", links: ["Client", "Solo remover", "Company"] },
    { h: "Company", links: ["About", "Careers", "Contact", "Legal"] },
  ];
  return (
    <footer className="border-t border-border bg-snow text-foreground">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Wordmark />
            <p className="mt-3 text-sm text-muted-foreground">
              Complete fleet management for Canadian snow removal. Made in
              Québec, built for the cold.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
                {c.h}
              </p>
              <ul className="mt-4 space-y-2">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm hover:text-accent">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 font-mono text-xs uppercase tracking-wide text-muted-foreground sm:flex-row">
          <span>© 2026 Pelleto</span>
          <span>pelleto.ca · EN / FR</span>
        </div>
      </div>
    </footer>
  );
}

export default function Landing() {
  return (
    <div className="bg-snow">
      <Hero />
      <Signup />
      <Fleet />
      <How />
      <Reviews />
      <CTA />
      <Footer />
    </div>
  );
}
