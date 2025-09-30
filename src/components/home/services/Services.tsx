"use client";

import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { Paintbrush, Fence, Wrench, Sprout } from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    title: "Garden Maintenance",
    description:
      "Comprehensive garden care to keep your outdoor space looking its best, from mowing and pruning to planting and upkeep.",
    icon: <Sprout className="h-8 w-8 text-white" />,
    imageUrl: "/gardening.jpg",
  },
  {
    title: "Painting",
    description:
      "Professional painting for fences, decking, and other surfaces, delivering a flawless finish that protects and enhances your property.",
    icon: <Paintbrush className="h-8 w-8 text-white" />,
    imageUrl: "/painting.jpg",
  },
  {
    title: "Fence & Post Repairs",
    description:
      "Expert repairs for damaged or unstable fence posts to ensure your boundary is secure, safe, and structurally sound.",
    icon: <Fence className="h-8 w-8 text-white" />,
    imageUrl: "/fence.jpg",
  },
  {
    title: "Deck Work",
    description:
      "From cleaning to staining and minor repairs, we provide the services needed to restore and maintain the life of your deck.",
    icon: <Wrench className="h-8 w-8 text-white" />,
    imageUrl: "/deck.jpg",
  },
];

// Animation variants for Framer Motion
const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const Services = () => {
  return (
    <section className="bg-gradient-to-b from-blue-200/70 to-green-700/20">
      <motion.div
        className="container mx-auto px-4 sm:px-6 lg:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={sectionVariants}
      >
        {/* Section Header */}
        <motion.div
          className="text-center"
          variants={{
            hidden: { opacity: 0, y: -30 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
          }}
        >
          <h2 className="text-3xl font-bold tracking-tight text-[#053149] sm:text-5xl">
            Our Work & Services
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
            At Critter Maintenance, we offer a range of professional services
            to keep your property in top condition.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <motion.div key={service.title} variants={cardVariants}>
              <Card
                className="relative flex min-h-[400px] flex-col justify-between overflow-hidden rounded-lg text-white shadow-lg transition-transform duration-300 hover:scale-105 hover:shadow-2xl"
              >
                <Image
                  src={service.imageUrl}
                  alt={`${service.title} background`}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />

                {/* Black overlay */}
                <div className="absolute inset-0 bg-black/60"></div>

                {/* Content container */}
                <div className="relative z-10 flex h-full flex-col justify-between p-6">
                  <div>
                    <CardHeader className="p-0">
                      {service.icon}
                      <CardTitle className="mt-4 text-xl">{service.title}</CardTitle>
                    </CardHeader>
                    <CardDescription className="mt-2 text-white/90">
                      {service.description}
                    </CardDescription>
                  </div>
                  <CardFooter className="mt-6 p-0">
                    <Button
                      asChild
                      className="rounded-full bg-white px-5 text-black transition-colors hover:bg-gray-200"
                    >
                      <Link href="#">View More</Link>
                    </Button>
                  </CardFooter>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
};

export default Services;

