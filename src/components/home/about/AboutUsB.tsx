// src/components/AboutUsLayoutB.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useState, useEffect } from "react";

const AboutUsLayoutB = () => {
  // State to track which image is active (1, 2, 3, 4), or null if none
  const [activeImage, setActiveImage] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [autoRotateIndex, setAutoRotateIndex] = useState(1);

  // Detect mobile device
  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768 || 'ontouchstart' in window);
    };
    
    checkIfMobile();
    window.addEventListener('resize', checkIfMobile);
    
    return () => window.removeEventListener('resize', checkIfMobile);
  }, []);

  // Auto-rotate images on mobile
  useEffect(() => {
    if (!isMobile) return;
    
    const interval = setInterval(() => {
      setAutoRotateIndex(prev => prev === 4 ? 1 : prev + 1);
    }, 2500); // Rotate every 2.5 seconds

    return () => clearInterval(interval);
  }, [isMobile]);

  // Handle image interaction
  const handleImageInteraction = (imageNumber: number) => {
    if (isMobile) {
      // On mobile, tap to focus/unfocus
      setActiveImage(activeImage === imageNumber ? null : imageNumber);
    } else {
      // On desktop, use hover
      setActiveImage(imageNumber);
    }
  };

  const handleImageLeave = () => {
    if (!isMobile) {
      setActiveImage(null);
    }
  };

  return (
    <section className="bg-gradient-to-b to-blue-200/70 from-grey-50 dark:from-gray-950 dark:to-black py-24 sm:py-32">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        
        {/* Text Content */}
        <motion.div
          className="text-center space-y-4"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h2 className="text-4xl font-bold tracking-tight text-[#053149] sm:text-5xl">
            Your Local Property Maintenance Experts
          </h2>
          <p className="mx-auto max-w-2xl text-base leading-relaxed text-gray-600">
            At Critter Maintenance, we are a dedicated team committed to
            providing high-quality maintenance solutions for your home. Our
            promise is to perform every service to a professional standard.
          </p>
        </motion.div>

        {/* 4 Interactive Tilted Images */}
        <div className="relative mt-20 h-[500px] md:h-[500px] sm:h-[400px] w-full">
          {/* Image 1 (Back Left) */}
          <motion.div
            className="absolute left-[5%] top-16 w-64 h-72 md:w-72 md:h-80 overflow-hidden rounded-2xl shadow-xl cursor-pointer select-none"
            style={{ 
              zIndex: (activeImage === 1 || (!isMobile && autoRotateIndex === 1)) ? 20 : 10,
              rotate: -12
            }}
            animate={{ 
              scale: (activeImage === 1 || (!activeImage && isMobile && autoRotateIndex === 1)) ? 1.08 : 1,
              y: (activeImage === 1 || (!activeImage && isMobile && autoRotateIndex === 1)) ? -15 : 0,
              rotate: (activeImage === 1 || (!activeImage && isMobile && autoRotateIndex === 1)) ? -8 : -12,
              // Subtle breathing animation on mobile when auto-rotating
              ...(isMobile && !activeImage && autoRotateIndex === 1 && {
                scale: [1, 1.05, 1],
                transition: { duration: 2, ease: "easeInOut" }
              })
            }}
            transition={{ 
              duration: isMobile ? 0.6 : 0.4, 
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
            onClick={() => handleImageInteraction(1)}
            onMouseEnter={() => !isMobile && handleImageInteraction(1)}
            onMouseLeave={handleImageLeave}
          >
            <Image src="/weed.jpg" alt="Garden maintenance 1" fill className="object-cover" />
            {/* Mobile tap indicator */}
            {isMobile && !activeImage && autoRotateIndex === 1 && (
              <motion.div
                className="absolute inset-0 bg-white/10 rounded-2xl border-2 border-white/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            )}
          </motion.div>

          {/* Image 2 (Front Left) */}
          <motion.div
            className="absolute left-[20%] md:left-[25%] top-0 w-72 h-84 md:w-80 md:h-96 overflow-hidden rounded-2xl shadow-2xl cursor-pointer select-none"
            style={{ 
              zIndex: (activeImage === 2 || (!isMobile && autoRotateIndex === 2)) ? 20 : 11,
              rotate: 6
            }}
            animate={{ 
              scale: (activeImage === 2 || (!activeImage && isMobile && autoRotateIndex === 2)) ? 1.08 : 1,
              y: (activeImage === 2 || (!activeImage && isMobile && autoRotateIndex === 2)) ? -15 : 0,
              rotate: (activeImage === 2 || (!activeImage && isMobile && autoRotateIndex === 2)) ? 10 : 6,
              ...(isMobile && !activeImage && autoRotateIndex === 2 && {
                scale: [1, 1.05, 1],
                transition: { duration: 2, ease: "easeInOut" }
              })
            }}
            transition={{ 
              duration: isMobile ? 0.6 : 0.4, 
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
            onClick={() => handleImageInteraction(2)}
            onMouseEnter={() => !isMobile && handleImageInteraction(2)}
            onMouseLeave={handleImageLeave}
          >
            <Image src="/weed.jpg" alt="Garden maintenance 2" fill className="object-cover" />
            {isMobile && !activeImage && autoRotateIndex === 2 && (
              <motion.div
                className="absolute inset-0 bg-white/10 rounded-2xl border-2 border-white/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            )}
          </motion.div>

          {/* Image 3 (Front Right) */}
          <motion.div
            className="absolute right-[20%] md:right-[25%] top-8 w-72 h-84 md:w-80 md:h-96 overflow-hidden rounded-2xl shadow-2xl cursor-pointer select-none"
            style={{ 
              zIndex: (activeImage === 3 || (!isMobile && autoRotateIndex === 3)) ? 20 : 12,
              rotate: -4
            }}
            animate={{ 
              scale: (activeImage === 3 || (!activeImage && isMobile && autoRotateIndex === 3)) ? 1.08 : 1,
              y: (activeImage === 3 || (!activeImage && isMobile && autoRotateIndex === 3)) ? -15 : 0,
              rotate: (activeImage === 3 || (!activeImage && isMobile && autoRotateIndex === 3)) ? -8 : -4,
              ...(isMobile && !activeImage && autoRotateIndex === 3 && {
                scale: [1, 1.05, 1],
                transition: { duration: 2, ease: "easeInOut" }
              })
            }}
            transition={{ 
              duration: isMobile ? 0.6 : 0.4, 
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
            onClick={() => handleImageInteraction(3)}
            onMouseEnter={() => !isMobile && handleImageInteraction(3)}
            onMouseLeave={handleImageLeave}
          >
            <Image src="/weed.jpg" alt="Garden maintenance 3" fill className="object-cover" />
            {isMobile && !activeImage && autoRotateIndex === 3 && (
              <motion.div
                className="absolute inset-0 bg-white/10 rounded-2xl border-2 border-white/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            )}
          </motion.div>

          {/* Image 4 (Back Right) */}
          <motion.div
            className="absolute right-[5%] top-20 w-64 h-72 md:w-72 md:h-80 overflow-hidden rounded-2xl shadow-xl cursor-pointer select-none"
            style={{ 
              zIndex: (activeImage === 4 || (!isMobile && autoRotateIndex === 4)) ? 20 : 9,
              rotate: 12
            }}
            animate={{ 
              scale: (activeImage === 4 || (!activeImage && isMobile && autoRotateIndex === 4)) ? 1.08 : 1,
              y: (activeImage === 4 || (!activeImage && isMobile && autoRotateIndex === 4)) ? -15 : 0,
              rotate: (activeImage === 4 || (!activeImage && isMobile && autoRotateIndex === 4)) ? 16 : 12,
              ...(isMobile && !activeImage && autoRotateIndex === 4 && {
                scale: [1, 1.05, 1],
                transition: { duration: 2, ease: "easeInOut" }
              })
            }}
            transition={{ 
              duration: isMobile ? 0.6 : 0.4, 
              ease: [0.25, 0.46, 0.45, 0.94]
            }}
            onClick={() => handleImageInteraction(4)}
            onMouseEnter={() => !isMobile && handleImageInteraction(4)}
            onMouseLeave={handleImageLeave}
          >
            <Image src="/weed.jpg" alt="Garden maintenance 4" fill className="object-cover" />
            {isMobile && !activeImage && autoRotateIndex === 4 && (
              <motion.div
                className="absolute inset-0 bg-white/10 rounded-2xl border-2 border-white/30"
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 2, ease: "easeInOut" }}
              />
            )}
          </motion.div>
        </div>

        {/* Mobile Instructions */}
        {isMobile && (
          <motion.p
            className="text-center text-sm text-gray-500 mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
          >
            Tap any image to focus • Auto-rotating showcase
          </motion.p>
        )}
      </div>
    </section>
  );
};

export default AboutUsLayoutB;