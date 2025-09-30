// src/components/ServicesMainLayoutA.tsx
"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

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

const pageVariants = {
  hidden: { opacity: 0, x: "100%" },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, ease: "easeInOut" } },
  exit: { opacity: 0, x: "-100%", transition: { duration: 0.4, ease: "easeInOut" } },
};

const ServicesMainLayoutA = () => {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <section className="relative min-h-0.25 bg-gray-100 py-16 sm:py-24 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatePresence mode="wait">
          {!selectedService ? (
            <motion.div
              key="menu"
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <div className="text-center">
                <h1 className="text-4xl font-bold tracking-tight text-[#053149] sm:text-6xl">Our Services</h1>
                <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">Select a service to learn more about what we offer.</p>
              </div>
              <div className="mt-16 grid grid-cols-1 gap-8 md:grid-cols-2">
                {Object.values(servicesData).map((service) => (
                  <Card 
                    key={service.id} 
                    onClick={() => setSelectedService(service)}
                    className="group relative cursor-pointer p-8 rounded-2xl transition-all duration-300 hover:bg-[#053149] hover:shadow-2xl hover:-translate-y-2"
                  >
                    <h2 className="text-3xl font-bold text-gray-800 group-hover:text-white">{service.title}</h2>
                    <ArrowRight className="absolute top-8 right-8 h-8 w-8 text-gray-400 transition-transform duration-300 group-hover:text-white group-hover:translate-x-1" />
                  </Card>
                ))}
              </div>
            </motion.div>
          ) : (
            // --- Service Detail View ---
            <motion.div
              key={selectedService.id}
              initial="hidden"
              animate="visible"
              exit="exit"
            >
              <Button variant="ghost" onClick={() => setSelectedService(null)} className="mb-8">
                <ArrowLeft className="mr-2 h-5 w-5" />
                Back to all services
              </Button>
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                <div>
                  <h1 className="text-5xl font-bold text-[#053149]">{selectedService.title}</h1>
                  <p className="mt-4 text-xl text-gray-600 leading-relaxed">{selectedService.description}</p>
                </div>
                <div className="flex flex-col gap-8">
                  {selectedService.packages.map((pkg, index) => (
                    <Card key={index} className="flex-1 rounded-2xl p-6 bg-white shadow-lg">
                      <p className="font-medium text-gray-500">{pkg.title}</p>
                      <h3 className="mt-2 text-2xl font-bold text-black">{pkg.name}</h3>
                      <p className="mt-1 text-4xl font-bold text-black">{pkg.price}</p>
                    </Card>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default ServicesMainLayoutA;