"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Wrench, Leaf, ShieldCheck, ArrowRight } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

// Array of reasons, with icons
const reasons = [
  {
    icon: <Award className="h-8 w-8 text-[#053149]" />,
    title: "Skilled Professionals",
    description: "Our team is highly trained and experienced in delivering exceptional cleaning results.",
  },
  {
    icon: <Wrench className="h-8 w-8 text-[#053149]" />,
    title: "Advanced Equipment",
    description: "We use state-of-the-art tools and technology for maximum efficiency and quality.",
  },
  {
    icon: <Leaf className="h-8 w-8 text-[#053149]" />,
    title: "Eco-Friendly Practices",
    description: "Our cleaning products are safe, non-toxic, and environmentally responsible.",
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-[#053149]" />,
    title: "Commitment to Safety & Quality",
    description: "We prioritise the well-being of our clients, their staff, and the environment in every service we provide.",
  },
];

const WhyChooseUsA = () => {
  return (
    <section className="relative overflow-hidden mb-8 sm:py-32 rounded-2xl max-w-[90%] mx-auto">
      {/* Background Image and Overlay */}
      <Image
        src="/vacume.jpg"
        alt="Professional cleaning background"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-white/45 "></div>

      {/* Content */}
      <div className="relative z-10 px-2 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-8xl">
          <div className="grid grid-cols-12 gap-12 items-center">
            
            {/* Left Section - Text Content */}
            <div className="col-span-12 lg:col-span-5 space-y-8">
              {/* Header */}
              
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#053149] rounded-full"></div>
              <span className="text-sm font-medium text-gray-700 uppercase tracking-wider">
                our specializations
              </span>
            </div>

              {/* Main Title */}
              <h2 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Why Choose Us Among The Others?
              </h2>

              {/* Description */}
              <p className="text-lg text-gray-700 leading-relaxed">
                Our trusted, highly trained team uses advanced, eco-friendly methods to deliver tailored, high-quality cleaning solutions that meet the highest safety standards.
              </p>

              {/* CTA Button */}
              <Button className="rounded-full px-8 py-6 text-lg bg-[#053149]/90 border border-white/50 hover:bg-[#053149]">
                Explore now
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>

            {/* Right Section - 2x2 Feature Cards */}
            <div className="col-span-12 lg:col-span-7 grid grid-cols-2 gap-6">
              {reasons.map((reason) => (
                <Card
                  key={reason.title}
                  className="bg-white shadow-lg rounded-xl border-none transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl"
                >
                  <CardHeader className="pb-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#053149]/10 mb-3">
                      {reason.icon}
                    </div>
                    <CardTitle className="text-2xl font-semibold text-gray-900">
                      {reason.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {reason.description}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsA;
