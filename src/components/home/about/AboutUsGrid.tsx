"use client";

import { Card, CardContent } from "@/components/ui/card";

const AboutUsGrid = () => {
  return (
    <section className="w-full bg-white dark:bg-gray-950 py-24 sm:py-8">
      <div className="container mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-8 items-center">
          
          {/* Left Section - Text Content */}
          <div className="col-span-12 lg:col-span-5 space-y-8">
            {/* Header */}
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#053149] rounded-full"></div>
              <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                OUR WORK
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
            Who We Are and what we stand for
            </h2>

            {/* Description */}
            <p className="text-lg text-gray-600 leading-relaxed">
            Spotfree Property Services is a Melbourne-based commercial cleaning company with over eight years of proven experience. Built on referrals and long-term client trust, we’re dedicated to delivering spotless results every time.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-[#053149] hover:bg-[#053149] text-white px-8 py-3 rounded-full font-medium transition-colors">
                Get in touch
              </button>
              <button className="bg-white hover:bg-gray-50 text-gray-900 border border-gray-300 px-8 py-3 rounded-full font-medium transition-colors">
                Learn more
              </button>
            </div>

            {/* Social Media */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-500">Follow us on</span>
              <div className="flex gap-4">
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  f
                </div>
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  X
                </div>
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  @
                </div>
                <div className="w-8 h-8 bg-gray-800 rounded-full flex items-center justify-center text-white text-sm font-bold">
                  in
                </div>
              </div>
            </div>
          </div>

          {/* Right Section - Bento Grid */}
          <div className="col-span-12 lg:col-span-7 grid grid-cols-2 gap-4 h-[500px]">
            {/* Top Left - Video */}
            <div className="relative rounded-2xl overflow-hidden">
              <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              >
                <source src="/video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>

            {/* Top Right - Video */}
            <div className="relative rounded-2xl overflow-hidden">
              <img
                src="/homecleaning.jpg"
                alt="Gym cleaning services"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>

            {/* Bottom - Gym Cleaning Image */}
            <div className="col-span-2 relative rounded-2xl overflow-hidden">
              <img
                src="/gymcleaning.jpg"
                alt="Gym cleaning services"
                className="absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutUsGrid;
