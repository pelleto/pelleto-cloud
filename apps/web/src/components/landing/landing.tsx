"use client";

import * as React from "react";
import {
  ArrowRight,
  Check,
  Menu,
  MapPin,
  CreditCard,
  Truck,
  CalendarClock,
  Snowflake,
  ShieldCheck,
  Star,
} from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";

const NAV = [
  { title: "Product", href: "#product" },
  { title: "Features", href: "#features" },
  { title: "How it works", href: "#how" },
  { title: "Pricing", href: "#pricing" },
];

function Logo({ className }: { className?: string }) {
  return (
    <a href="#" className={cn("flex items-end leading-none", className)}>
      <span className="text-2xl font-extrabold tracking-tight text-foreground">
        Pelleto
      </span>
      <span className="mb-[3px] ml-0.5 inline-block h-2 w-2 rounded-full bg-accent" />
    </a>
  );
}

function Navbar() {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Logo />
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <a
              key={n.title}
              href={n.href}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {n.title}
            </a>
          ))}
        </nav>
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#"
            className="text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            Sign in
          </a>
          <Button size="sm">Start free</Button>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetTitle className="normal-case">
              <Logo />
            </SheetTitle>
            <nav className="mt-6 flex flex-col gap-1">
              {NAV.map((n) => (
                <SheetClose asChild key={n.title}>
                  <a
                    href={n.href}
                    className="rounded-md px-3 py-2 text-base font-medium hover:bg-secondary"
                  >
                    {n.title}
                  </a>
                </SheetClose>
              ))}
            </nav>
            <Button className="mt-6 w-full">Start free</Button>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 60% at 70% 10%, rgba(31,63,214,.08), transparent 70%)",
        }}
      />
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-semibold text-muted-foreground">
            <Snowflake className="h-3.5 w-3.5 text-primary" />
            Built for Canadian snow businesses
          </span>
          <h1 className="mt-5 font-sans text-[clamp(2.5rem,5vw,3.75rem)] font-extrabold leading-[1.05] tracking-tight text-foreground normal-case">
            The operating system for{" "}
            <span className="text-primary">winter work.</span>
          </h1>
          <p className="mt-5 max-w-md text-lg text-muted-foreground">
            Take jobs, dispatch crews, track every route and get paid — one
            platform that runs your whole snow-removal operation.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button size="lg">
              Start free <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button variant="outline" size="lg">
              Book a demo
            </Button>
          </div>
          <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <Check className="h-4 w-4 text-primary" /> No card needed
            <span className="mx-1">·</span>
            <Check className="h-4 w-4 text-primary" /> Set up in minutes
          </div>
        </div>

        {/* product mockup */}
        <div className="relative">
          <div className="rounded-2xl border border-border bg-card shadow-xl shadow-primary/5">
            <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
              <span className="h-3 w-3 rounded-full bg-destructive/70" />
              <span className="h-3 w-3 rounded-full bg-highlight" />
              <span className="h-3 w-3 rounded-full bg-primary/40" />
              <span className="ml-3 text-xs font-medium text-muted-foreground">
                app.pelleto.ca
              </span>
            </div>
            <div className="p-5">
              <div className="mb-4 flex items-center justify-between">
                <div>
                  <p className="text-xs font-medium text-muted-foreground">
                    Tonight&rsquo;s route
                  </p>
                  <p className="text-xl font-bold text-foreground">
                    18 driveways
                  </p>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
                  In progress
                </span>
              </div>
              <div className="space-y-2">
                {[
                  { a: "142 Rue Saint-Denis", s: "Done" },
                  { a: "7 Maple Crescent", s: "On the way" },
                  { a: "3300 Côte-des-Neiges", s: "Queued" },
                ].map((r, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-lg bg-secondary px-3 py-2.5"
                  >
                    <span className="flex items-center gap-2 text-sm font-medium text-foreground">
                      <MapPin className="h-4 w-4 text-primary" />
                      {r.a}
                    </span>
                    <span
                      className={cn(
                        "text-xs font-semibold",
                        r.s === "Done"
                          ? "text-primary"
                          : "text-muted-foreground",
                      )}
                    >
                      {r.s}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-4 flex items-center justify-between rounded-lg bg-primary px-4 py-3 text-primary-foreground">
                <span className="text-sm font-medium">Collected tonight</span>
                <span className="text-lg font-extrabold">$1,240</span>
              </div>
            </div>
          </div>
          <div className="absolute -right-3 -top-3 rounded-xl border border-border bg-card px-3 py-2 shadow-lg">
            <p className="text-[10px] font-medium text-muted-foreground">
              Paid out
            </p>
            <p className="text-sm font-extrabold text-foreground">+$8,970</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function Logos() {
  const names = ["NordiQ", "Frost Co", "SnowPro", "Boréal", "Blanchon", "Yukon Ops"];
  return (
    <section className="border-y border-border bg-secondary/40">
      <div className="mx-auto max-w-6xl px-5 py-8">
        <p className="mb-5 text-center text-xs font-semibold uppercase tracking-widest text-muted-foreground">
          Trusted by snow crews across Canada
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {names.map((n) => (
            <span
              key={n}
              className="text-lg font-bold tracking-tight text-muted-foreground/70"
            >
              {n}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

const FEATURES = [
  {
    icon: CalendarClock,
    title: "Jobs on autopilot",
    body: "Customers book and pay in seconds. New jobs drop straight onto tonight's route.",
  },
  {
    icon: Truck,
    title: "Smart dispatch",
    body: "Assign crews, optimize routes and watch progress live from one map.",
  },
  {
    icon: CreditCard,
    title: "Get paid instantly",
    body: "Charge on completion, send receipts and track payouts — no chasing invoices.",
  },
  {
    icon: MapPin,
    title: "Proof of work",
    body: "Every cleared driveway is timestamped and photographed before the crew leaves.",
  },
  {
    icon: ShieldCheck,
    title: "Built for the cold",
    body: "Works offline in the storm and syncs the moment you're back in range.",
  },
  {
    icon: Snowflake,
    title: "Fill your route",
    body: "Pelleto sends you pre-paid jobs in your area between your own contracts.",
  },
];

function Features() {
  return (
    <section id="features" className="mx-auto max-w-6xl px-5 py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold text-primary">Everything in one place</p>
        <h2 className="mt-3 text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight text-foreground normal-case">
          Run winter like a pro
        </h2>
        <p className="mt-4 text-lg text-muted-foreground">
          From the first flake to the final payout, Pelleto handles the busywork
          so your crews can keep moving.
        </p>
      </div>
      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f) => (
          <div
            key={f.title}
            className="rounded-2xl border border-border bg-card p-6 transition-shadow hover:shadow-lg hover:shadow-primary/5"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <f.icon className="h-5 w-5" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-foreground normal-case">
              {f.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              {f.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { n: "01", t: "Connect your crew", d: "Add your trucks and team, draw your service area." },
    { n: "02", t: "Take jobs", d: "Customers book and pay; jobs land on your route automatically." },
    { n: "03", t: "Clear & cash in", d: "Follow the route, snap proof, get paid the moment it's done." },
  ];
  return (
    <section id="how" className="bg-secondary/40 py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-2xl">
          <p className="text-sm font-semibold text-primary">How it works</p>
          <h2 className="mt-3 text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight text-foreground normal-case">
            Up and running the same night
          </h2>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          {steps.map((s) => (
            <div key={s.n}>
              <span className="text-5xl font-extrabold text-primary/25">
                {s.n}
              </span>
              <h3 className="mt-3 text-xl font-bold text-foreground normal-case">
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

function Proof() {
  const stats = [
    { k: "120k+", v: "driveways cleared" },
    { k: "4.9/5", v: "crew rating" },
    { k: "< 2 min", v: "to get paid" },
  ];
  return (
    <section className="mx-auto max-w-6xl px-5 py-24">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div className="rounded-3xl border border-border bg-card p-8">
          <div className="flex gap-0.5 text-highlight">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} className="h-5 w-5 fill-current" />
            ))}
          </div>
          <p className="mt-4 text-xl font-medium leading-relaxed text-foreground">
            &ldquo;We replaced three apps and a whiteboard with Pelleto. Last
            storm we did 60% more driveways with the same two trucks.&rdquo;
          </p>
          <div className="mt-6 flex items-center gap-3">
            <span className="h-11 w-11 rounded-full bg-gradient-to-br from-primary to-nuit" />
            <div>
              <p className="font-semibold text-foreground">Marc Lavoie</p>
              <p className="text-sm text-muted-foreground">
                Owner, Déneigement Boréal
              </p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-4">
          {stats.map((s) => (
            <div
              key={s.v}
              className="rounded-2xl border border-border bg-card p-6 text-center"
            >
              <p className="text-3xl font-extrabold text-primary">{s.k}</p>
              <p className="mt-1 text-xs font-medium text-muted-foreground">
                {s.v}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section id="pricing" className="mx-auto max-w-6xl px-5 pb-24">
      <div className="relative overflow-hidden rounded-3xl bg-primary px-8 py-16 text-center text-primary-foreground">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgba(255,255,255,.7) 1px, transparent 1.5px)",
            backgroundSize: "40px 40px",
            maskImage: "linear-gradient(to bottom, #000, transparent)",
            WebkitMaskImage: "linear-gradient(to bottom, #000, transparent)",
          }}
        />
        <div className="relative mx-auto max-w-xl">
          <h2 className="text-[clamp(1.8rem,4vw,2.75rem)] font-extrabold tracking-tight normal-case">
            Ready before the next storm?
          </h2>
          <p className="mt-3 text-[color:#DDE6FF]">
            Start free today. No card, no contract — pay only when you&rsquo;re
            making money.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button variant="accent" size="lg">
              Start free <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
            <Button
              size="lg"
              className="border-2 border-white/40 bg-transparent text-primary-foreground hover:bg-white/10"
            >
              Talk to us
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const cols = [
    { h: "Product", links: ["Features", "Pricing", "Mobile app", "Changelog"] },
    { h: "Company", links: ["About", "Careers", "Contact", "Blog"] },
    { h: "Legal", links: ["Privacy", "Terms", "Security"] },
  ];
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.5fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-3 text-sm text-muted-foreground">
              The operating system for winter work. Designed in Québec, built
              for the Canadian cold.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <p className="text-sm font-semibold text-foreground">{c.h}</p>
              <ul className="mt-3 space-y-2">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row">
          <span>© 2026 Pelleto</span>
          <span>pelleto.ca · EN / FR</span>
        </div>
      </div>
    </footer>
  );
}

export default function Landing() {
  return (
    <div className="bg-background">
      <Navbar />
      <main>
        <Hero />
        <Logos />
        <Features />
        <HowItWorks />
        <Proof />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
