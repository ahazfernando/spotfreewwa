import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, Mailbox } from "lucide-react";

// You can add your actual social media links here
const socialLinks = [
  { name: "Facebook", href: "#" },
  { name: "Instagram", href: "#" },
  { name: "Twitter", href: "#" },
];

const Footer = () => {
  return (
    <footer className="text-[#053149]pt-4">
      <div className="container mx-auto px-4 py-3 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info & Logo */}
          <div className="md:col-span-2 lg:col-span-1">
            <Link href="/" className="mb-4 inline-block">
              <Image
                src="/logo.png"
                alt="Critter Maintenance Logo"
                width={150}
                height={50}
                className="h-auto w-32"
              />
            </Link>
            <p className="text-gray-400">
              We deliver high-quality, tailored cleaning solutions to commercial and industrial clients, ensuring every project meets the highest standards of cleanliness, safety, and professionalism.
            </p>
          </div>

          {/* Quick Links */}
          <div className="mt-5">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/" className="text-gray-400 hover:text-white">Home</Link></li>
              <li><Link href="/services" className="text-gray-400 hover:text-white">Our Services</Link></li>
              <li><Link href="/contact" className="text-gray-400 hover:text-white">Contact Us</Link></li>
            </ul>
          </div>

          {/* Services */}
           <div className="mt-5">
            <h3 className="text-lg font-semibold">Our Services</h3>
            <ul className="mt-4 space-y-2">
              <li><Link href="/services/garden-maintenance" className="text-gray-400 hover:text-white">Garden Maintenance</Link></li>
              <li><Link href="/services/painting" className="text-gray-400 hover:text-white">Painting</Link></li>
              <li><Link href="/services/fence-repairs" className="text-gray-400 hover:text-white">Fence & Post Repairs</Link></li>
              <li><Link href="/services/deck-work" className="text-gray-400 hover:text-white">Deck Work</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
           <div className="mt-5">
            <h3 className="text-lg font-semibold">Contact Us</h3>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start">
                <Phone className="mr-3 h-5 w-5 flex-shrink-0" />
                <a href="tel:0404 530 907" className="text-gray-400 hover:text-white">0400 951 238</a>
              </li>
              <li className="flex items-start">
                <Mail className="mr-3 h-5 w-5 flex-shrink-0" />
                <a href="mailto:spotfreeps@gmail.com" className="text-gray-400 hover:text-white">christiansomerville1999@gmail.com</a>
              </li>
              <li className="flex items-start">
                <Mailbox className="mr-3 h-5 w-5 flex-shrink-0" />
                <p className="text-gray-400 hover:text-white">WOLLERT VIC, 3750</p>
              </li>
            </ul>
          </div>
        </div>
        
        {/* Bottom Bar with Copyright */}
        <div className="mt-5 border-t border-gray-800 pt-5 text-center sm:flex-col sm:justify-between">
          <p className="text-gray-500">
            &copy; {new Date().getFullYear()} Spotfree Property Management. All Rights Reserved.
          </p>
          {/* You can add social media links here if you want */}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
