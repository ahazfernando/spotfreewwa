"use client";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Settings, Award, Wrench, Leaf, ShieldCheck } from "lucide-react";
import Image from "next/image";

// Array of reasons, with icons
const reasons = [
  {
    icon: <Award className="h-8 w-8 text-white" />,
    title: "Skilled Professionals",
    description:
      "Our team is highly trained and experienced in delivering exceptional cleaning results.",
  },
  {
    icon: <Wrench className="h-8 w-8 text-white" />,
    title: "Advanced Equipment",
    description:
      "We use state-of-the-art tools and technology for maximum efficiency and quality.",
  },
  {
    icon: <Leaf className="h-8 w-8 text-white" />,
    title: "Eco-Friendly Practices",
    description:
      "Our cleaning products are safe, non-toxic, and environmentally responsible.",
  },
  {
    icon: <ShieldCheck className="h-8 w-8 text-white" />,
    title: "Commitment to Safety & Quality",
    description:
      "We prioritise the well-being of our clients, their staff, and the environment in every service we provide.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="px-4 py-16 sm:py-24">
      <div className="container relative mx-auto max-w-6xl overflow-hidden rounded-2xl p-4 py-12 shadow-2xl sm:px-6 lg:px-8">
        {/* Background Image and Overlay */}
        <Image
          src="/vacume.jpg"
          alt="Beautiful garden background"
          fill
          sizes="(max-width: 1280px) 100vw, 1280px"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Content */}
        <div className="relative z-10">
          <h2 className="mb-12 text-center text-3xl font-bold tracking-tight text-white sm:text-5xl">
            Why Choose SpotFree Property Management?
          </h2>

          {/* Responsive grid for the cards */}
          <div className="grid gap-8 md:grid-cols-2">
            {reasons.map((reason) => (
              <Card
                key={reason.title}
                className="flex h-full transform flex-col rounded-xl border-none bg-white/10 text-white backdrop-blur-sm transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <CardHeader className="flex-row items-center gap-4">
                  <div className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-full bg-white/10">
                    {reason.icon}
                  </div>
                  <CardTitle className="text-xl font-semibold">
                    {reason.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-white/80">{reason.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;