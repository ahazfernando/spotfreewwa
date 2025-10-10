"use client";

import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

const scrollToServices = () => {
  const servicesSection = document.getElementById('services-main');
  if (servicesSection) {
    servicesSection.scrollIntoView({ 
      behavior: 'smooth',
      block: 'start'
    });
  }
};

const HeroLayoutC = () => {
  const metrics = [
    {
      value: "100%",
      description: "Client satisfaction rate"
    },
    {
      value: "8+",
      description: "Years of proven experience"
    },
    {
      value: "500+",
      description: "Properties cleaned monthly"
    }
  ];

  return (
    <section className="w-full bg-gradient-to-b to-orange-900/10 from-white text-gray-800 pt-8 md:py-24 lg:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* --- Left Column: Content and Metrics --- */}
          <div className="space-y-8">
            {/* About Us Tag */}
            <div className="inline-flex items-center justify-center px-4 py-2 bg-white border border-gray-200 rounded-full">
              <span className="text-sm font-medium text-gray-600 uppercase tracking-wider">
                About Us
              </span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-gray-900">
              About our firm
            </h1>

            {/* Description */}
            <p className="text-lg text-gray-600 leading-relaxed">
              At Spotfree Property Services, we pride ourselves on delivering tailored cleaning solutions that empower businesses to thrive. With over 8 years of experience across various industries, our dedicated team is committed to driving excellence and maintaining pristine environments.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={scrollToServices}
                className="bg-[#053149] hover:bg-[#053149]/90 text-white px-6 py-5 rounded-full flex items-center gap-2"
              >
                View our Services
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button asChild variant="outline" className="border-[#053149] text-[#053149] hover:bg-[#053149]/10 px-6 py-5 rounded-full">
                <Link href="/contact">Call us</Link>
              </Button>
            </div>
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-100">
              {metrics.map((metric, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                    {metric.value}
                  </div>
                  <div className="text-sm text-gray-600">
                    {metric.description}
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative w-full h-[500px] md:h-[600px]">
            <div className="w-full h-full overflow-hidden rounded-2xl shadow-2xl">
              <Image
                src="/power.jpg" 
                alt="A spotless modern office space cleaned by Spotfree Property Management"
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

export default HeroLayoutC;