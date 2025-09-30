"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Users, Star } from "lucide-react";

// Animation variants for Framer Motion
const imageVariant: Variants = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const textVariant: Variants = {
  hidden: { opacity: 0, x: 50 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: "easeOut", delay: 0.2 },
  },
};

const AboutUs = () => {
  return (
    <section className="bg-gradient-to-b to-blue-200/70 from-grey-50 py-16 sm:py-24">
      <motion.div
        className="container mx-auto grid max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 md:grid-cols-2 lg:gap-20 lg:px-8"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
      >
        {/* Left side with Image and Stats */}
        <motion.div className="relative" variants={imageVariant}>
          <div className="relative z-10 overflow-hidden rounded-2xl border-8 border-white bg-white shadow-2xl">
            <Image
                src="/weed.jpg"
                alt="Team Members"
                width={600}
                height={600}
                className="aspect-square w-full object-cover"
                />
          </div>
        </motion.div>

        {/* Right side with Text Content */}
        <motion.div
          className="flex flex-col justify-center"
          variants={textVariant}
        >
          <h2 className="text-4xl font-bold tracking-tight text-[#053149] sm:text-5xl">
            Your Local Property Maintenance Experts
          </h2>
          <p className="mt-4 text-base leading-relaxed text-gray-600">
            At Critter Maintenance, we are a dedicated team committed to
            providing high-quality maintenance solutions for your home. Our
            promise is to perform every service to a professional standard,
            ensuring our clients are fully satisfied with the results.
          </p>
          <p className="mt-4 text-base leading-relaxed text-gray-600">
            We pride ourselves on clear communication, reliable work, and
            transforming your property with care and expertise.
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
};

export default AboutUs;

