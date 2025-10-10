import AboutHero from '@/components/about/hero/AboutHero'
import AboutStory from '@/components/about/story/AboutStory'
import AboutValues from '@/components/about/values/AboutValues'
import AboutTeam from '@/components/about/team/AboutTeam'
import AboutStats from '@/components/about/stats/AboutStats'
import CTA from '@/components/services/cta/CTA'
import CompaniesScroll from '@/components/home/companies/CompaniesScroll'
import React from 'react'

export default function AboutPage() {
  return (
    <main>
      <AboutHero/>
      <AboutStory/>
      <AboutValues/>
      <AboutStats/>
      <AboutTeam/>
      <CompaniesScroll/>
      <CTA/>
    </main>
  )
}
