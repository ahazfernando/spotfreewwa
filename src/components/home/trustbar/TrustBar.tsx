import React from 'react';
import { ShieldCheck, CheckCircle, Clock } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const TrustBar = () => {
  const stats = [
    {
      icon: <ShieldCheck className="h-10 w-10 md:h-12 md:w-12" />,
      value: "10+",
      label: "Years of Experience",
      gradient: "from-[#053149] to-[#0a4d6e]",
      bgImage: "/garden.jpg",
    },
    {
      icon: <CheckCircle className="h-10 w-10 md:h-12 md:w-12" />,
      value: "1000+",
      label: "Successful Jobs Completed",
      gradient: "from-[#0a4d6e] to-[#053149]",
      bgImage: "/garden2.jpg",
    },
    {
      icon: <Clock className="h-10 w-10 md:h-12 md:w-12" />,
      value: "24/7",
      label: "Fast & Steady Response",
      gradient: "from-[#053149] to-[#0a4d6e]",
      bgImage: "/garden3.jpg",
    },
  ];

  return (
    <section className="bg-white py-16 sm:py-20 w-full relative overflow-hidden">
      {/* Decorative gradient blobs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#053149]/5 rounded-full blur-3xl -z-0"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#0a4d6e]/5 rounded-full blur-3xl -z-0"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {stats.map((stat, index) => (
            <Card 
              key={index} 
              className="border-none shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 overflow-hidden group relative"
            >
              {/* Background image */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                style={{ backgroundImage: `url(${stat.bgImage})` }}
              ></div>
              
              {/* Dark overlay on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-90 transition-opacity duration-500`}></div>
              
              {/* Subtle gradient overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-20`}></div>
              
              <CardHeader className="items-center pb-4 relative z-10 bg-transparent rounded-t-lg">
                <div className={`p-4 rounded-2xl backdrop-blur-xs text-[#053149] shadow-md group-hover:scale-110 transition-transform duration-500`}>
                  {stat.icon}
                </div>
              </CardHeader>
              <CardContent className="relative z-10">
                <CardTitle className="text-4xl md:text-5xl font-extrabold bg-gradient-to-br from-[#053149] to-[#0a4d6e] bg-clip-text text-white group-hover:text-white transition-colors duration-500">
                  {stat.value}
                </CardTitle>
                <p className="mt-2 text-lg text-gray-50 font-medium group-hover:text-white transition-colors duration-500">
                  {stat.label}
                </p>
              </CardContent>
              
              {/* Shine effect on hover */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustBar;