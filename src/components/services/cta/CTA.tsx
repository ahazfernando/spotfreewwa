import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

const CTA = () => {
  return (
    <section className="bg-gradient-to-b to-white from-orange-50/90 py-10 sm:py-16">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl shadow-lg">
          <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              >
                <source src="/van.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
          <div className="absolute inset-0 bg-black/50" />
          <div className="relative z-10 flex flex-col items-center justify-between gap-8 p-8 sm:flex-row sm:p-12">
            <div className="text-center sm:text-left">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Have a Job for Us?
              </h2>
              <p className="mt-2 text-lg text-gray-200">
                Call us or send an inquiry
              </p>
            </div>
            <div className="flex flex-shrink-0 gap-4">
              <Button
                asChild
                className="rounded-full bg-white px-6 py-5 text-base text-black hover:bg-gray-200"
              >
                <Link href="/contact">Get a Quote</Link>
              </Button>
              <Button
                asChild
                variant="outline"
                className="rounded-full border-white px-6 py-5 text-base text-black hover:text-grey-500"
              >
                <a href="tel:0400951238">Call Us</a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;

