import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";

const CTA = () => {
  return (
    <section className="bg-gradient-to-b from-blue-200/70 to-amber-600/20 py-10 sm:py-16">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-2xl shadow-lg">
          <Image
            src="/decksky.jpg"
            alt="Deck looking out onto a beautiful sky"
            fill
            className="object-cover object-bottom"
            sizes="(max-width: 1024px) 100vw, 1024px"
          />
          <div className="absolute inset-0 bg-black/70" />
          <div className="relative z-10 flex flex-col items-center justify-between gap-8 p-8 sm:flex-row sm:p-12">
            <div className="text-center sm:text-left">
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Ready to get started?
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
                <Link href="/quote">Get a Quote</Link>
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

