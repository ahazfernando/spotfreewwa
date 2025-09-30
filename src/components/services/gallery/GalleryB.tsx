// src/components/GalleryLayoutC.tsx (Corrected TypeScript Version)
"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence, Variants } from "framer-motion"; // Import Variants type
import Image from "next/image";
import { X } from "lucide-react";

type GalleryItemData = { id: number; src: string; testimonial: string; author: string; };

const galleryItems: GalleryItemData[] = [
    { id: 1, src: "/deck.jpg", testimonial: "Absolutely transformed our garden. Professional, timely, and the results speak for themselves. Highly recommend!", author: "Jane D." },
    { id: 2, src: "/painting.jpg", testimonial: "The new paint job on our fence is perfect. The attention to detail was fantastic.", author: "Mark S." },
    { id: 3, src: "/fence.jpg", testimonial: "Our deck has never looked better. It feels like a brand new space for our family.", author: "Emily R." },
    { id: 4, src: "/gardening.jpg", testimonial: "They fixed our broken fence posts quickly and efficiently. Very reliable service.", author: "David L." },
];

// --- FIX 1: Define Variants without the 'transition' property inside them ---
const thumbnailVariants: Variants = {
  initial: { scale: 1, y: 0 },
  hover: { scale: 1.02, y: -4 }
};

const imageVariants: Variants = {
  initial: { scale: 1 },
  hover: { scale: 1.1 }
};

const overlayVariants: Variants = {
  initial: { opacity: 0 },
  hover: { opacity: 1 }
};

const textVariants: Variants = {
  initial: { opacity: 0, y: 10 },
  hover: { opacity: 1, y: 0 }
};

const GalleryLayoutB = () => {
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const selectedItem = selectedId ? galleryItems.find(item => item.id === selectedId) : null;
  
  useEffect(() => {
    if (selectedId) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedId]);

  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            Jobs We've Completed
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-600">
            See the professional standard of our work. Click any image to see the project details.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {galleryItems.map((item) => (
            <motion.div
              key={item.id}
              layoutId={`card-${item.id}`}
              onClick={() => setSelectedId(item.id)}
              className="group relative aspect-square cursor-pointer overflow-hidden rounded-lg shadow-md select-none"
              variants={thumbnailVariants}
              initial="initial"
              whileHover="hover"
              // --- FIX 2: Apply the transition prop directly to the component ---
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <motion.div className="relative w-full h-full" variants={imageVariants} transition={{ duration: 0.4, ease: "easeOut" }}>
                <Image src={item.src} alt={item.author} fill className="object-cover" />
              </motion.div>
              <motion.div className="absolute inset-0 bg-black/30" variants={overlayVariants} transition={{ duration: 0.3, ease: "easeOut" }} />
              <motion.div className="absolute bottom-2 left-2 text-white text-sm font-bold" variants={textVariants} transition={{ duration: 0.3, delay: 0.1, ease: "easeOut" }} >
                {item.author}
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Expanded Card View (No changes needed here) */}
        <AnimatePresence>
          {selectedItem && (
             <motion.div 
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <motion.div
                className="absolute inset-0 bg-black/70 backdrop-blur-sm"
                onClick={() => setSelectedId(null)}
              />
              <motion.div
                layoutId={`card-${selectedItem.id}`}
                className="relative w-full max-w-4xl bg-white rounded-xl overflow-hidden shadow-2xl"
                style={{ maxHeight: '90vh' }}
                transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <div className="grid grid-cols-1 md:grid-cols-2 h-full">
                  <div className="relative aspect-square md:aspect-auto min-h-[300px] md:min-h-[400px]">
                     <Image src={selectedItem.src} alt={selectedItem.author} fill className="object-cover" />
                  </div>
                  <div className="p-6 md:p-8 flex flex-col justify-center">
                    <motion.p 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.3, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="text-lg md:text-xl italic text-gray-700 leading-relaxed"
                    >
                      "{selectedItem.testimonial}"
                    </motion.p>
                    <motion.p 
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4, duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="mt-4 text-base font-bold uppercase tracking-wider text-gray-500"
                    >
                      — {selectedItem.author}
                    </motion.p>
                  </div>
                </div>
              </motion.div>
              <motion.button
                className="absolute top-4 right-4 h-10 w-10 rounded-full bg-white/90 hover:bg-white text-black flex items-center justify-center shadow-lg backdrop-blur-sm transition-colors duration-200"
                onClick={() => setSelectedId(null)}
              >
                <X size={20} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default GalleryLayoutB;