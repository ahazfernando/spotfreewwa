"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Wrench, Leaf, ShieldCheck, ArrowRight } from "lucide-react";
import Image from "next/image";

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
    <section className="relative overflow-hidden py-16 sm:py-32">
      {/* Background Image and Overlay */}
      <Image
        src="/vacume.jpg"
        alt="Professional cleaning background"
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-white/95"></div>

      {/* Content */}
      <div className="relative z-10 px-2 sm:px-6 lg:px-8">
        <div className="container mx-auto max-w-8xl">
          <div className="grid grid-cols-12 gap-12 items-center">
            
            {/* Left Section - Text Content */}
            <div className="col-span-12 lg:col-span-5 space-y-8">
              {/* Header */}
              <div className="flex items-center gap-2">
                <span className="text-sm font-medium text-gray-600 uppercase tracking-wider">
                  Our Specialization
                </span>
              </div>

              {/* Main Title */}
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                Why Choose us among the others?
              </h2>

              {/* Description */}
              <p className="text-lg text-gray-600 leading-relaxed">
                Our controller is just as good for modern gaming in front of a TV screen as it is for exploring open worlds in VR.
              </p>

              {/* CTA Button */}
              <button className="bg-[#053149] hover:[#053149] text-white px-8 py-3 rounded-lg font-medium transition-colors flex items-center gap-2">
                Explore now
                <ArrowRight className="h-4 w-4" />
              </button>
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
                    <CardTitle className="text-lg font-semibold text-gray-900">
                      {reason.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <p className="text-gray-600 text-sm leading-relaxed">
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
