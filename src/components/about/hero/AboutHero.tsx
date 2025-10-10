"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const AboutHero = () => {
  return (
    <section className="w-full bg-gradient-to-b to-orange-900/10 from-white text-gray-800 pt-8 md:py-24 lg:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">

          <div className="space-y-8">
            <div className="inline-flex items-center justify-center px-4 py-2 bg-white border border-gray-200 rounded-full">
              <span className="text-sm font-medium text-gray-600 uppercase tracking-wider">
                About Us
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900">
              About Spotfree Property Services
            </h1>
            <p className="text-lg text-gray-600 leading-relaxed">
              With over 8 years of proven experience, Spotfree Property Services has been Melbourne's trusted partner in commercial cleaning. Built on referrals and long-term client trust, we're dedicated to delivering spotless results every time.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild className="bg-[#053149] hover:bg-[#053149]/90 text-white px-6 py-5 rounded-full flex items-center gap-2">
                <Link href="/services">
                  Our Services
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="border-[#053149] text-[#053149] hover:bg-[#053149]/10 px-6 py-5 rounded-full">
                <Link href="/contact">Get in Touch</Link>
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-100">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  8+
                </div>
                <div className="text-sm text-gray-600">
                  Years of Experience
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  500+
                </div>
                <div className="text-sm text-gray-600">
                  Properties Cleaned
                </div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                  100%
                </div>
                <div className="text-sm text-gray-600">
                  Client Satisfaction
                </div>
              </div>
            </div>
          </div>
          <div className="relative w-full h-[500px] md:h-[600px]">
            <div className="w-full h-full overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/Eco-Friendly.png" 
                alt="Eco-friendly cleaning practices by Spotfree Property Services"
                fill
                className="object-cover rounded-2xl"
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutHero;
