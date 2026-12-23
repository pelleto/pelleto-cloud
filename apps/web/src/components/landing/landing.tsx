"use client";

import * as React from "react";
import {
  Menu,
  Truck,
  Check,
  ArrowRight,
  Home,
  User,
  Building2,
  Plus,
} from "lucide-react";

import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";

/* ============================================================= bits */

function Wordmark({ className }: { className?: string }) {
  return (
    <a href="#" className={cn("flex items-end leading-none", className)}>
      <span className="text-[22px] font-extrabold lowercase tracking-tight text-nuit">
        pelleto
      </span>
      <span className="mb-[3px] ml-0.5 inline-block h-2 w-2 rounded-full bg-plough" />
    </a>
  );
}

function PrimaryBtn({
  children,
  className,
  href = "#",
}: React.PropsWithChildren<{ className?: string; href?: string }>) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full bg-cobalt px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-nuit",
        className,
      )}
    >
      {children}
    </a>
  );
}

function GhostBtn({
  children,
  className,
  href = "#",
}: React.PropsWithChildren<{ className?: string; href?: string }>) {
  return (
    <a
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-nuit transition hover:border-slate-300 hover:bg-slate-50",
        className,
      )}
    >
      {children}
    </a>
  );
}

/* ============================================================= nav */

const NAV = [
  { title: "Product", href: "#product" },
  { title: "For companies", href: "#audiences" },
  { title: "Pricing", href: "#pricing" },
  { title: "Support", href: "#" },
];

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/85 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <div className="flex items-center gap-8">
          <Wordmark />
          <nav className="hidden items-center gap-6 md:flex">
            {NAV.map((n) => (
              <a
                key={n.title}
                href={n.href}
                className="text-sm font-medium text-slate-600 transition hover:text-nuit"
              >
                {n.title}
              </a>
            ))}
          </nav>
        </div>
        <div className="hidden items-center gap-3 md:flex">
          <a href="#" className="text-sm font-semibold text-nuit hover:text-cobalt">
            Sign in
          </a>
          <PrimaryBtn href="#audiences" className="px-4 py-2">
            Start free
          </PrimaryBtn>
        </div>
        <Sheet>
          <SheetTrigger asChild>
            <button className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200 text-nuit md:hidden">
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
                    className="rounded-md px-3 py-2 text-base font-medium hover:bg-slate-50"
                  >
                    {n.title}
                  </a>
                </SheetClose>
              ))}
            </nav>
            <PrimaryBtn href="#audiences" className="mt-6 w-full">
              Start free
            </PrimaryBtn>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

/* ====================================================== app dashboard */

function StatusDot({ color }: { color: string }) {
  return <span className={cn("inline-block h-2 w-2 rounded-full", color)} />;
}

function Avatar({ initials, color }: { initials: string; color: string }) {
  return (
    <span
      className={cn(
        "grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-bold text-white",
        color,
      )}
    >
      {initials}
    </span>
  );
}

function AppDashboard() {
  const sidebar = ["Dashboard", "Fleet", "Routes", "Clients", "Payments"];
  const trucks = [
    { name: "Truck 01", sub: "F-350 · Plateau", drv: "ML", c: "bg-cobalt", st: "Plowing", dot: "bg-emerald-500" },
    { name: "Truck 02", sub: "Loader · Rosemont", drv: "JT", c: "bg-plough", st: "Plowing", dot: "bg-emerald-500" },
    { name: "Truck 03", sub: "F-250 · Verdun", drv: "DO", c: "bg-violet-500", st: "En route", dot: "bg-amber-500" },
    { name: "Truck 04", sub: "Skid · —", drv: "+", c: "bg-slate-300", st: "Garage", dot: "bg-slate-300" },
  ];
  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-[0_24px_60px_-20px_rgba(16,32,110,0.35)]">
      <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-slate-300" />
        <span className="ml-3 rounded-md bg-white px-3 py-1 text-[11px] text-slate-400 ring-1 ring-slate-200">
          app.pelleto.ca/fleet
        </span>
      </div>
      <div className="flex">
        <aside className="hidden w-40 shrink-0 flex-col gap-1 border-r border-slate-100 bg-white p-3 sm:flex">
          <div className="px-2 pb-3">
            <Wordmark />
          </div>
          {sidebar.map((s, i) => (
            <span
              key={s}
              className={cn(
                "rounded-lg px-3 py-2 text-[13px] font-medium",
                i === 1 ? "bg-frost text-cobalt" : "text-slate-500",
              )}
            >
              {s}
            </span>
          ))}
        </aside>
        <div className="min-w-0 flex-1 p-4">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <p className="text-[13px] text-slate-400">Tonight’s storm</p>
              <h3 className="text-lg font-bold text-nuit">Fleet overview</h3>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-600">
              <StatusDot color="bg-emerald-500" /> Live
            </span>
          </div>
          <div className="mb-4 grid grid-cols-3 gap-3">
            {[
              ["Trucks out", "3 / 4"],
              ["Driveways", "48"],
              ["Collected", "$4,820"],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-slate-100 bg-white p-3">
                <p className="text-[11px] text-slate-400">{k}</p>
                <p className="text-base font-bold text-nuit">{v}</p>
              </div>
            ))}
          </div>
          <div className="grid gap-3 lg:grid-cols-[1.1fr_1fr]">
            <div className="relative h-44 overflow-hidden rounded-xl border border-slate-100 bg-frost">
              <div
                className="absolute inset-0 opacity-60"
                style={{
                  backgroundImage:
                    "linear-gradient(#dfe6ff 1px, transparent 1px), linear-gradient(90deg, #dfe6ff 1px, transparent 1px)",
                  backgroundSize: "22px 22px",
                }}
              />
              <svg className="absolute inset-0 h-full w-full" viewBox="0 0 300 180" fill="none">
                <path d="M30 150 C 80 120, 90 60, 150 70 S 250 40, 270 30" stroke="#1F3FD6" strokeWidth="2.5" strokeDasharray="6 5" fill="none" />
              </svg>
              {([[30, 150, "bg-cobalt"], [150, 70, "bg-plough"], [270, 30, "bg-violet-500"]] as [number, number, string][]).map(
                ([x, y, c], i) => (
                  <span
                    key={i}
                    className={cn("absolute grid h-6 w-6 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full text-white shadow", c)}
                    style={{ left: `${(x / 300) * 100}%`, top: `${(y / 180) * 100}%` }}
                  >
                    <Truck className="h-3 w-3" />
                  </span>
                ),
              )}
            </div>
            <div className="space-y-2">
              {trucks.map((t) => (
                <div
                  key={t.name}
                  className="flex items-center gap-2.5 rounded-xl border border-slate-100 bg-white px-3 py-2"
                >
                  <Avatar initials={t.drv} color={t.c} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[13px] font-semibold text-nuit">{t.name}</p>
                    <p className="truncate text-[11px] text-slate-400">{t.sub}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-500">
                    <StatusDot color={t.dot} />
                    {t.st}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================= hero */

function Hero() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[480px] bg-gradient-to-b from-frost to-white" />
      <div className="relative mx-auto max-w-6xl px-5 pb-20 pt-16 text-center">
        <a
          href="#"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-600 shadow-sm"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-plough" />
          Now onboarding crews for winter 2026
        </a>
        <h1 className="mx-auto max-w-3xl text-balance text-5xl font-extrabold leading-[1.05] tracking-tight text-nuit sm:text-6xl">
          Snow removal software that runs your whole fleet
        </h1>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-600">
          Pelleto puts your trucks, drivers, routes, clients and payments in one
          place — so every storm runs itself and you get paid the same night.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <PrimaryBtn href="#audiences" className="w-full px-6 sm:w-auto">
            Start free <ArrowRight className="h-4 w-4" />
          </PrimaryBtn>
          <GhostBtn className="w-full px-6 sm:w-auto">Book a demo</GhostBtn>
        </div>
        <p className="mt-4 text-sm text-slate-400">
          Free to start. No credit card. Set up in an afternoon.
        </p>
        <div className="mt-14">
          <AppDashboard />
        </div>
      </div>
    </section>
  );
}

/* ============================================================ logos */

function Logos() {
  const brands = ["Déneigement Boréal", "SnowPro", "Frost Co", "NordiQ", "Yukon Ops"];
  return (
    <section className="border-y border-slate-100 bg-white py-10">
      <div className="mx-auto max-w-6xl px-5">
        <p className="text-center text-sm text-slate-400">
          Trusted by snow-removal crews across Canada
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {brands.map((b) => (
            <span key={b} className="text-lg font-bold tracking-tight text-slate-300">
              {b}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========================================================= features */

function FeatureRow({
  flip,
  kicker,
  title,
  body,
  points,
  visual,
}: {
  flip?: boolean;
  kicker: string;
  title: string;
  body: string;
  points: string[];
  visual: React.ReactNode;
}) {
  return (
    <div className="grid items-center gap-10 md:grid-cols-2">
      <div className={cn(flip && "md:order-2")}>
        <p className="text-sm font-semibold text-cobalt">{kicker}</p>
        <h3 className="mt-3 text-3xl font-bold tracking-tight text-nuit sm:text-4xl">
          {title}
        </h3>
        <p className="mt-4 text-lg leading-relaxed text-slate-600">{body}</p>
        <ul className="mt-6 space-y-3">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-slate-700">
              <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-600">
                <Check className="h-3 w-3" />
              </span>
              {p}
            </li>
          ))}
        </ul>
      </div>
      <div className={cn(flip && "md:order-1")}>{visual}</div>
    </div>
  );
}

function AssignVisual() {
  const rows = [
    { t: "Truck 01 · F-350", d: "Marc Lavoie", c: "bg-cobalt", i: "ML" },
    { t: "Truck 02 · Loader", d: "Jessica Tremblay", c: "bg-plough", i: "JT" },
    { t: "Truck 03 · F-250", d: "Dave O’Connor", c: "bg-violet-500", i: "DO" },
  ];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-center justify-between">
        <p className="font-semibold text-nuit">Assign tonight’s crew</p>
        <span className="rounded-md bg-frost px-2 py-1 text-xs font-medium text-cobalt">
          4 trucks
        </span>
      </div>
      <div className="space-y-2.5">
        {rows.map((r) => (
          <div
            key={r.t}
            className="flex items-center gap-3 rounded-xl border border-slate-100 px-3 py-2.5"
          >
            <Avatar initials={r.i} color={r.c} />
            <div className="flex-1">
              <p className="text-sm font-semibold text-nuit">{r.t}</p>
              <p className="text-xs text-slate-400">{r.d}</p>
            </div>
            <span className="text-xs font-medium text-emerald-600">Assigned</span>
          </div>
        ))}
        <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-slate-200 px-3 py-2.5 text-sm font-medium text-slate-400">
          <Plus className="h-4 w-4" /> Assign Truck 04
        </button>
      </div>
    </div>
  );
}

function PayVisual() {
  const rows: [string, string][] = [
    ["142 Rue Saint-Denis", "$45"],
    ["7 Maple Crescent", "$60"],
    ["3300 Côte-des-Neiges", "$55"],
  ];
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-4 flex items-end justify-between">
        <div>
          <p className="text-sm text-slate-400">Collected tonight</p>
          <p className="text-3xl font-extrabold text-nuit">$4,820</p>
        </div>
        <span className="rounded-md bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-600">
          Auto-paid
        </span>
      </div>
      <div className="space-y-2">
        {rows.map(([a, p]) => (
          <div
            key={a}
            className="flex items-center justify-between rounded-lg bg-slate-50 px-3 py-2.5 text-sm"
          >
            <span className="font-medium text-nuit">{a}</span>
            <span className="flex items-center gap-2 text-slate-500">
              {p}
              <span className="rounded bg-emerald-100 px-1.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                Paid
              </span>
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

function MapVisual() {
  return (
    <div className="relative h-72 overflow-hidden rounded-2xl border border-slate-200 bg-frost shadow-sm">
      <div
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(#dfe6ff 1px, transparent 1px), linear-gradient(90deg, #dfe6ff 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 290" fill="none">
        <path d="M40 240 C 120 200, 120 110, 200 120 S 340 70, 360 50" stroke="#1F3FD6" strokeWidth="3" strokeDasharray="7 6" />
      </svg>
      {([[40, 240, "bg-cobalt", "ML"], [200, 120, "bg-plough", "JT"], [360, 50, "bg-violet-500", "DO"]] as [number, number, string, string][]).map(
        ([x, y, c, i], k) => (
          <span
            key={k}
            className={cn("absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-1 rounded-full px-2 py-1 text-[11px] font-bold text-white shadow", c)}
            style={{ left: `${(x / 400) * 100}%`, top: `${(y / 290) * 100}%` }}
          >
            <Truck className="h-3 w-3" /> {i}
          </span>
        ),
      )}
    </div>
  );
}

function Features() {
  return (
    <section id="product" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-nuit">
            Everything a snow operation needs, in one app
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Stop juggling texts, spreadsheets and a whiteboard. Run dispatch,
            fleet and billing from a single screen.
          </p>
        </div>
        <div className="mt-20 space-y-24">
          <FeatureRow
            kicker="Fleet & crew"
            title="Put the right driver on every truck"
            body="Build your fleet once, then assign drivers in seconds. When a truck goes down, reassign its route with one tap and everyone’s phone updates."
            points={[
              "Every truck, loader and skid in one registry",
              "Driver assignments, shifts and availability",
              "Reassign a route live, mid-storm",
            ]}
            visual={<AssignVisual />}
          />
          <FeatureRow
            flip
            kicker="Dispatch & routes"
            title="See your whole fleet on one map"
            body="Draw your service area, order the stops, and watch every truck move in real time. Customers get an ETA, you get proof of every cleared driveway."
            points={[
              "Live map of every truck and route",
              "Automatic stop ordering",
              "Timestamped photo proof per driveway",
            ]}
            visual={<MapVisual />}
          />
          <FeatureRow
            kicker="Clients & payments"
            title="Get paid the night of the storm"
            body="Customers book and pay from their phone. Pelleto charges on completion, sends the receipt and tracks the payout per truck — no more chasing invoices."
            points={[
              "Online booking and client CRM",
              "Charge automatically on completion",
              "Payouts tracked per driver and truck",
            ]}
            visual={<PayVisual />}
          />
        </div>
      </div>
    </section>
  );
}

/* ======================================================== audiences */

const AUD = [
  {
    icon: Home,
    t: "Homeowners",
    d: "Enter your address, get a price, and a local crew clears your driveway — with a photo when it’s done.",
    cta: "Book a clearing",
  },
  {
    icon: User,
    t: "Solo removers",
    d: "Take pre-paid jobs near you between your own contracts. Get the route, snap proof, get paid instantly.",
    cta: "Start plowing",
  },
  {
    icon: Building2,
    t: "Companies",
    d: "Run your whole fleet — trucks, drivers, routes, clients and billing — from one dashboard.",
    cta: "Run my fleet",
    featured: true,
  },
];

function Audiences() {
  return (
    <section id="audiences" className="bg-frost py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-4xl font-bold tracking-tight text-nuit">
            Sign up in the way that fits you
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Homeowners, solo removers and full companies all start on Pelleto —
            pick your path and you’re live the same day.
          </p>
        </div>
        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {AUD.map((a) => (
            <div
              key={a.t}
              className={cn(
                "flex flex-col rounded-2xl border bg-white p-7 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md",
                a.featured ? "border-cobalt ring-1 ring-cobalt" : "border-slate-200",
              )}
            >
              {a.featured && (
                <span className="mb-4 w-fit rounded-full bg-cobalt px-2.5 py-1 text-[11px] font-semibold text-white">
                  Most popular
                </span>
              )}
              <span
                className={cn(
                  "grid h-12 w-12 place-items-center rounded-xl",
                  a.featured ? "bg-cobalt text-white" : "bg-frost text-cobalt",
                )}
              >
                <a.icon className="h-6 w-6" />
              </span>
              <h3 className="mt-5 text-xl font-bold text-nuit">{a.t}</h3>
              <p className="mt-2 flex-1 text-slate-600">{a.d}</p>
              <a
                href="#"
                className={cn(
                  "mt-6 inline-flex items-center gap-2 text-sm font-semibold",
                  a.featured ? "text-cobalt" : "text-nuit hover:text-cobalt",
                )}
              >
                {a.cta} <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========================================================= proof */

function Proof() {
  return (
    <section className="bg-nuit py-24 text-white">
      <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-12 md:grid-cols-[1fr_auto] md:items-center">
          <figure>
            <blockquote className="max-w-2xl text-2xl font-semibold leading-snug sm:text-3xl">
              “We run six trucks now and I finally see every one of them on a
              single screen. Last storm we cleared 60% more driveways with the
              same crew.”
            </blockquote>
            <figcaption className="mt-6 flex items-center gap-3">
              <Avatar initials="ML" color="bg-plough" />
              <div>
                <p className="font-semibold">Marc Lavoie</p>
                <p className="text-sm text-white/60">Owner, Déneigement Boréal</p>
              </div>
            </figcaption>
          </figure>
          <div className="grid grid-cols-3 gap-8 md:grid-cols-1 md:gap-6">
            {([
              ["120k+", "driveways cleared"],
              ["4.9/5", "crew rating"],
              ["< 2 min", "to get paid"],
            ] as [string, string][]).map(([v, k]) => (
              <div key={k}>
                <p className="text-3xl font-extrabold">{v}</p>
                <p className="text-sm text-white/60">{k}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================== CTA */

function CTA() {
  return (
    <section id="pricing" className="bg-white py-24">
      <div className="mx-auto max-w-4xl px-5">
        <div className="rounded-3xl border border-slate-200 bg-frost p-10 text-center sm:p-14">
          <h2 className="text-4xl font-bold tracking-tight text-nuit">
            Ready before the next snowfall
          </h2>
          <p className="mx-auto mt-4 max-w-md text-lg text-slate-600">
            Set up your fleet for free today. You only pay when you’re making
            money.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <PrimaryBtn href="#audiences" className="w-full px-6 sm:w-auto">
              Start free <ArrowRight className="h-4 w-4" />
            </PrimaryBtn>
            <GhostBtn className="w-full px-6 sm:w-auto">Talk to sales</GhostBtn>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ========================================================= footer */

function Footer() {
  const cols = [
    { h: "Product", links: ["Fleet", "Dispatch", "Payments", "Mobile app"] },
    { h: "Sign up", links: ["Homeowners", "Solo removers", "Companies"] },
    { h: "Company", links: ["About", "Careers", "Contact", "Legal"] },
  ];
  return (
    <footer className="border-t border-slate-100 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-14">
        <div className="grid gap-10 md:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div className="max-w-xs">
            <Wordmark />
            <p className="mt-3 text-sm text-slate-500">
              Snow-removal software for Canadian crews. Made in Québec, built for
              the cold.
            </p>
          </div>
          {cols.map((c) => (
            <div key={c.h}>
              <p className="text-sm font-semibold text-nuit">{c.h}</p>
              <ul className="mt-4 space-y-2.5">
                {c.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-slate-500 hover:text-cobalt">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-slate-100 pt-6 text-sm text-slate-400 sm:flex-row">
          <span>© 2026 Pelleto</span>
          <span>Montréal, QC · EN / FR</span>
        </div>
      </div>
    </footer>
  );
}

export default function Landing() {
  return (
    <div className="bg-white">
      <Nav />
      <Hero />
      <Logos />
      <Features />
      <Audiences />
      <Proof />
      <CTA />
      <Footer />
    </div>
  );
}
