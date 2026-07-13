'use client'

import { useState } from 'react'
import { type Language } from '@/lib/i18n'
import Navbar from '@/components/landing/Navbar'
import HeroSection from '@/components/landing/HeroSection'
import ToursSection from '@/components/landing/ToursSection'
import WhyUsSection from '@/components/landing/WhyUsSection'
import Footer from '@/components/landing/Footer'

export default function HomePage() {
  const [lang, setLang] = useState<Language>('en')

  return (
    <main>
      <Navbar lang={lang} onLangChange={setLang} />
      <HeroSection lang={lang} />
      <ToursSection lang={lang} />
      <WhyUsSection lang={lang} />
      <Footer lang={lang} />
    </main>
  )
}
