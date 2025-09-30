// src/components/HeroLayoutB.tsx

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";

const HeroLayoutB = () => {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center py-24">
      {/* Background Image */}
      <Image
        src="/flowers.jpg"
        alt="Well-maintained garden background"
        fill
        priority
        className="object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* Centered Glassmorphism Card */}
      <div className="relative z-10 container mx-auto px-4 md:px-6 flex justify-center">
        <Card className="w-full max-w-4xl bg-black/10 backdrop-blur-lg border-white/20 rounded-2xl shadow-xl">
          <CardContent className="p-8 md:p-12">
            <div className="flex flex-col items-center space-y-4 text-center">
              <div className="space-y-3">
                <h1 className="text-5xl font-semibold tracking-tighter text-white sm:text-6xl lg:text-7xl/none">
                  Our Professional Services
                </h1>
                <p className="mx-auto max-w-[700px] text-gray-200 md:text-xl">
                  Delivering reliable and high-quality results for every job.
                </p>
              </div>
              <div className="pt-4">
                <Button asChild className="rounded-full px-8 py-6 text-lg bg-[#053149]/90 border border-white/50 hover:bg-[#053149]">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default HeroLayoutB;