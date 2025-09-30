// src/components/CTALayoutA.tsx

import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

const CTALayoutA = () => {
  return (
    <section className="bg-white">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left">
            <h2 className="text-3xl font-bold tracking-tight text-[#053149] sm:text-5xl">
              Ready to transform your property?
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              Let's discuss your project. Contact us today for a no-obligation quote and see how we can bring your vision to life.
            </p>
            <div className="mt-8 flex justify-center lg:justify-start gap-4">
              <Button asChild size="lg" className="rounded-full bg-[#053149] px-8 py-6 text-lg text-white hover:bg-[#053149]/90">
                <Link href="/quote">
                  Get a Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full px-8 py-6 text-lg">
                <a href="tel:0400951238">Call Us</a>
              </Button>
            </div>
          </div>

          {/* Image Content */}
          <div className="relative h-96 w-full lg:h-[450px]">
            <Image
              src="/decksky.jpg"
              alt="Deck looking out onto a beautiful sky"
              fill
              className="rounded-2xl object-cover shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTALayoutA;