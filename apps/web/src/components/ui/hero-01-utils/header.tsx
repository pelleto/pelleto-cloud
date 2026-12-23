"use client";

import * as React from "react";
import { Menu } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
  SheetClose,
} from "@/components/ui/sheet";

export type NavigationSection = {
  title: string;
  href: string;
  isActive?: boolean;
};

function Wordmark() {
  return (
    <a href="#" className="flex items-end leading-none">
      <span className="font-display text-2xl font-black uppercase tracking-tight text-primary">
        Pelleto
      </span>
      <span className="mb-[3px] ml-0.5 inline-block h-2 w-2 rounded-full bg-accent" />
    </a>
  );
}

export default function Header({
  navigationData,
}: {
  navigationData: NavigationSection[];
}) {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/70 bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <Wordmark />

        <nav className="hidden items-center gap-7 md:flex">
          {navigationData.map((item) => (
            <a
              key={item.title}
              href={item.href}
              className={cn(
                "text-sm font-semibold text-muted-foreground transition-colors hover:text-primary",
                item.isActive && "text-foreground",
              )}
            >
              {item.title}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <Button size="sm">Get started</Button>
        </div>

        {/* Mobile */}
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-72">
            <SheetTitle className="font-display text-xl uppercase text-primary">
              Pelleto
            </SheetTitle>
            <nav className="mt-6 flex flex-col gap-1">
              {navigationData.map((item) => (
                <SheetClose asChild key={item.title}>
                  <a
                    href={item.href}
                    className="rounded-md px-3 py-2 text-base font-semibold text-foreground hover:bg-secondary"
                  >
                    {item.title}
                  </a>
                </SheetClose>
              ))}
            </nav>
            <Button className="mt-6 w-full">Get started</Button>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
