"use client";

import { Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Button } from "@/components/ui/button";
import Link from "next/link";

const AboutUsGrid = () => {
  const socialLinks = [
    { href: 'https://facebook.com', icon: <Facebook className="h-4 w-4" />, name: 'Facebook' },
    { href: 'https://twitter.com', icon: <Twitter className="h-4 w-4" />, name: 'Twitter' },
    { href: 'https://instagram.com', icon: <Instagram className="h-4 w-4" />, name: 'Instagram' },
    { href: 'https://linkedin.com', icon: <Linkedin className="h-4 w-4" />, name: 'LinkedIn' },
  ];

  return (
    <section className="w-full bg-gradient-to-b from-amber-50/90 to-white dark:bg-gray-950 py-24 sm:py-8">
      <div className="container mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-12 gap-8 items-center">
          
          {/* Left Section - Text Content */}
          <div className="col-span-12 lg:col-span-5 space-y-8">
            {/* Header */}
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-[#053149] rounded-full"></div>
              <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">
                About us
              </span>
            </div>

            {/* Main Title */}
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
            Who Are We?
            </h2>

            {/* Description */}
            <p className="text-lg text-gray-600 mr-10">
            Spotfree Property Services is a Melbourne-based commercial cleaning company with over eight years of proven experience. Built on referrals and long-term client trust, we’re dedicated to delivering spotless results every time.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button className="rounded-full px-8 py-6 text-lg bg-[#053149]/90 border border-white/50 hover:bg-[#053149]">
                 <Link href="/contact">Get in touch</Link>
              </Button>
            </div>

            {/* Social Media */}
            <div className="bg-transparent py-8 flex justify-center lg:justify-left">
                    <div className="flex sm:items-center gap-4">
                      <span className="text-md text-gray-500">Follow us on</span>
                      <div className="flex gap-3">
                        {socialLinks.map((social) => (
                          <a
                            key={social.name}
                            href={social.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Follow us on ${social.name}`}
                            className="w-10 h-10 bg-[#053149]/90 border border-white/50 hover:bg-[#053149] rounded-full flex items-center justify-center text-white transition-colors"
                          >
                            {social.icon}
                          </a>
                        ))}
                      </div>
                    </div>
                  </div>
          </div>

          <div className="col-span-12 lg:col-span-7 grid grid-cols-2 gap-4 h-[500px]">
            {/* Top Left - Video */}
            <div className="relative rounded-2xl overflow-hidden">
              {/* <video
                autoPlay
                loop
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              >
                <source src="/video.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video> */}
                            <img
                src="/power.jpg"
                alt="Gym cleaning services"
                className="absolute inset-0 w-full h-full object-cover"
              />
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

