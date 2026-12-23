"use client";

import * as React from "react";

export type BrandList = {
  name: string;
};

export default function BrandSlider({ brandList }: { brandList: BrandList[] }) {
  const items = [...brandList, ...brandList];
  return (
    <div className="border-y border-border bg-secondary/60">
      <div className="mx-auto max-w-6xl px-5 py-6">
        <p className="mb-4 text-center text-xs font-bold uppercase tracking-[0.14em] text-muted-foreground">
          Keeping winter moving, coast to coast
        </p>
        <div className="group relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_12%,#000_88%,transparent)]">
          <div className="flex w-max animate-[marquee_24s_linear_infinite] items-center gap-12 group-hover:[animation-play-state:paused]">
            {items.map((b, i) => (
              <span
                key={i}
                className="font-display text-xl font-black uppercase tracking-tight text-muted-foreground/80"
              >
                {b.name}
              </span>
            ))}
          </div>
        </div>
      </div>
      <style>{`@keyframes marquee { to { transform: translateX(-50%); } }`}</style>
    </div>
  );
}
