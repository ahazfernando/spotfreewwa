// src/components/WhyChooseUsLayoutA.tsx

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldCheck, CalendarClock, FileText, Smile } from "lucide-react";
import Image from "next/image";

// Array of reasons, with icons (same as original)
const reasons = [
  {
    icon: <ShieldCheck className="h-8 w-8 text-[#053149]" />, // Changed icon color for contrast
    title: "Professional Standards",
    description: "Our team is committed to delivering a professional standard of work on every project we undertake.",
  },
  {
    icon: <CalendarClock className="h-8 w-8 text-[#053149]" />,
    title: "Flexible Scheduling",
    description: "We offer services that fit your schedule, generally performed on weekends or as mutually agreed.",
  },
  {
    icon: <FileText className="h-8 w-8 text-[#053149]" />,
    title: "Transparent Quotes",
    description: "We make it easy to get a price estimate. Quotes can be provided based on photos or an in-person assessment.",
  },
  {
    icon: <Smile className="h-8 w-8 text-[#053149]" />,
    title: "Customer Satisfaction",
    description: "If you are unsatisfied with our work, our team will make reasonable efforts to address your concerns.",
  },
];

const WhyChooseUsLayoutA = () => {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="container mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#053149] sm:text-5xl">
            Why Choose Us?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
            Discover the core values and commitments that set our service apart.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Reasons Grid */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {reasons.map((reason) => (
              <Card key={reason.title} className="text-center transition-transform duration-300 hover:scale-105 hover:shadow-xl">
                <CardHeader>
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-blue-100">
                    {reason.icon}
                  </div>
                  <CardTitle className="mt-4">{reason.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600">{reason.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Central Image */}
          <div className="relative h-96 w-full lg:h-auto">
            <Image
              src="/garden3.jpg"
              alt="Beautiful garden background"
              fill
              className="rounded-2xl object-cover shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsLayoutA;