// src/components/ServicesLayoutC.tsx
"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Paintbrush, Fence, Wrench, Sprout, ArrowRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const services = [
  {
    id: "garden-maintenance",
    title: "Garden Maintenance",
    description: "Comprehensive garden care to keep your outdoor space looking its best, from mowing and pruning to planting and upkeep. We ensure your garden thrives year-round.",
    icon: <Sprout className="h-5 w-5" />,
    imageUrl: "/gardening.jpg",
  },
  {
    id: "painting",
    title: "Painting",
    description: "Professional painting for fences, decking, and other surfaces, delivering a flawless finish that protects and enhances your property's curb appeal.",
    icon: <Paintbrush className="h-5 w-5" />,
    imageUrl: "/painting.jpg",
  },
  {
    id: "fence-repairs",
    title: "Fence & Post Repairs",
    description: "Expert repairs for damaged or unstable fence posts to ensure your boundary is secure, safe, and structurally sound against the elements.",
    icon: <Fence className="h-5 w-5" />,
    imageUrl: "/fence.jpg",
  },
  {
    id: "deck-work",
    title: "Deck Work",
    description: "From cleaning to staining and minor repairs, we provide the services needed to restore and maintain the life and beauty of your deck.",
    icon: <Wrench className="h-5 w-5" />,
    imageUrl: "/deck.jpg",
  },
];

const ServicesLayoutA = () => {
  return (
    <section className="w-full bg-gray-50 py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#053149] sm:text-5xl">
            Our Work & Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
            Click on a service to see how we can help keep your property in top condition.
          </p>
        </div>

        {/* Interactive Tabs */}
        <Tabs defaultValue={services[0].id} className="mt-12">
          {/* Tab Triggers */}
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 h-auto">
            {services.map((service) => (
              <TabsTrigger key={service.id} value={service.id} className="flex flex-col sm:flex-row gap-2 h-auto py-3">
                {service.icon}
                <span>{service.title}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Tab Content Panes */}
          {services.map((service) => (
            <TabsContent key={service.id} value={service.id} className="mt-8">
              <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-2 bg-white p-8 rounded-lg shadow-lg">
                {/* Text Content */}
                <div className="flex flex-col items-start">
                  <h3 className="text-3xl font-bold text-gray-900">{service.title}</h3>
                  <p className="mt-2 text-base leading-relaxed text-gray-600">{service.description}</p>
                  <Button asChild className="mt-6 rounded-full bg-[#053149] px-6 py-3 text-white hover:bg-[#053149]/90">
                    <Link href="/services">Learn More</Link>
                  </Button>
                </div>

                {/* Image */}
                <div className="relative h-80 w-full">
                  <Image
                    src={service.imageUrl}
                    alt={service.title}
                    fill
                    className="rounded-xl object-cover"
                  />
                </div>
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
};

export default ServicesLayoutA;