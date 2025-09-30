import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

const Hero = () => {
  return (
    <section className="relative w-full py-40 md:py-32 lg:py-60">
      <Image
        src="/woodfence.jpg"
        alt="Well-maintained garden background"
        fill
        priority
        className="object-cover"
      />

      {/* dark overlay */}
      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4 text-center">
          <div className="space-y-2">
            <h1 className="text-5xl font-semibold tracking-tighter text-white sm:text-5xl md:text-5xl lg:text-7xl/none">
              Contact Our Team for a Quote
            </h1>
            <p className="mx-auto max-w-[700px] text-gray-200 md:text-xl">
              We are ready to discuss your project needs. For your convenience, we can provide quotes based on photos you send us or through an in-person visit.
            </p>
          </div>
          <div className="mt-6">
            <Button asChild className="rounded-full px-8 py-6 text-lg bg-[#053149]/80">
              <Link href="/services">Submit an Inquiry</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

