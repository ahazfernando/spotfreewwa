import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

// The placeholder for company logos remains the same.
const CompanyLogo = ({ name }: { name: string }) => (
  <div className="text-gray-400 font-semibold text-lg">{name}</div>
);

const HeroLayoutC = () => {
  // Features updated to reflect Spotfree's strengths from the business profile
  const features = [
    "Highly trained and experienced staff",
    "Customised solutions for every client",
    "Commitment to Australian safety & quality standards",
  ];

  return (
    <section className="w-full bg-gradient-to-b to-amber-50/90 from-white text-gray-800 py-16 md:py-24 lg:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* --- Left Column: Text Content --- */}
          <div className="flex flex-col space-y-6 md:space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                Melbourne's Trusted Partner in Commercial Cleaning
              </h1>
            </div>

            <ul className="space-y-3 text-lg text-gray-600">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3">
                  <Check className="w-6 h-6 text-blue-500 flex-shrink-0" />
                  {/* The feature text already has its citation */}
                  <span>{feature}</span> 
                </li>
              ))}
            </ul>

            <div className="pt-4">
              <Button asChild size="lg" className="bg-yellow-400 text-black tracking-wider text-lg rounded-full px-8 py-6 hover:bg-yellow-500">
                {/* Updated link to point to a contact or quote page */}
                <Link href="/contact-us">Our Services</Link>
              </Button>
            </div>
          </div>

          {/* --- Right Column: Image --- */}
          <div className="relative w-full h-[400px] md:h-[500px] lg:h-[700px]">
            <div className="w-full h-full overflow-hidden rounded-2xl rounded-l-[150px] shadow-2xl">
              <Image
                // Changed to a more relevant placeholder image source
                src="/hero.jpg" 
                // Updated alt text to be more descriptive of Spotfree's services
                alt="A spotless modern office space cleaned by Spotfree Property Management"
                layout="fill"
                objectFit="cover"
                className="transform transition-transform duration-500 hover:scale-105 rounded-2xl"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroLayoutC;