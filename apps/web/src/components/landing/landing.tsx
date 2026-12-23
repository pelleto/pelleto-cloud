"use client";

import * as React from "react";
import { ArrowRight, ArrowUpRight, Menu, Star } from "lucide-react";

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

function Label({ children, className }: React.PropsWithChildren<{ className?: string }>) {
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
}: React.PropsWithChildren<{ tone?: "accent" | "snow" | "ghost" }>) {
  return (
    <a
      href="#"
      className={cn(
        "group inline-flex items-center gap-3 rounded-full py-1.5 pl-6 pr-1.5 text-sm font-bold transition",
        tone === "accent" && "bg-accent text-accent-foreground hover:brightness-105",
        tone === "snow" && "bg-snow text-nuit hover:bg-white",
        tone === "ghost" &&
          "border border-white/30 text-snow hover:bg-white/10",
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
  { title: "Platform", href: "#platform" },
  { title: "How it works", href: "#how" },
  { title: "Crews", href: "#crews" },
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
        <div className="hidden md:block">
          <ArrowBtn tone="accent">Book a call</ArrowBtn>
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
              <ArrowBtn tone="accent">Book a call</ArrowBtn>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

/* ---------- hero ---------- */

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
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-28 md:grid-cols-[1.15fr_0.85fr] md:pb-20 md:pt-40">
        <div>
          <div className="mb-6 flex items-center gap-3">
            <div className="flex gap-0.5 text-accent">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-3.5 w-3.5 fill-current" />
              ))}
            </div>
            <Label className="text-snow/60">Winter ops platform · Montréal</Label>
          </div>

          <h1 className="font-display text-[clamp(3.25rem,9vw,7rem)] font-black uppercase leading-[0.86] tracking-tight">
            We run the
            <br />
            <span className="text-accent">whole storm</span> for you.
          </h1>

          <p className="mt-7 max-w-md text-lg text-snow/75">
            Jobs, crews, routes, proof and payouts — Pelleto handles the chaos of
            a snow night so you can keep plowing and keep earning.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <ArrowBtn tone="accent">Start free</ArrowBtn>
            <ArrowBtn tone="ghost">See a storm run</ArrowBtn>
          </div>
        </div>

        {/* tilted product card */}
        <div className="relative md:translate-y-2">
          <div className="rotate-[2.5deg] rounded-[1.4rem] border border-white/10 bg-[#16308f] p-1.5 shadow-2xl">
            <div className="rounded-[1.1rem] bg-snow p-4 text-nuit">
              <div className="mb-3 flex items-center justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-widest text-muted-foreground">
                    Tonight
                  </p>
                  <p className="text-xl font-extrabold">18 driveways</p>
                </div>
                <span className="rounded-full bg-accent px-3 py-1 text-[11px] font-bold text-nuit">
                  LIVE
                </span>
              </div>
              <div className="space-y-2">
                {[
                  ["142 Rue Saint-Denis", "Done"],
                  ["7 Maple Crescent", "On the way"],
                  ["3300 Côte-des-Neiges", "Queued"],
                ].map(([a, s]) => (
                  <div
                    key={a}
                    className="flex items-center justify-between rounded-lg bg-frost px-3 py-2.5 text-sm font-semibold"
                  >
                    <span>{a}</span>
                    <span
                      className={cn(
                        "font-mono text-[11px] uppercase",
                        s === "Done" ? "text-accent" : "text-muted-foreground",
                      )}
                    >
                      {s}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between rounded-lg bg-nuit px-4 py-3 text-snow">
                <span className="text-sm font-semibold">Collected</span>
                <span className="text-lg font-extrabold">$1,240</span>
              </div>
            </div>
          </div>
          <div className="absolute -left-4 bottom-4 -rotate-6 rounded-xl bg-highlight px-3 py-2 text-nuit shadow-xl">
            <p className="font-mono text-[9px] uppercase tracking-widest">Paid out</p>
            <p className="text-base font-extrabold">+$8,970</p>
          </div>
        </div>
      </div>

      {/* logo marquee */}
      <div className="relative border-t border-white/10">
        <div className="mx-auto max-w-6xl overflow-hidden px-5 py-6 [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
          <div className="flex w-max animate-[marquee_26s_linear_infinite] items-center gap-14">
            {[...Array(2)].flatMap((_, k) =>
              ["NordiQ", "Frost Co", "SnowPro", "Boréal", "Blanchon", "Yukon Ops"].map(
                (b) => (
                  <span
                    key={`${k}-${b}`}
                    className="font-display text-xl font-black uppercase tracking-tight text-snow/40"
                  >
                    {b}
                  </span>
                ),
              ),
            )}
          </div>
        </div>
      </div>
      <style>{`@keyframes marquee{to{transform:translateX(-50%)}}`}</style>
    </section>
  );
}

/* ---------- platform (numbered) ---------- */

const PILLARS = [
  {
    n: "01",
    t: "Take the jobs",
    d: "Customers book and pay in seconds. Every new job drops straight onto tonight's route — no phone calls, no texts.",
  },
  {
    n: "02",
    t: "Send the crews",
    d: "Assign trucks, order the stops and watch the whole fleet move on one live map, even in the middle of the storm.",
  },
  {
    n: "03",
    t: "Prove the work",
    d: "A timestamped photo of every cleared driveway before the crew pulls away. Zero callbacks, zero arguments.",
  },
  {
    n: "04",
    t: "Get the money",
    d: "Charge on completion, send the receipt, see the payout. The cash is in before the plow is back in the garage.",
  },
];

function Platform() {
  return (
    <section id="platform" className="bg-snow py-24 text-foreground">
      <div className="mx-auto max-w-6xl px-5">
        <div className="max-w-3xl">
          <Label>What Pelleto runs</Label>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,4.5rem)] font-black uppercase leading-[0.9] tracking-tight">
            One system for the
            <br />
            whole snow night.
          </h2>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {PILLARS.map((p) => (
            <div
              key={p.n}
              className="group flex flex-col justify-between rounded-2xl border border-border bg-secondary/50 p-7 transition-colors hover:bg-secondary"
            >
              <div>
                <span className="font-mono text-sm font-bold text-accent">
                  {p.n}
                </span>
                <h3 className="mt-5 font-display text-3xl font-black uppercase tracking-tight">
                  {p.t}
                </h3>
                <p className="mt-3 max-w-sm text-muted-foreground">{p.d}</p>
              </div>
              <div className="mt-8">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-accent text-nuit transition group-hover:translate-x-0.5">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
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
    q: "We replaced three apps and a whiteboard with Pelleto. Last storm we did 60% more driveways with the same two trucks.",
    n: "Marc Lavoie",
    r: "Owner · Déneigement Boréal",
  },
  {
    q: "The photo proof alone killed every callback we used to fight about. My guys just plow and move on.",
    n: "Jessica Tremblay",
    r: "Ops · SnowPro Rive-Sud",
  },
  {
    q: "Money hits before the truck is back. I stopped chasing invoices entirely this winter.",
    n: "Dave O'Connor",
    r: "Owner · Yukon Ops",
  },
];

function Reviews() {
  return (
    <section id="crews" className="bg-frost py-24 text-foreground">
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
              className="flex flex-col justify-between rounded-2xl border border-border bg-snow p-7"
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
              Stop running
              <br />
              winter on paper.
            </h2>
          </div>
          <div className="md:text-right">
            <p className="mb-6 text-snow/70">
              Start free tonight. No card, no contract — you only pay when
              you&rsquo;re making money.
            </p>
            <div className="flex flex-wrap gap-3 md:justify-end">
              <ArrowBtn tone="accent">Start free</ArrowBtn>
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
    { h: "Platform", links: ["Jobs", "Dispatch", "Payments", "Mobile app"] },
    { h: "Company", links: ["About", "Careers", "Contact", "Press"] },
    { h: "Legal", links: ["Privacy", "Terms", "Security"] },
  ];
  return (
    <footer className="border-t border-border bg-snow text-foreground">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Wordmark />
            <p className="mt-3 text-sm text-muted-foreground">
              The platform that runs the Canadian winter. Made in Québec, built
              for the cold.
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
      <Platform />
      <Reviews />
      <CTA />
      <Footer />
    </div>
  );
}
