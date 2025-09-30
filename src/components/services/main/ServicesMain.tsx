"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// Define the structure for our services data
type Service = {
  id: string;
  title: string;
  description: string;
  packages: {
    title: string;
    name: string;
    price: string;
  }[];
};

// Store all service data in a single object for easy access
const servicesData: Record<string, Service> = {
  "garden-maintenance": {
    id: "garden-maintenance",
    title: "Garden Maintenance",
    description:
      "Our team offers complete garden maintenance services to ensure your outdoor areas remain healthy and attractive. From one-off clean-ups to ongoing care, we handle it all.",
    packages: [
      { title: "Package 1", name: "Single Session", price: "$150" },
      { title: "Package 2", name: "Daily Rate", price: "$200" },
    ],
  },
  painting: {
    id: "painting",
    title: "Painting",
    description:
      "We provide expert painting services for exterior surfaces like fences and decking. Our team uses quality techniques to deliver a durable and aesthetically pleasing finish.",
    packages: [{ title: "Package 1", name: "Daily Rate", price: "$200" }],
  },
  "fence-repair": {
    id: "fence-repair",
    title: "Fence & Post Repairs",
    description:
      "A damaged fence can compromise your property's security and appearance. Our skilled team specializes in fence post repair, restoring the strength and integrity of your fencing.",
    packages: [{ title: "Package 1", name: "Per Repair", price: "$150" }],
  },
  "deck-work": {
    id: "deck-work",
    title: "Deck Work",
    description:
      "From cleaning to staining and minor repairs, we provide the services needed to restore and maintain the life of your deck, protecting your investment and enhancing your outdoor living space.",
    packages: [{ title: "Package 1", name: "Daily Rate", price: "$200" }],
  },
};

// Animation variants for the dynamic content
const contentVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const ServicesMain = () => {
  // State to track the currently selected service ID
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    "garden-maintenance"
  );

  const selectedService = servicesData[selectedServiceId];

  return (
    <section className="py-8 sm:pt-24 bg-gradient-to-b to-blue-200/70 from-grey-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 sm:h-150">
          {/* Column 1: Service Selection */}
          <Card className="col-span-1 rounded-2xl bg-[#053149]/95 p-8 text-white">
            <CardContent className="p-0">
              <ul className="space-y-6">
                {Object.values(servicesData).map((service) => (
                  <li
                    key={service.id}
                    onClick={() => setSelectedServiceId(service.id)}
                    className={`cursor-pointer sm:text-5xl text-5xl font-medium transition-colors pl-1 ${
                      selectedServiceId === service.id
                        ? "text-white"
                        : "text-gray-500 hover:text-white"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{service.title}</span>
                      {selectedServiceId === service.id && (
                        <ArrowUpRight className="h-8 w-8" />
                      )}
                    </div>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>

          {/* Column 2 & 3: Dynamic Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedServiceId}
              className="col-span-1 grid grid-cols-1 gap-8 lg:col-span-2 lg:grid-cols-2"
              initial="hidden"
              animate="visible"
            //   variants={contentVariants}
            >
              {/* Column 2: Description */}
              <Card className="rounded-2xl bg-gray-300/50 p-4">
                <Card className="flex h-full items-center justify-center rounded-2xl bg-black/90 p-8 align-center text-white">
                  <CardContent className="p-0">
                    <p className="text-2xl">{selectedService.description}</p>
                  </CardContent>
                </Card>
              </Card>

              {/* Column 3: Packages */}
              <div className="flex flex-col gap-8">
                {selectedService.packages.map((pkg, index) => (
                  <Card key={index} className="flex-1 rounded-2xl p-6 max-h-50 sm:bg-gradient-to-br to-slate-300/70 from-grey-50">
                    <CardContent className="p-0">
                      <p className="font-medium text-gray-500">{pkg.title}</p>
                      <h3 className="mt-2 text-2xl font-bold text-black">
                        {pkg.name}:
                      </h3>
                      <p className="mt-1 text-4xl font-bold text-black">
                        {pkg.price}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ServicesMain;
