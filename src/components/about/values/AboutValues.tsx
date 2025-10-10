"use client";

import { Shield, Users, Award, Leaf } from "lucide-react";
import Image from "next/image";

const AboutValues = () => {
  const values = [
    {
      icon: <Shield className="h-8 w-8 text-white" />,
      title: "Reliability",
      description: "We deliver consistent, dependable service you can count on every time.",
      image: "/Equipment.png",
      size: "col-span-4 row-span-2"
    },
    {
      icon: <Users className="h-8 w-8 text-white" />,
      title: "Trust",
      description: "Built on referrals and long-term relationships with our valued clients.",
      image: "/Skilled.png",
      size: "col-span-4 row-span-1"
    },
    {
      icon: <Award className="h-8 w-8 text-white" />,
      title: "Excellence",
      description: "Committed to the highest standards of quality in everything we do.",
      image: "/Commitment.png",
      size: "col-span-4 row-span-1"
    },
    {
      icon: <Leaf className="h-8 w-8 text-white" />,
      title: "Sustainability",
      description: "Using eco-friendly products and practices to protect our environment.",
      image: "/Eco-Friendly.png",
      size: "col-span-8 row-span-1"
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-[#85d5de] text-sm font-medium uppercase tracking-wider">
            Our Values
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">
            What Drives Us
          </h2>
          <p className="text-lg text-gray-600 mt-6 max-w-3xl mx-auto">
            Our core values guide everything we do, from the way we treat our clients to the quality of service we deliver.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-8 lg:grid-cols-12 gap-6 h-[600px]">
          {values.map((value, index) => (
            <div 
              key={index} 
              className={`${value.size} rounded-2xl overflow-hidden relative group cursor-pointer`}
            >
              <div className="absolute inset-0">
                <Image
                  src={value.image}
                  alt={value.title}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              
              <div className="relative z-10 h-full flex flex-col justify-end p-6">
                {/* Icon */}
                <div className="flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-full mb-4">
                  {value.icon}
                </div>
                <div className="text-white">
                  <h3 className="text-xl font-bold mb-3">
                    {value.title}
                  </h3>
                  <p className="text-white/90 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
              <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default AboutValues;
