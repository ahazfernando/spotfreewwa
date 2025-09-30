// src/components/AboutUsLayoutA.tsx
"use client";

import { Card, CardContent } from "@/components/ui/card";

const AboutUsLayoutA = () => {
  return (
    <section className="w-full bg-white dark:bg-gray-950 py-24 sm:py-8">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          
          {/* Video Column */}
          <div className="lg:col-span-2 relative h-[450px] lg:h-[550px]">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover rounded-3xl"
            >
              <source src="/video.mp4" type="video/mp4" />
              Your browser does not support the video tag.
            </video>
          </div>

          {/* Overlapping Text Card */}
          <div className="lg:-ml-24 z-10">
            <Card className="shadow-2xl rounded-2xl">
              <CardContent className="p-8 md:p-10">
                <h2 className="text-5xl font-bold tracking-tight text-[#053149] sm:text-5xl">
                  Who We Are
                </h2>
                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  Spotfree Property Services is a Melbourne-based commercial cleaning company with over eight years of proven experience. Built on referrals and long-term client trust, we’re dedicated to delivering spotless results every time.
                </p>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutUsLayoutA;
