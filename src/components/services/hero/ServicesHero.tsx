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
    <section className="w-full bg-gradient-to-b to-orange-900/10 from-white text-gray-800 pt-8 md:py-24 lg:py-16">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* --- Left Column: Text Content --- */}
          <div className="flex flex-col space-y-6 md:space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight">
                Our Professional Cleaning Services
              </h1>
            </div>
            <p className="mt-4 text-xl text-gray-500 text-left">
              We offer a comprehensive range of professional cleaning services designed to meet the unique needs of our clients across various industries. Our expert team delivers consistent, high-quality results, ensuring every space is clean, safe, and welcoming.
            </p>
            <div className="pt-4">
              <Button asChild size="lg" className="bg-yellow-400 text-black tracking-wider text-lg rounded-full px-8 py-6 hover:bg-yellow-500">
                {/* Updated link to point to a contact or quote page */}
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </div>

          {/* --- Right Column: Image --- */}
          <div className="relative w-full h-[400px] md:h-[500px] lg:h-[700px]">
            <div className="w-full h-full overflow-hidden rounded-2xl rounded-l-[150px] shadow-2xl">
              <Image
                // Changed to a more relevant placeholder image source
                src="/power.jpg" 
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