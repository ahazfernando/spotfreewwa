import AboutUsLayoutA from '@/components/home/about/AboutUsA';
import HeroLayoutC from '@/components/home/hero/HomeLayoutC'
import TrustBar from '@/components/home/trustbar/TrustBar';
import ServicesLayoutB from '@/components/home/services/ServicesB';
import { Metadata } from 'next'
import React from 'react'
import WhyChooseUs from '@/components/home/WhyChooseUs/WhyChooseUs';
import WhyChooseUsLayoutA from '@/components/home/WhyChooseUs/WCUA';
import WhyChooseUsLayoutB from '@/components/home/WhyChooseUs/WCUB';
import AboutUsGrid from '@/components/home/about/AboutUsGrid';
import CompaniesScroll from '@/components/home/companies/CompaniesScroll';
import WhyChooseUsA from '@/components/home/WhyChooseUs/WhyChooseUsA';
import { Separator } from "@/components/ui/separator"

export const metadata: Metadata = {
  title: 'Spotfree Property Management | Professional Cleaning Services in Melbourne',
  description: 'Spotfree Property Services is a trusted commercial cleaning company based in Melbourne, Australia, offering tailored solutions for commercial, industrial, and residential clients.',
  keywords: [
    'commercial cleaning', 
    'industrial cleaning', 
    'specialized cleaning', 
    'residential cleaning', 
    'property management', 
    'office cleaning', 
    'Melbourne', 
    'Victoria', 
    'NSW', 
    'South Australia'
  ],
  openGraph: {
    title: 'Spotfree Property Management | Professional Cleaning Services',
    description: 'Trusted, high-quality, and tailored cleaning solutions for commercial and industrial clients across Victoria, NSW, and South Australia.',
    url: 'https://www.spotfreepropertymanagement.com.au',
    siteName: 'Spotfree Property Management',
    images: [
      {
        // Remember to replace this with your actual image URL
        url: 'https://www.spotfreepropertymanagement.com.au/og-image.jpg',
        width: 1200,
        height: 630,
      },
    ],
    locale: 'en_AU',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Spotfree Property Management | Professional Cleaning Services',
    description: 'Trusted cleaning for businesses and homes in Melbourne and beyond.',
    // Remember to replace this with your actual image URL
    images: ['https://www.spotfreepropertymanagement.com.au/twitter-image.jpg'],
  },
  alternates: {
    canonical: 'https://www.spotfreepropertymanagement.com.au',
  }
};

export default function Home() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    name: 'Spotfree Property Management',
    // Remember to replace this with your actual logo URL
    image: 'https://www.spotfreepropertymanagement.com.au/logo.png',
    '@id': 'https://www.spotfreepropertymanagement.com.au',
    url: 'https://www.spotfreepropertymanagement.com.au',
    telephone: '0404 530 907',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'WOLLERT',
      addressRegion: 'VIC',
      postalCode: '3750',
      addressCountry: 'AU',
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: -37.625,
      longitude: 145.035,
    },
    // This reflects the "24/7 Fast and steady Response"
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: [
        'Monday',
        'Tuesday',
        'Wednesday',
        'Thursday',
        'Friday',
        'Saturday',
        'Sunday',
      ],
      opens: '00:00',
      closes: '23:59',
    },
    // Add your social media URLs here when available
    sameAs: [],
  };

  return (
    <main className='flex flex-col justify-center items-center'>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HeroLayoutC />
      <AboutUsGrid/>
      <CompaniesScroll/>
      <ServicesLayoutB/>
      <div className="bg-gradient-to-b from-blue-50/90 to-white py-16 sm:py-24 w-full">
        <WhyChooseUsA />
      </div>
    </main>
  )
}