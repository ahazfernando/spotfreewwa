"use client";

import Image from "next/image";
import { Star } from "lucide-react";

const AboutTeam = () => {
  const teamMembers = [
    {
      name: "Sarah Johnson",
      role: "Founder & CEO",
      image: "/cleaners.png",
      description: "With over 10 years in the cleaning industry, Sarah founded Spotfree with a vision to provide exceptional service."
    },
    {
      name: "Michael Chen",
      role: "Operations Manager",
      image: "/cleaners.png",
      description: "Michael ensures every cleaning operation runs smoothly and meets our high standards of quality."
    },
    {
      name: "Emma Rodriguez",
      role: "Quality Assurance",
      image: "/cleaners.png",
      description: "Emma oversees our quality control processes to ensure consistent excellence across all services."
    }
  ];

  const testimonials = [
    {
      name: "David Thompson",
      company: "Thompson Industries",
      rating: 5,
      text: "Spotfree has been our cleaning partner for 3 years. Their reliability and attention to detail is unmatched."
    },
    {
      name: "Lisa Park",
      company: "Park Medical Center",
      rating: 5,
      text: "Professional, trustworthy, and always on time. They've become an essential part of our operations."
    },
    {
      name: "Robert Wilson",
      company: "Wilson Properties",
      rating: 5,
      text: "The quality of their work speaks for itself. Our tenants consistently praise the cleanliness of our properties."
    }
  ];

  return (
    <section className="py-16 sm:py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Team Section */}
        <div className="mb-20">
          <div className="text-center mb-16">
            <span className="text-[#85d5de] text-sm font-medium uppercase tracking-wider">
              Our Team
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">
              Meet Our Experts
            </h2>
            <p className="text-lg text-gray-600 mt-6 max-w-3xl mx-auto">
              Our dedicated team of professionals brings years of experience and a commitment to excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center">
                <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden">
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <p className="text-[#053149] font-medium mb-4">
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div>
          <div className="text-center mb-16">
            <span className="text-[#85d5de] text-sm font-medium uppercase tracking-wider">
              Client Testimonials
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mt-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-gray-600 mt-6 max-w-3xl mx-auto">
              Don't just take our word for it. Here's what our satisfied clients have to say about our services.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">
                  "{testimonial.text}"
                </p>
                <div>
                  <p className="font-semibold text-gray-900">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-gray-500">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutTeam;
