import CompaniesScroll from '@/components/home/companies/CompaniesScroll'
import CTA from '@/components/services/cta/CTA'
import Gallery from '@/components/services/gallery/Gallery'
import Hero from '@/components/services/hero/ServicesHero'
import ServicesMain from '@/components/services/main/ServicesMain'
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
