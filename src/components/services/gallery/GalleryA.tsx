// src/components/GalleryLayoutA.tsx
"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const galleryItems = [
  { id: 1, src: "/deck.jpg", testimonial: "Absolutely transformed our garden. Professional, timely, and the results speak for themselves. Highly recommend!", author: "Jane D." },
  { id: 2, src: "/painting.jpg", testimonial: "The new paint job on our fence is perfect. The attention to detail was fantastic.", author: "Mark S." },
  { id: 3, src: "/fence.jpg", testimonial: "Our deck has never looked better. It feels like a brand new space for our family.", author: "Emily R." },
  { id: 4, src: "/gardening.jpg", testimonial: "They fixed our broken fence posts quickly and efficiently. Very reliable service.", author: "David L." },
];

const GalleryLayoutA = () => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  const slideVariants = {
    hidden: (direction: number) => ({
      x: direction > 0 ? "100%" : "-100%",
      opacity: 0,
    }),
    visible: { x: 0, opacity: 1, transition: { duration: 0.4, ease: "easeOut" } },
    exit: (direction: number) => ({
      x: direction < 0 ? "100%" : "-100%",
      opacity: 0,
      transition: { duration: 0.3, ease: "easeIn" },
    }),
  };

  const nextSlide = () => {
    setDirection(1);
    setIndex((prevIndex) => (prevIndex === galleryItems.length - 1 ? 0 : prevIndex + 1));
  };

  const prevSlide = () => {
    setDirection(-1);
    setIndex((prevIndex) => (prevIndex === 0 ? galleryItems.length - 1 : prevIndex - 1));
  };

  const currentItem = galleryItems[index];

  return (
    <section className="bg-gray-50 py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Jobs We've Completed
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            See the professional standard of our work and hear from our satisfied clients.
          </p>
        </div>

        <div className="relative mt-16 mx-auto max-w-4xl">
          <Card className="overflow-hidden rounded-2xl shadow-xl">
            {/* Image Viewer */}
            <div className="relative w-full h-96">
              <AnimatePresence initial={false} custom={direction}>
                <motion.div
                  key={index}
                  custom={direction}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute inset-0"
                >
                  <Image
                    src={currentItem.src}
                    alt={`Project for ${currentItem.author}`}
                    fill
                    className="object-cover"
                  />
                </motion.div>
              </AnimatePresence>
            </div>
            {/* Testimonial Content */}
            <CardContent className="p-8 text-center">
              <p className="text-xl italic text-gray-700">"{currentItem.testimonial}"</p>
              <p className="mt-4 text-base font-bold uppercase tracking-wider text-gray-500">- {currentItem.author}</p>
            </CardContent>
          </Card>

          {/* Navigation */}
          <Button
            variant="outline"
            size="icon"
            className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-16 h-12 w-12 rounded-full shadow-md"
            onClick={prevSlide}
          >
            <ChevronLeft className="h-6 w-6" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-16 h-12 w-12 rounded-full shadow-md"
            onClick={nextSlide}
          >
            <ChevronRight className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default GalleryLayoutA;