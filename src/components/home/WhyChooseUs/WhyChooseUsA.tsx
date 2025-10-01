"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Award, Wrench, Leaf, ShieldCheck } from "lucide-react";
import Image from "next/image";

const reasons = [
  {
    icon: <Award className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-[#053149]" />,
    title: "Skilled Professionals",
    description: "Our team is highly trained and experienced in delivering exceptional cleaning results.",
  },
  {
    icon: <Wrench className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-[#053149]" />,
    title: "Advanced Equipment",
    description: "We use state-of-the-art tools and technology for maximum efficiency and quality.",
  },
  {
    icon: <Leaf className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-[#053149]" />,
    title: "Eco-Friendly Practices",
    description: "Our cleaning products are safe, non-toxic, and environmentally responsible.",
  },
  {
    icon: <ShieldCheck className="h-6 w-6 sm:h-7 sm:w-7 md:h-8 md:w-8 text-[#053149]" />,
    title: "Commitment to Safety & Quality",
    description: "We prioritise the well-being of our clients, their staff, and the environment in every service we provide.",
  },
];

const WhyChooseUsA = () => {
  return (
    <section className="relative w-full">
      <div className="w-full max-w-[1920px] mx-auto px-4 sm:px-6 lg:px-8 xl:px-12">
        <div className="relative overflow-hidden rounded-xl sm:rounded-2xl lg:rounded-3xl">
          <div className="absolute inset-0">
            <Image
              src="/vacume.jpg"
              alt="Professional cleaning background"
              fill
              sizes="100vw"
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-white/45 backdrop-blur-[1px]"></div>
          </div>

          <div className="relative z-10 py-12 sm:py-16 md:py-20 lg:py-24 xl:py-32 px-6 sm:px-8 md:px-12 lg:px-16">
            <div className="container mx-auto max-w-7xl">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 lg:gap-12 xl:gap-16 items-center">
                
                {/* Left Section - Text Content */}
                <div className="lg:col-span-5 space-y-4 sm:space-y-6 md:space-y-8">
                  {/* Header */}
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-[#053149] rounded-full"></div>
                    <span className="text-xs sm:text-sm font-medium text-gray-700 uppercase tracking-wider">
                      our specializations
                    </span>
                  </div>

                  {/* Main Title - Responsive sizing */}
                  <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-6xl font-bold text-[#053149]">
                    Why Choose Us Among The Others?
                  </h2>

                  {/* Description - Responsive text size */}
                  <p className="text-sm sm:text-base md:text-lg text-gray-700 leading-relaxed max-w-prose">
                    Our trusted, highly trained team uses advanced, eco-friendly methods to deliver tailored, high-quality cleaning solutions that meet the highest safety standards.
                  </p>
                </div>

                {/* Right Section */}
                <div className="lg:col-span-7">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5 md:gap-6">
                    {reasons.map((reason, index) => (
                      <Card
                        key={reason.title}
                        className="bg-white/95 backdrop-blur-sm shadow-lg rounded-lg sm:rounded-xl border-none transition-all duration-300 hover:-translate-y-1 sm:hover:-translate-y-2 hover:shadow-xl"
                      >
                        <CardHeader className="p-4 sm:p-5 md:p-6 pb-3 sm:pb-4">
                          <div className="flex h-10 w-10 sm:h-11 sm:w-11 md:h-12 md:w-12 items-center justify-center rounded-lg bg-[#053149]/10 mb-2 sm:mb-3">
                            {reason.icon}
                          </div>
                          <CardTitle className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-900">
                            {reason.title}
                          </CardTitle>
                        </CardHeader>
                        <CardContent className="px-4 sm:px-5 md:px-6 pb-4 sm:pb-5 md:pb-6 pt-0">
                          <p className="text-sm sm:text-base md:text-lg text-gray-600 leading-relaxed">
                            {reason.description}
                          </p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>

              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsA;