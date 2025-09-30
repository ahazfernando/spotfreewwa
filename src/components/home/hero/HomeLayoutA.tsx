// src/components/HeroLayoutA.tsx

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const HeroLayoutA = () => {
  return (
    <section className="w-full bg-[#042A3E] dark:bg-gray-950">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen py-24">
          
          {/* Text Content */}
          <div className="flex flex-col justify-center text-center lg:text-left space-y-6">
            <h1 className="text-5xl font-semibold tracking-tighter text-white sm:text-6xl md:text-7xl">
              Quality Maintenance For Your Home & Garden
            </h1>
            <p className="max-w-xl text-gray-300 md:text-xl">
              Reliable and quality work in Box Hill and surrounding areas. <br/>We make your dreams come true.
            </p>
            <div className="flex justify-center lg:justify-start">
              <Button asChild size="lg" className="rounded-full px-8 py-3 text-lg bg-[#053149] hover:bg-[#053149]/90 ring-2 ring-offset-2 ring-offset-[#042A3E] ring-white/50">
                <Link href="/services">
                  View Our Services
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Image Card */}
          <div className="flex items-center justify-center">
            <Card className="relative w-full max-w-4xl h-96 lg:h-[500px] overflow-hidden rounded-2xl shadow-2xl border-1 border-white/10">
              <Image
                src="/garden.jpg"
                alt="Well-maintained garden background"
                fill
                priority
                className="object-cover"
              />
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroLayoutA;