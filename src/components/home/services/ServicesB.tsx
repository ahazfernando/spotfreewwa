// src/components/ServicesLayoutB.tsx
"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Building2, Factory, Sparkles, Home, ArrowRight } from "lucide-react";

const services = [
  {
    title: "Commercial Cleaning",
    description: "Professional cleaning for offices, retail stores, restaurants, and schools.",
    icon: <Building2 className="h-8 w-8 text-gray-500 transition-colors group-hover:text-[#053149]" />,
    imageUrl: "/elevatorcleaning.jpg",
    images: ["/elevatorcleaning.jpg", "/commercial.jpg"],
  },
  {
    title: "Industrial Cleaning",
    description: "Specialized services for factories, warehouses, construction sites, and high-pressure cleaning needs.",
    icon: <Factory className="h-8 w-8 text-gray-500 transition-colors group-hover:text-[#053149]" />,
    imageUrl: "/cleanfactory.jpg",
    images: ["/cleanfactory.jpg", "/power.jpg"],
  },
  {
    title: "Specialized Cleaning",
    description: "Expert cleaning services for gyms, hotels, event venues, and carpet steam cleaning.",
    icon: <Sparkles className="h-8 w-8 text-gray-500 transition-colors group-hover:text-[#053149]" />,
    imageUrl: "/gymcleaning.jpg",
    images: ["/gymcleaning.jpg", "/supplies.jpg"],
  },
  {
    title: "Residential Cleaning",
    description: "We handle regular home cleaning, end-of-lease, and deep spring cleaning.",
    icon: <Home className="h-8 w-8 text-gray-500 transition-colors group-hover:text-[#053149]" />,
    imageUrl: "/homecleaning.jpg",
    images: ["/homecleaning.jpg", "/hero.jpg"],
  },
];

const ServicesLayoutB = () => {
  const [activeService, setActiveService] = useState(services[0]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prevIndex) => (prevIndex + 1) % activeService.images.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [activeService]);

  return (
    <section className="w-full bg-gradient-to-b to-blue-50/90 from-white py-8 sm:py-32">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          {/* Left side: heading + paragraph */}
          <div className="max-w-2xl">
            <h2 className="text-4xl font-bold tracking-tight text-[#053149] sm:text-5xl">
              Our Work & Services
            </h2>
            <p className="mt-4 text-lg text-gray-500">
              We offer a comprehensive range of professional cleaning services designed to meet the unique needs of our clients across various industries.
            </p>
          </div>

          {/* Right side: button */}
          <div className="flex-shrink-0">
            <Link href="/services">
              <Button
                size="lg"
                className="rounded-full px-8 py-6 text-lg bg-[#053149]/90 border border-white/50 hover:bg-[#053149]"
              >
                View All Services
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Interactive Grid */}
        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2">
          {/* List of Services */}
          <div className="flex flex-col gap-4">
            {services.map((service) => (
              <div
                key={service.title}
                className="group flex cursor-pointer items-start gap-6 rounded-lg border bg-slate-100 border-gray-200 p-6 transition-colors hover:bg-white"
                onMouseEnter={() => setActiveService(service)}
              >
                {service.icon}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900">{service.title}</h3>
                  <p className="mt-1 text-gray-600">{service.description}</p>
                </div>
                <ArrowRight className="h-6 w-6 text-gray-400 opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
            ))}
          </div>

           {/* Image Preview Pane */}
           <div className="relative h-80 w-full lg:h-[550px]">
             {activeService.images.map((image, index) => (
               <Image
                 key={`${activeService.title}-${image}`}
                 src={image}
                 alt={activeService.title}
                 fill
                 className={`object-cover rounded-[24px] transition-opacity duration-1000 ${
                   index === currentImageIndex ? 'opacity-100' : 'opacity-0'
                 }`}
               />
             ))}
           </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesLayoutB;
