"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { MousePointerClick } from "lucide-react"; // Changed icon import

// --- DATA ---
const galleryItems = [
  {
    id: 1,
    src: "/cleanfactory.jpg", // Image source remains for the first item
    testimonial:
      "Absolutely transformed our garden. Professional, timely, and the results speak for themselves. Highly recommend!",
    author: "Jane D.",
  },
  {
    id: 2,
    src: "/commercial.jpg",
    testimonial: "The new paint job on our fence is perfect.",
    author: "Mark S.",
  },
  {
    id: 3,
    src: "/elevatorcleaning.jpg",
    testimonial: "Our deck has never looked better.",
    author: "Emily R.",
  },
  {
    id: 4,
    src: "/gymcleaning.jpg",
    testimonial: "They fixed our broken fence posts quickly and efficiently.",
    author: "David L.",
  },
  {
    id: 5,
    src: "/homecleaning.jpg",
    testimonial: "Incredible attention to detail in every aspect of their work.",
    author: "Sarah W.",
  },
];

// --- SUB-COMPONENT for individual gallery items ---
type GalleryItemProps = {
  src: string;
  testimonial: string;
  author: string;
  isActive: boolean;
  onToggle: () => void;
  isFirstItem?: boolean;
};

const GalleryItem: React.FC<GalleryItemProps> = ({
  src,
  testimonial,
  author,
  isActive,
  onToggle,
  isFirstItem = false,
}) => {
  return (
    <motion.div
      className="relative h-full w-full cursor-pointer overflow-hidden rounded-2xl"
      whileHover="hover"
      onTap={onToggle}
      animate={isActive ? "hover" : "initial"}
      initial="initial"
    >
      {/* Image or Placeholder */}
      {src ? (
        <Image
          src={src}
          alt={`Gallery image from a project for ${author}`}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      ) : (
        <div className="h-full w-full bg-white shadow-inner"></div>
      )}

      {/* Hand tap icon with new styling */}
      {isFirstItem && !isActive && (
        <motion.div
          className="absolute right-4 top-4 z-10 inline-block md:hidden"
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Using the new icon */}
          <MousePointerClick className="h-6 w-6 text-black/80" fill="transparent" />
        </motion.div>
      )}

      {/* Testimonial Overlay */}
      <motion.div
        className="absolute inset-0 flex flex-col items-center justify-center bg-black/70 p-4 text-center text-white"
        variants={{
          initial: { opacity: 0 },
          hover: { opacity: 1 },
        }}
        transition={{ duration: 0.3, ease: "easeInOut" }}
      >
        <p className="text-sm italic md:text-base">"{testimonial}"</p>
        <p className="mt-2 text-xs font-bold uppercase tracking-wider md:text-sm">
          - {author}
        </p>
      </motion.div>
    </motion.div>
  );
};

// --- MAIN GALLERY COMPONENT ---
const Gallery = () => {
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 w-min-7xl">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Jobs We've Completed
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            See the professional standard of our work. From garden maintenance
            and painting to fence post repairs. We get the job done.
          </p>
        </div>

        {/* Responsive Grid Layout */}
        <div className="mx-auto mt-12 grid max-w-[90%] grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:grid-rows-2">
          {/* Column 1 */}
          <div className="h-[400px] md:h-auto lg:row-span-2">
            <GalleryItem
              {...galleryItems[0]}
              isActive={activeId === galleryItems[0].id}
              onToggle={() =>
                setActiveId(
                  activeId === galleryItems[0].id ? null : galleryItems[0].id
                )
              }
              isFirstItem={true}
            />
          </div>

          {/* Column 2 (Nested Grid) */}
          <div className="grid grid-cols-2 grid-rows-2 gap-4 md:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2">
            <div className="col-span-1 row-span-1 h-[250px]">
              <GalleryItem
                {...galleryItems[1]}
                isActive={activeId === galleryItems[1].id}
                onToggle={() =>
                  setActiveId(
                    activeId === galleryItems[1].id ? null : galleryItems[1].id
                  )
                }
              />
            </div>
            <div className="col-span-1 row-span-1 h-[250px]">
              <GalleryItem
                {...galleryItems[2]}
                isActive={activeId === galleryItems[2].id}
                onToggle={() =>
                  setActiveId(
                    activeId === galleryItems[2].id ? null : galleryItems[2].id
                  )
                }
              />
            </div>
            <div className="col-span-2 row-span-1 h-[250px]">
              <GalleryItem
                {...galleryItems[3]}
                isActive={activeId === galleryItems[3].id}
                onToggle={() =>
                  setActiveId(
                    activeId === galleryItems[3].id ? null : galleryItems[3].id
                  )
                }
              />
            </div>
          </div>

          {/* Column 3 */}
          <div className="h-[400px] md:h-auto lg:col-start-3 lg:row-span-2">
            <GalleryItem
              {...galleryItems[4]}
              isActive={activeId === galleryItems[4].id}
              onToggle={() =>
                setActiveId(
                  activeId === galleryItems[4].id ? null : galleryItems[4].id
                )
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;

