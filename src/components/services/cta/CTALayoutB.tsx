// src/components/CTALayoutC.tsx
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const CTALayoutC = () => {
  const [contactMethod, setContactMethod] = useState<"quote" | "call">("quote");

  const fadeSlideVariant = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
    exit: { opacity: 0, y: -20, transition: { duration: 0.3, ease: "easeIn" } },
  };

  return (
    <section className="bg-gray-50 py-24 sm:py-32">
      <div className="container mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-[#053149] sm:text-5xl">
            Ready to get started?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-500">
            Choose your preferred way to connect with us. We're ready to help.
          </p>
        </div>

        {/* Interactive Card */}
        <Card className="mt-12 w-full p-8 shadow-xl overflow-hidden">
          {/* Toggle Switch */}
          <div className="flex items-center justify-center space-x-4">
            <Label
              htmlFor="contact-toggle"
              className={`text-lg font-medium transition-colors ${contactMethod === 'quote' ? 'text-[#053149]' : 'text-gray-400'}`}
            >
              Online Quote
            </Label>
            <Switch
              id="contact-toggle"
              checked={contactMethod === "call"}
              onCheckedChange={(checked) => setContactMethod(checked ? "call" : "quote")}
            />
            <Label
              htmlFor="contact-toggle"
              className={`text-lg font-medium transition-colors ${contactMethod === 'call' ? 'text-[#053149]' : 'text-gray-400'}`}
            >
              Phone Call
            </Label>
          </div>

          {/* Animated Content Area */}
          <div className="relative mt-8 h-48">
            <AnimatePresence mode="wait">
              <motion.div
                key={contactMethod}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="absolute w-full"
              >
                {contactMethod === "quote" ? (
                  <div className="flex flex-col items-center text-center">
                    <Mail className="h-10 w-10 text-[#053149]" />
                    <p className="mt-4 text-gray-600">
                      Send us your project details and photos for a quick estimate.
                    </p>
                    <Button asChild className="mt-6 rounded-full" size="lg">
                      <Link href="/quote">Request a Quote</Link>
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center text-center">
                    <Phone className="h-10 w-10 text-[#053149]" />
                    <p className="mt-4 text-gray-600">
                      Give us a call to discuss your needs directly with our friendly team.
                    </p>
                    <Button asChild className="mt-6 rounded-full" size="lg">
                      <a href="tel:0400951238">Call 0400 951 238</a>
                    </Button>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default CTALayoutC;