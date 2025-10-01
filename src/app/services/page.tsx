import CompaniesScroll from '@/components/home/companies/CompaniesScroll'
import ServicesLayoutA from '@/components/home/services/ServicesA'
import CTA from '@/components/services/cta/CTA'
import CTALayoutA from '@/components/services/cta/CTALayoutA'
import CTALayoutB from '@/components/services/cta/CTALayoutB'
import Gallery from '@/components/services/gallery/Gallery'
import GalleryLayoutA from '@/components/services/gallery/GalleryA'
import GalleryLayoutB from '@/components/services/gallery/GalleryB'
import Hero from '@/components/services/hero/ServicesHero'
import HeroLayoutA from '@/components/services/hero/ServicesheroA'
import HeroLayoutB from '@/components/services/hero/ServicesHeroB'
import ServicesMain from '@/components/services/main/ServicesMain'
import ServicesMainLayoutA from '@/components/services/main/ServicesMainA'
import ServicesMainLayoutB from '@/components/services/main/ServicesMainB'
import React from 'react'

export default function page() {
  return (
    <main>
        <Hero/>
        <ServicesMain/>
        <CTA/>
        <CompaniesScroll/>
        <Gallery/>
    </main>
  )
}
