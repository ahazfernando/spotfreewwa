"use client";

import React, { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Check, Play } from "lucide-react";
import Image from "next/image";

// Define the structure for our services data
type Service = {
  id: string;
  title: string;
  description: string;
  services: string[];
  infoPieces: string[];
  image: string;
  videoSrc: string;
  videos: string[];
  mainTitle: string;
  leftTitle: string;
  leftContent: string[];
  infoBoxText: string;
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
    infoPieces: [
      "Have 15 Years Experience",
      "Good Talent Management",
      "Executive Search Included"
    ],
    image: "/elevatorcleaning.jpg",
    videoSrc: "/video.mp4",
    videos: ["/video.mp4", "/van.mp4"],
    mainTitle: "Transform Your Business Environment With Professional Commercial Cleaning Solutions",
    leftTitle: "Commercial Cleaning Solutions",
    leftContent: [
      "Our commercial cleaning services are designed to maintain the highest standards of cleanliness and hygiene in your business environment.",
      "We understand that a clean workspace directly impacts employee productivity, customer satisfaction, and your company's professional image."
    ],
    infoBoxText: "Professional commercial cleaning solutions that enhance your business environment and create lasting impressions for clients and employees.",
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
    infoPieces: [
      "Advanced Equipment",
      "Safety Certified",
      "24/7 Availability"
    ],
    image: "/cleanfactory.jpg",
    videoSrc: "/servicevideos/IndustrialCleaning.mov",
    videos: ["/video.mp4", "/van.mp4"],
    mainTitle: "Enhance Your Industrial Operations With Advanced Heavy-Duty Cleaning Services",
    leftTitle: "Industrial Excellence",
    leftContent: [
      "Our industrial cleaning services are specifically designed to handle the demanding requirements of manufacturing and industrial facilities.",
      "We use specialized equipment and techniques to ensure your operations meet safety standards while maintaining optimal efficiency."
    ],
    infoBoxText: "Advanced industrial cleaning services that ensure workplace safety, regulatory compliance, and operational efficiency for your manufacturing facility.",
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
    infoPieces: [
      "Eco-Friendly Products",
      "Specialized Training",
      "Custom Solutions"
    ],
    image: "/gymcleaning.jpg",
    videoSrc: "/servicevideos/SpecializedCleaning.mov",
    videos: ["/video.mp4", "/van.mp4"],
    mainTitle: "Elevate Your Unique Spaces With Expert Specialized Cleaning Services",
    leftTitle: "Specialized Expertise",
    leftContent: [
      "Our specialized cleaning services cater to unique environments that require expert knowledge and specific cleaning protocols.",
      "From fitness centers to hospitality venues, we deliver tailored solutions that meet the highest standards of cleanliness and safety."
    ],
    infoBoxText: "Expert specialized cleaning services tailored to unique environments, ensuring the highest standards of cleanliness and safety for your specific needs.",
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
    infoPieces: [
      "Insured & Bonded",
      "Flexible Scheduling",
      "Quality Guarantee"
    ],
    image: "/homecleaning.jpg",
    videoSrc: "/servicevideos/HomeCleaning.mov",
    videos: ["/video.mp4", "/van.mp4"],
    mainTitle: "Create A Pristine Home Environment With Our Comprehensive Residential Cleaning Services",
    leftTitle: "Home Care Excellence",
    leftContent: [
      "Our residential cleaning services are designed to give you more time to enjoy life while we take care of your home's cleanliness.",
      "We provide reliable, thorough cleaning that ensures your living space is always welcoming and hygienic for your family and guests."
    ],
    infoBoxText: "Comprehensive residential cleaning services that give you more time to enjoy life while we maintain your home's pristine condition and hygiene.",
  },
};

const ServicesMain = () => {
  // State to track the currently selected service ID, initialized to the first service
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    "commercial-cleaning"
  );
  const [currentInfoIndex, setCurrentInfoIndex] = useState(0);
  const [currentVideoIndex, setCurrentVideoIndex] = useState(0);

  const selectedService = servicesData[selectedServiceId];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentInfoIndex((prevIndex) => (prevIndex + 1) % selectedService.infoPieces.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [selectedService]);

  // Video cycling effect
  useEffect(() => {
    const videoInterval = setInterval(() => {
      setCurrentVideoIndex((prevIndex) => (prevIndex + 1) % selectedService.videos.length);
    }, 30000); // Change video every 30 seconds to give more time for loading

    return () => clearInterval(videoInterval);
  }, [selectedService]);

  // Reset video index when service changes
  useEffect(() => {
    setCurrentVideoIndex(0);
  }, [selectedServiceId]);

  return (
    <section id="services-main" className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {Object.values(servicesData).map((service) => (
            <button
              key={service.id}
              onClick={() => setSelectedServiceId(service.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                selectedServiceId === service.id
                  ? 'bg-[#053149] text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {service.title}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          <div className="relative h-80 lg:h-96 rounded-2xl overflow-hidden">
            <Image
              src={selectedService.image}
              alt={selectedService.title}
              fill
              className="object-cover"
            />
          </div>
          
          {/* Right Text */}
          <div className="flex flex-col justify-center">
            <span className="text-[#85d5de] text-sm font-medium mb-2">CLEANING EXCELLENCE</span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
              {selectedService.mainTitle}
            </h2>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Text Block */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">{selectedService.leftTitle}</h3>
            {selectedService.leftContent.map((paragraph, index) => (
              <p key={index} className="text-gray-600 leading-relaxed mb-4">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Middle: Green Info Box */}
          <div className="lg:col-span-1">
            <div className="bg-[#053149] rounded-2xl p-8 text-white h-full">
              <p className="text-white/90 mb-6">
                {selectedService.infoBoxText}
              </p>
              <div className="space-y-4">
                {selectedService.infoPieces.map((piece, index) => (
                  <motion.div
                    key={piece}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -20, scale: 0.95 }}
                    animate={{ 
                      opacity: index === currentInfoIndex ? 1 : 0.3, 
                      x: 0, 
                      scale: index === currentInfoIndex ? 1 : 0.98
                    }}
                    transition={{ 
                      duration: 0.6, 
                      ease: "easeInOut",
                      delay: index * 0.1
                    }}
                  >
                    <motion.div
                      animate={{ 
                        scale: index === currentInfoIndex ? 1.1 : 1,
                        rotate: index === currentInfoIndex ? 0 : -5
                      }}
                      transition={{ duration: 0.4, ease: "easeInOut" }}
                    >
                      <Check className="w-5 h-5 text-white flex-shrink-0" />
                    </motion.div>
                    <span className="text-white font-medium">{piece}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Video Block */}
          <div className="lg:col-span-1">
            <div className="relative h-80 rounded-2xl overflow-hidden">
              {selectedService.videos.map((video, index) => (
                <video
                  key={`${selectedService.title}-${video}`}
                  src={video}
                  className={`w-full h-full object-cover transition-opacity duration-1000 ${
                    index === currentVideoIndex ? 'opacity-100' : 'opacity-0'
                  }`}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesMain;