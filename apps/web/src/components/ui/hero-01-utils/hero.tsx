"use client";

import * as React from "react";
import { Star } from "lucide-react";

import { Button } from "@/components/ui/button";

export type AvatarList = {
  /** Tailwind gradient classes for the avatar chip. */
  tint: string;
};

export default function HeroSection({
  avatarList,
}: {
  avatarList: AvatarList[];
}) {
  return (
    <section className="relative overflow-hidden bg-primary text-primary-foreground">
      {/* falling-snow texture */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(255,255,255,.8) 1.2px, transparent 1.6px)",
          backgroundSize: "54px 54px",
          maskImage: "linear-gradient(to bottom, #000, transparent 78%)",
          WebkitMaskImage: "linear-gradient(to bottom, #000, transparent 78%)",
        }}
      />
      <div className="relative mx-auto max-w-6xl px-5 py-24 md:py-32">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-highlight">
          <span className="h-1.5 w-1.5 rounded-full bg-accent" />
          The winter platform of Canada
        </span>

        <h1 className="mt-6 max-w-[14ch] font-display text-[clamp(3rem,8vw,6.5rem)] font-black uppercase leading-[0.9] tracking-tight">
          Built for the
          <br />
          <span className="text-highlight">Canadian winter.</span>
        </h1>

        <p className="mt-6 max-w-xl text-lg text-[color:#DDE6FF]">
          Pelleto runs the gear, the jobs and the crews behind Canadian snow
          businesses — orders, routes, payments and your fleet, in one place.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-4">
          <Button variant="accent" size="lg">
            Get started
          </Button>
          <Button
            size="lg"
            className="border-2 border-white/40 bg-transparent text-primary-foreground hover:bg-white/10"
          >
            Book a demo
          </Button>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <div className="flex -space-x-3">
            {avatarList.map((a, i) => (
              <span
                key={i}
                className={`h-10 w-10 rounded-full border-2 border-primary bg-gradient-to-br ${a.tint}`}
              />
            ))}
          </div>
          <div>
            <div className="flex gap-0.5 text-highlight">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-current" />
              ))}
            </div>
            <p className="text-sm font-medium text-[color:#C7D2FF]">
              Trusted by crews across Canada
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
