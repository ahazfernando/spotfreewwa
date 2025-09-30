// src/components/ServicesMainLayoutB.tsx
"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

// Data remains the same
type Service = {
  id: string;
  title: string;
  description: string;
  packages: { title: string; name: string; price: string; }[];
};
const servicesData: Record<string, Service> = {
  "garden-maintenance": { id: "garden-maintenance", title: "Garden Maintenance", description: "Our team offers complete garden maintenance services to ensure your outdoor areas remain healthy and attractive. From one-off clean-ups to ongoing care, we handle it all.", packages: [{ title: "Package 1", name: "Single Session", price: "$150" }, { title: "Package 2", name: "Daily Rate", price: "$200" }] },
  painting: { id: "painting", title: "Painting", description: "We provide expert painting services for exterior surfaces like fences and decking. Our team uses quality techniques to deliver a durable and aesthetically pleasing finish.", packages: [{ title: "Package 1", name: "Daily Rate", price: "$200" }] },
  "fence-repair": { id: "fence-repair", title: "Fence & Post Repairs", description: "A damaged fence can compromise your property's security and appearance. Our skilled team specializes in fence post repair, restoring the strength and integrity of your fencing.", packages: [{ title: "Package 1", name: "Per Repair", price: "$150" }] },
  "deck-work": { id: "deck-work", title: "Deck Work", description: "From cleaning to staining and minor repairs, we provide the services needed to restore and maintain the life of your deck.", packages: [{ title: "Package 1", name: "Daily Rate", price: "$200" }] },
};

const ServicesMainLayoutB = () => {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold tracking-tight text-[#053149] sm:text-6xl">
            Our Service Offerings
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
            Find the right solution for your property. Expand a category below to view details and pricing.
          </p>
        </div>

        <Accordion type="single" collapsible defaultValue="garden-maintenance" className="w-full mt-16">
          {Object.values(servicesData).map((service) => (
            <AccordionItem key={service.id} value={service.id}>
              <AccordionTrigger className="text-2xl font-semibold hover:no-underline text-left">
                {service.title}
              </AccordionTrigger>
              <AccordionContent className="pt-6">
                <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
                  <p className="text-lg text-gray-600 leading-relaxed">{service.description}</p>
                  <div className="flex flex-col gap-4">
                    {service.packages.map((pkg, index) => (
                      <Card key={index} className="rounded-xl p-4 bg-gray-100 border-none">
                        <p className="font-medium text-gray-500">{pkg.title}</p>
                        <h3 className="text-xl font-bold text-black">{pkg.name}</h3>
                        <p className="text-2xl font-bold text-black">{pkg.price}</p>
                      </Card>
                    ))}
                  </div>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
};

export default ServicesMainLayoutB;