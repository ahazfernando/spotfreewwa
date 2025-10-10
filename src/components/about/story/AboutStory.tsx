"use client";

import Image from "next/image";
import { Check } from "lucide-react";

const AboutStory = () => {
  const milestones = [
    "Founded in Melbourne with a vision for excellence",
    "Built reputation through referrals and client trust",
    "Expanded services across commercial and residential sectors",
    "Maintained 100% client satisfaction rate",
    "Continued growth through quality and reliability"
  ];

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <span className="text-[#85d5de] text-sm font-medium uppercase tracking-wider">
                Our Story
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
                Built on Trust, Driven by Excellence
              </h2>
            </div>

            <div className="space-y-6">
              <p className="text-lg text-gray-600 leading-relaxed">
                Spotfree Property Services was founded with a simple yet powerful mission: to provide exceptional cleaning services that exceed expectations. What started as a small local business has grown into Melbourne's trusted cleaning partner.
              </p>
              
              <p className="text-lg text-gray-600 leading-relaxed">
                Our journey has been built on referrals and long-term client relationships. We believe that quality speaks for itself, and our commitment to excellence has earned us the trust of businesses and homeowners across Victoria.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="text-xl font-semibold text-gray-900">Our Journey</h3>
              <div className="space-y-3">
                {milestones.map((milestone, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-[#053149] flex-shrink-0 mt-0.5" />
                    <span className="text-gray-600">{milestone}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="relative h-96 lg:h-[500px] rounded-2xl overflow-hidden">
            <Image
              src="/power.jpg"
              alt="Spotfree cleaning team in action"
              fill
              className="object-cover"
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutStory;
