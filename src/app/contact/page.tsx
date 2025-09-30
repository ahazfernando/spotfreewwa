import Hero from '@/components/contact/hero/ContactHero'
import Form from '@/components/contact/form/Form'
import MapSection from '@/components/contact/map/Map'
import React from 'react'

export default function page() {
  return (
    <main>
        <Hero/>
        <Form/>
        <MapSection/>
    </main>
  )
}
