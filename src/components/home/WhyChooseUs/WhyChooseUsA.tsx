"use client";

import Image from "next/image";
import Link from "next/link";

const reasons = [
  {
    image: "/Skilled.png",
    title: "Skilled Professionals",
    description: "Our team is highly trained and experienced in delivering exceptional cleaning results.",
    tags: ["Professional", "Trained"],
    color: "bg-blue-50",
    indicatorColor: "bg-blue-500",
  },
  {
    image: "/Equipment.png",
    title: "Advanced Equipment",
    description: "We use state-of-the-art tools and technology for maximum efficiency and quality.",
    tags: ["Modern", "Technology"],
    color: "bg-orange-50",
    indicatorColor: "bg-orange-500",
  },
  {
    image: "/Eco-Friendly.png",
    title: "Eco-Friendly Practices",
    description: "Our cleaning products are safe, non-toxic, and environmentally responsible.",
    tags: ["Green", "Safe"],
    color: "bg-orange-50",
    indicatorColor: "bg-orange-500",
  },
  {
    image: "/Commitment.png",
    title: "Safety & Quality Guaranteed",
    description: "We prioritise the well-being of our clients, their staff.",
    tags: ["Quality", "Safety"],
    color: "bg-orange-50",
    indicatorColor: "bg-orange-500",
  },
];

const WhyChooseUsA = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16">
          
          {/* Top Section - Text Content */}
          <div className="col-span-12">
            <div className="flex items-center gap-2 mb-4">
              <span className="px-4 py-1 bg-gray-100 rounded-full text-sm text-gray-600">
                Making Change for the better
              </span>
            </div>
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start">
              <div>
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
                  Your Path to
                  <br />
                  <span className="text-[#053149]">Cleanliness</span>
                </h2>
              </div>
              <div className="lg:text-right">
                <p className="text-md text-gray-600 max-w-md mb-4 lg:text-start">
                  We believe in the transformative power of professional cleaning. Our compassionate team of experienced cleaners is here to guide you on your journey toward cleanliness, growth, and satisfaction.
                </p>
                <Link href="/contact">
                  <button className="px-6 bg-transparent border border-gray-400 rounded-full text-gray-700 hover:bg-gray-50 transition-colors h-8 flex items-center">
                    Book Service
                  </button>
                </Link>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {reasons.map((reason, index) => (
              <div
                key={reason.title}
                className="bg-white rounded-2xl overflow-hidden shadow-lg transition-all duration-300 hover:-translate-y-2 hover:shadow-xl flex flex-col"
              >
                <div className="p-6 relative flex-shrink-0">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex gap-2">
                      {reason.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-3 py-1 rounded-full text-xs font-medium"
                          style={{ backgroundColor: '#C9F0F7', color: '#030F12' }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: '#C9F0F7' }}
                    ></div>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {reason.title}
                  </h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {reason.description}
                  </p>
                </div>

                {/* Bottom Section - Image */}
                <div className="relative flex-1 min-h-[200px]">
                  <Image
                    src={reason.image}
                    alt={reason.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsA;