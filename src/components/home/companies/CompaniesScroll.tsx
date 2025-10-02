import React from "react";
import Image from "next/image";

const CompaniesScroll = () => {
  const logos = [
    { id: 1, src: "/companies/aldi.png", alt: "ALDI" },
    { id: 2, src: "/companies/anytimefitness.webp", alt: "Anytime Fitness" },
    { id: 3, src: "/companies/bombardier.png", alt: "Bombardier" },
    { id: 4, src: "/companies/Honda.svg", alt: "Honda" },
    { id: 5, src: "/companies/IGA.png", alt: "IGA" },
    { id: 6, src: "/companies/JBHIFI-1.jpg", alt: "JB Hi-Fi" },
    { id: 7, src: "/companies/koollkidz.png", alt: "Kool Kidz" },
    { id: 8, src: "/companies/Spotlight.png", alt: "Spotlight" },
  ];

  return (
    <>
      <style>
        {`
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-scroll {
            animation: scroll 40s linear infinite;
          }
          .group:hover .animate-scroll {
            animation-play-state: paused;
          }
          @media (prefers-reduced-motion: reduce) {
            .animate-scroll {
              animation: none;
            }
          }
        `}
      </style>

      <section className="bg-white py-8 sm:py-12 overflow-hidden">
        <div className="w-full max-w-sm sm:max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 justify-center mb-6 sm:mb-10">
            <div className="w-2 h-2 bg-[#053149] rounded-full"></div>
            <span className="text-xs sm:text-sm font-medium text-gray-500 uppercase tracking-wider">
              Our Clients
            </span>
          </div>

          <div className="group relative w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]">
            <div className="flex w-max items-center animate-scroll">
              {[...logos, ...logos].map((logo, index) => (
                <div
                  key={`${logo.id}-${index}`}
                  className="relative flex-shrink-0 w-16 h-12 sm:w-24 sm:h-16 md:w-36 md:h-20 lg:w-48 lg:h-24 flex items-center justify-center mx-1 sm:mx-2 md:mx-4 lg:mx-8"
                  aria-hidden={index >= logos.length}
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    fill
                    className="object-contain"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default CompaniesScroll;