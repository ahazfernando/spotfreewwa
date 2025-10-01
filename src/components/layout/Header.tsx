"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

// Navigation links for Critter Maintenance
const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Our Services" },
  { href: "/contact", label: "Contact Us" },
];

const Header: React.FC = () => {
  const [isSheetOpen, setIsSheetOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container relative mx-auto flex h-25 items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <div className="flex">
          <Link href="/" className="flex items-center">
            <img
              src="/spotfreelogotranparent(d1).png"
              alt="Critter Maintenance Logo"
              className="h-22 w-auto"
            />
          </Link>
        </div>

        {/* Desktop Navigation (Absolutely Centered) */}
        <nav className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="hidden items-center space-x-4 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-base font-medium text-[#053149]/70 transition-colors hover:text-[#053149]/80"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </nav>

        {/* CTA Button & Mobile Menu Trigger */}
        <div className="flex items-center">
          {/* Desktop CTA Button */}
          <div className="hidden md:block">
            <Button asChild className="rounded-full px-8 py-6 text-lg bg-[#053149]/90 border border-white/50 hover:bg-[#053149]">
              <Link href="/quote">Get a Quote</Link>
            </Button>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="md:hidden">
            <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
              <SheetTrigger asChild>
                <Button variant="outline" size="icon">
                  <Menu className="h-10 w-10" />
                  <span className="sr-only">Open menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-full max-w-sm">
                <VisuallyHidden>
                  <SheetTitle>Mobile Menu</SheetTitle>
                </VisuallyHidden>
                <div className="flex h-10 flex-col pt-10">
                  <div className="grid flex-1 gap-12 py-6">
                    {navLinks.map((link) => (
                      <Link
                        key={link.label}
                        href={link.href}
                        onClick={() => setIsSheetOpen(false)}
                        className="block rounded-md px-4 py-2 text-lg font-medium text-gray-700 hover:bg-gray-100"
                      >
                        {link.label}
                      </Link>
                    ))}
                  </div>
                  <div className="mt-auto p-4">
                    <Button
                      asChild
                      className="w-full rounded-md bg-[#053149]"
                    >
                      <Link
                        href="/quote"
                        onClick={() => setIsSheetOpen(false)}
                      >
                        Get a Quote
                      </Link>
                    </Button>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;

