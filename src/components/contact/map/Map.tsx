import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { MapPin } from "lucide-react";

const MapSection = () => {
  // This URL will open Google Maps centered on Box Hill
  const googleMapsUrl =
    "https://www.google.com/maps/place/Box+Hill+VIC,+Australia";

  // This is the embed URL for the iframe
  const embedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d25227.80952119131!2d145.1072914101802!3d-37.81932332159046!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6ad63ded35935e47%3A0x5045675218cd860!2sBox%20Hill%20VIC%203128%2C%20Australia!5e0!3m2!1sen!2sus!4v1695078000000!5m2!1sen!2sus";

  return (
    <section className="bg-gradient-to-b from-[#85d5de]/30 to-white py-16 sm:py-24">
      <div className="container mx-auto max-w-8xl px-4 sm:px-6 lg:px-8">
        <Card className="overflow-hidden rounded-xl shadow-lg md:grid md:grid-cols-5 bg-[#053149]">
          {/* Left Side: Map - 60% width */}
          <div className="md:col-span-3 px-4">
            <div className="h-full overflow-hidden rounded-xl md:min-h-[400px] lg:min-h-[400px]">
              <iframe
                src={embedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Service Area Map for Critter Maintenance"
                className="min-h-[500px]"
              ></iframe>
            </div>
          </div>

          {/* Right Side: Info - 40% width */}
          <div className="md:col-span-2 flex flex-col justify-center p-8 md:p-12">
            <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Visit Us at Our Location
            </h2>
            <div className="mt-6">
              <p className="mt-2 flex items-start text-gray-300">
                <span>
                  Servicing Box Hill & Surrounding Suburbs,
                  <br />
                  VIC, Australia
                </span>
              </p>
            </div>
            <div className="mt-8">
              <Button
                asChild
                variant="outline"
                className="rounded-full border-white px-6 py-5 text-base text-black hover:bg-slate-100 hover:text-black"
              >
                <Link href={googleMapsUrl} target="_blank" rel="noopener noreferrer">
                  Get Directions
                </Link>
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default MapSection;

