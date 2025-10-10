"use client";

import { useState, useEffect } from "react";
import Image from "next/image";

const AboutStats = () => {
  const [counts, setCounts] = useState({
    years: 0,
    properties: 0,
    clients: 0,
    satisfaction: 0
  });

  const stats = [
    {
      value: counts.years,
      suffix: "+",
      label: "Years of Experience",
      description: "Proven track record in the industry"
    },
    {
      value: counts.properties,
      suffix: "+",
      label: "Properties Cleaned",
      description: "Monthly cleaning operations"
    },
    {
      value: counts.clients,
      suffix: "+",
      label: "Happy Clients",
      description: "Satisfied customers across Melbourne"
    },
    {
      value: counts.satisfaction,
      suffix: "%",
      label: "Client Satisfaction",
      description: "Consistent quality and service"
    }
  ];

  useEffect(() => {
    const animateCount = (target: number, setter: (value: number) => void, duration: number = 2000) => {
      let start = 0;
      const increment = target / (duration / 16);
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setter(target);
          clearInterval(timer);
        } else {
          setter(Math.floor(start));
        }
      }, 16);
    };

    // Animate each counter
    animateCount(8, (value) => setCounts(prev => ({ ...prev, years: value })));
    animateCount(500, (value) => setCounts(prev => ({ ...prev, properties: value })));
    animateCount(200, (value) => setCounts(prev => ({ ...prev, clients: value })));
    animateCount(100, (value) => setCounts(prev => ({ ...prev, satisfaction: value })));
  }, []);

  return (
    <section className="py-16 sm:py-24 relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/kitchenclean.png"
          alt="Clean kitchen background"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[#053149]/64"></div>
      </div>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-[#85d5de] text-sm font-medium uppercase tracking-wider">
            Our Impact
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
            Numbers That Matter
          </h2>
          <p className="text-lg text-gray-300 mt-6 max-w-3xl mx-auto">
            Our success is measured not just in numbers, but in the trust and satisfaction of our clients.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center">
              <div className="mb-4">
                <span className="text-5xl md:text-6xl font-bold text-white">
                  {stat.value}
                </span>
                <span className="text-5xl md:text-6xl font-bold text-[#85d5de]">
                  {stat.suffix}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {stat.label}
              </h3>
              <p className="text-gray-300 text-sm">
                {stat.description}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AboutStats;
