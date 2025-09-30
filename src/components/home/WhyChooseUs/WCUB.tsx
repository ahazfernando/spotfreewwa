// src/components/WhyChooseUsLayoutC.tsx
"use client";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Settings, Award, Wrench, Leaf, ShieldCheck } from "lucide-react";
import Image from "next/image";

// Array of reasons, adding position classes for each hotspot
const reasons = [
  {
    icon: <Settings className="h-6 w-6 text-[#053149]" />,
    title: "Tailored Solutions",
    description: "We customise every cleaning project to meet each client's unique requirements.",
    position: "top-1/4 left-1/4",
  },
  {
    icon: <Award className="h-6 w-6 text-[#053149]" />,
    title: "Skilled Professionals",
    description: "Our team is highly trained and experienced in delivering exceptional cleaning results.",
    position: "top-1/3 right-1/4",
  },
  {
    icon: <Wrench className="h-6 w-6 text-[#053149]" />,
    title: "Advanced Equipment",
    description: "We use state-of-the-art tools and technology for maximum efficiency and quality.",
    position: "bottom-1/3 left-1/3",
  },
  {
    icon: <Leaf className="h-6 w-6 text-[#053149]" />,
    title: "Eco-Friendly Practices",
    description: "Our cleaning products are safe, non-toxic, and environmentally responsible.",
    position: "bottom-1/4 right-1/3",
  },
  {
    icon: <ShieldCheck className="h-6 w-6 text-[#053149]" />,
    title: "Commitment to Safety & Quality",
    description: "We prioritise the well-being of our clients, their staff, and the environment in every service we provide.",
    position: "top-1/2 left-1/2",
  },
];

const WhyChooseUsLayoutB = () => {
  return (
    <section className="w-full py-24 sm:py-32">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#053149] sm:text-5xl">
            Why Choose SpotFree Property Management?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
            Explore our core values. Click the markers on the image to learn more.
          </p>
        </div>

        {/* Interactive Image Container */}
        <div className="relative mt-16 w-full h-[600px] rounded-2xl shadow-2xl overflow-hidden">
          <Image
            src="/garden3.jpg"
            alt="Beautiful garden background to explore"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-black/30"></div>

          {/* Hotspots */}
          {reasons.map((reason) => (
            <Popover key={reason.title}>
              <PopoverTrigger asChild>
                <button
                  className={`absolute ${reason.position} transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white/80 backdrop-blur-sm shadow-lg flex items-center justify-center transition-transform hover:scale-110`}
                >
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                  <span className="relative">{reason.icon}</span>
                </button>
              </PopoverTrigger>
              <PopoverContent className="w-64">
                <div className="space-y-2">
                  <h3 className="font-semibold leading-none">{reason.title}</h3>
                  <p className="text-sm text-muted-foreground">
                    {reason.description}
                  </p>
                </div>
              </PopoverContent>
            </Popover>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsLayoutB;