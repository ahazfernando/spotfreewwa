"use client";

import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";

// Define the structure for our services data
type Service = {
  id: string;
  title: string;
  description: string;
  services: string[]; // Changed from 'packages' to a list of services
};

// Store all new service data in a single object
const servicesData: Record<string, Service> = {
  "commercial-cleaning": {
    id: "commercial-cleaning",
    title: "Commercial Cleaning",
    description:
      "Tailored cleaning solutions for businesses to maintain a professional and hygienic environment.",
    services: [
      "Office cleaning",
      "Retail store cleaning",
      "Restaurant and café cleaning",
      "School and educational facility cleaning",
    ],
  },
  "industrial-cleaning": {
    id: "industrial-cleaning",
    title: "Industrial Cleaning",
    description:
      "Heavy-duty cleaning services for industrial facilities, ensuring safety and compliance.",
    services: [
      "Factory and warehouse cleaning",
      "Construction site cleaning",
      "High-pressure cleaning",
      "Floor stripping and waxing",
    ],
  },
  "specialized-cleaning": {
    id: "specialized-cleaning",
    title: "Specialized Cleaning",
    description:
      "Expert cleaning for unique environments and specific requirements.",
    services: [
      "Gym and fitness center cleaning",
      "Hotel and hospitality cleaning",
      "Event venue cleaning",
      "Carpet steam cleaning",
    ],
  },
  "residential-cleaning": {
    id: "residential-cleaning",
    title: "Residential Cleaning",
    description:
      "Keeping your home spotless with our reliable and thorough cleaning services.",
    services: [
      "Regular home cleaning",
      "End-of-lease cleaning",
      "Deep spring cleaning",
      "Upholstery and mattress cleaning",
    ],
  },
};

const ServicesMain = () => {
  // State to track the currently selected service ID, initialized to the first service
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    "commercial-cleaning"
  );

  const selectedService = servicesData[selectedServiceId];

  return (
    <section className="py-16 sm:py-24 bg-gradient-to-b from-orange-900/10 to-orange-50/90">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
            <h2 className="text-5xl font-bold tracking-tight text-gray-900 sm:text-6xl">Our Cleaning Services</h2>
            <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">Select a category to see how we can help you maintain a clean and safe environment.</p>
        </div>
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Column 1: Service Selection */}
          <Card className="col-span-1 rounded-2xl bg-[#053149]/95 p-8 text-white shadow-xl">
            <CardContent className="p-0">
              <ul className="space-y-4">
                {Object.values(servicesData).map((service) => (
                  <li
                    key={service.id}
                    onClick={() => setSelectedServiceId(service.id)}
                    className={`cursor-pointer text-4xl sm:text-5xl font-medium transition-all duration-300 ease-in-out p-2 rounded-lg ${
                      selectedServiceId === service.id
                        ? "text-white"
                        : "text-gray-400 hover:text-white hover:pl-4"
                    }`}
                  >
                    <div className="flex justify-between items-center">
                      <span>{service.title}</span>
                      {selectedServiceId === service.id && (
                        <motion.div layoutId="arrow">
                          <ArrowUpRight className="h-8 w-8" />
                        </motion.div>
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
              className="col-span-1 grid grid-cols-1 gap-8 lg:col-span-2"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
            >
              {/* Column 2: Description */}
              <Card className="rounded-2xl bg-white/50 p-4 shadow-lg">
                <Card className="flex h-full items-center justify-center rounded-xl bg-gray-800 p-8 text-white">
                  <CardContent className="p-0">
                    <p className="text-2xl md:text-4xl leading-relaxed">{selectedService.description}</p>
                  </CardContent>
                </Card>
              </Card>

              {/* Column 3: List of Services */}
              <Card className="rounded-2xl p-8 shadow-lg bg-white">
                 <h3 className="text-3xl font-bold text-gray-900 mb-2">Services Included:</h3>
                 <ul className="space-y-4">
                    {selectedService.services.map((item, index) => (
                        <motion.li 
                            key={index} 
                            className="flex items-center gap-4"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.3, delay: index * 0.1 }}
                        >
                            <Check className="w-6 h-6 text-blue-500 flex-shrink-0" />
                            <span className="text-lg text-gray-700">{item}</span>
                        </motion.li>
                    ))}
                 </ul>
              </Card>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

export default ServicesMain;
