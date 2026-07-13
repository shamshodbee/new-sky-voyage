'use client'

import { useState } from 'react'
import Image from 'next/image'
import { MapPin, Clock, Star, ArrowRight } from 'lucide-react'
import { type Language, translations } from '@/lib/i18n'

interface ToursSectionProps {
  lang: Language
}

const ALL_TOURS = [
  // Americas
  { id: 1, region: 'americas', country: 'Argentina', title: 'Patagonia Explorer', image: '/images/tour-americas.png', price: 2890, days: 12, rating: 4.9, reviews: 284, tag: 'Adventure', flag: '🇦🇷' },
  { id: 2, region: 'americas', country: 'Brazil', title: 'Rio & Amazon Discovery', image: '/images/tour-americas.png', price: 3200, days: 14, rating: 4.8, reviews: 312, tag: 'Cultural', flag: '🇧🇷' },
  { id: 3, region: 'americas', country: 'Mexico', title: 'Yucatan & Cancun', image: '/images/tour-americas.png', price: 1950, days: 9, rating: 4.7, reviews: 198, tag: 'Beach', flag: '🇲🇽' },
  { id: 4, region: 'americas', country: 'Canada', title: 'Canadian Rockies & Banff', image: '/images/tour-americas.png', price: 2600, days: 10, rating: 4.9, reviews: 156, tag: 'Adventure', flag: '🇨🇦' },
  { id: 5, region: 'americas', country: 'Chile', title: 'Torres del Paine Trek', image: '/images/tour-americas.png', price: 3100, days: 15, rating: 4.8, reviews: 142, tag: 'Adventure', flag: '🇨🇱' },
  // Europe
  { id: 6, region: 'europe', country: 'France', title: 'Paris & Loire Valley', image: '/images/tour-europe.png', price: 2400, days: 8, rating: 4.9, reviews: 520, tag: 'Cultural', flag: '🇫🇷' },
  { id: 7, region: 'europe', country: 'Italy', title: 'Amalfi Coast & Rome', image: '/images/tour-europe.png', price: 2750, days: 10, rating: 4.8, reviews: 430, tag: 'Cultural', flag: '🇮🇹' },
  { id: 8, region: 'europe', country: 'Spain', title: 'Barcelona & Andalusia', image: '/images/tour-europe.png', price: 2100, days: 9, rating: 4.7, reviews: 376, tag: 'Cultural', flag: '🇪🇸' },
  { id: 9, region: 'europe', country: 'Portugal', title: 'Lisbon & Algarve Coast', image: '/images/tour-europe.png', price: 1980, days: 8, rating: 4.8, reviews: 290, tag: 'Beach', flag: '🇵🇹' },
  { id: 10, region: 'europe', country: 'Norway', title: 'Norwegian Fjords Cruise', image: '/images/tour-europe.png', price: 3400, days: 12, rating: 4.9, reviews: 218, tag: 'Adventure', flag: '🇳🇴' },
  { id: 11, region: 'europe', country: 'Turkey', title: 'Cappadocia & Istanbul', image: '/images/tour-europe.png', price: 1750, days: 9, rating: 4.8, reviews: 445, tag: 'Cultural', flag: '🇹🇷' },
  { id: 12, region: 'europe', country: 'Germany', title: 'Bavaria & Black Forest', image: '/images/tour-europe.png', price: 2300, days: 10, rating: 4.7, reviews: 187, tag: 'Cultural', flag: '🇩🇪' },
  // Asia
  { id: 13, region: 'asia', country: 'Japan', title: 'Tokyo, Kyoto & Osaka', image: '/images/tour-asia.png', price: 3500, days: 14, rating: 4.9, reviews: 680, tag: 'Cultural', flag: '🇯🇵' },
  { id: 14, region: 'asia', country: 'Indonesia', title: 'Bali Spiritual Retreat', image: '/images/tour-asia.png', price: 2100, days: 10, rating: 4.8, reviews: 540, tag: 'Beach', flag: '🇮🇩' },
  { id: 15, region: 'asia', country: 'Thailand', title: 'Bangkok & Phuket', image: '/images/tour-asia.png', price: 1890, days: 9, rating: 4.7, reviews: 620, tag: 'Beach', flag: '🇹🇭' },
  { id: 16, region: 'asia', country: 'Maldives', title: 'Maldives Overwater Resort', image: '/images/tour-asia.png', price: 4200, days: 7, rating: 5.0, reviews: 312, tag: 'Beach', flag: '🇲🇻' },
  { id: 17, region: 'asia', country: 'Vietnam', title: 'Ha Long Bay & Hoi An', image: '/images/tour-asia.png', price: 1750, days: 10, rating: 4.8, reviews: 398, tag: 'Cultural', flag: '🇻🇳' },
  { id: 18, region: 'asia', country: 'South Korea', title: 'Seoul & Jeju Island', image: '/images/tour-asia.png', price: 2400, days: 9, rating: 4.7, reviews: 276, tag: 'Cultural', flag: '🇰🇷' },
]

export default function ToursSection({ lang }: ToursSectionProps) {
  const [activeRegion, setActiveRegion] = useState<'all' | 'americas' | 'europe' | 'asia'>('all')
  const t = translations[lang].tours
  const r = translations[lang].regions

  const filtered = activeRegion === 'all' ? ALL_TOURS : ALL_TOURS.filter(tour => tour.region === activeRegion)
  const displayed = filtered.slice(0, 6)

  const regionColors: Record<string, string> = {
    americas: 'bg-green-500/20 text-green-300 border-green-500/30',
    europe: 'bg-blue-500/20 text-blue-300 border-blue-500/30',
    asia: 'bg-orange-500/20 text-orange-300 border-orange-500/30',
  }

  return (
    <section id="tours" className="py-20 px-4 md:px-8 bg-background">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block bg-accent/10 text-accent text-xs font-semibold tracking-wider uppercase px-3 py-1 rounded-full mb-3">
            {lang === 'uz' ? 'Premium turlar' : lang === 'ru' ? 'Премиальные туры' : 'Premium Tours'}
          </span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-foreground text-balance">{t.title}</h2>
          <p className="mt-3 text-muted-foreground text-lg max-w-2xl mx-auto text-pretty">{t.subtitle}</p>
        </div>

        {/* Region Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {(['all', 'americas', 'europe', 'asia'] as const).map((region) => (
            <button
              key={region}
              onClick={() => setActiveRegion(region)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all ${
                activeRegion === region
                  ? 'bg-primary text-primary-foreground shadow-lg'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              }`}
            >
              {r[region as keyof typeof r]}
            </button>
          ))}
        </div>

        {/* Tours Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayed.map((tour) => (
            <article
              key={tour.id}
              className="group bg-card rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-border hover:border-accent/30"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={tour.image}
                  alt={`${tour.country} - ${tour.title}`}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-primary/20" />
                {/* Region badge */}
                <div className={`absolute top-3 left-3 text-xs font-semibold px-2.5 py-1 rounded-full border backdrop-blur-sm ${regionColors[tour.region]}`}>
                  {tour.region.charAt(0).toUpperCase() + tour.region.slice(1)}
                </div>
                {/* Tag */}
                <div className="absolute top-3 right-3 bg-accent text-[oklch(0.14_0.03_240)] text-xs font-bold px-2.5 py-1 rounded-full">
                  {tour.tag}
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <div className="flex items-center gap-1.5 text-muted-foreground text-xs mb-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{tour.country}</span>
                    </div>
                    <h3 className="font-semibold text-foreground text-base leading-snug">{tour.title}</h3>
                  </div>
                  <span className="text-lg">{tour.flag}</span>
                </div>

                <div className="flex items-center gap-3 mt-3 mb-4">
                  <div className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{tour.days} {t.days}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs">
                    <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                    <span className="font-semibold text-foreground">{tour.rating}</span>
                    <span className="text-muted-foreground">({tour.reviews})</span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs text-muted-foreground">{t.from}</span>
                    <div className="text-xl font-bold font-serif text-primary">
                      ${tour.price.toLocaleString()}
                    </div>
                  </div>
                  <button className="flex items-center gap-1.5 bg-primary hover:bg-primary/90 text-primary-foreground text-sm font-semibold px-4 py-2 rounded-xl transition-colors">
                    {t.bookNow}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-10">
          <button className="inline-flex items-center gap-2 border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold px-8 py-3 rounded-xl transition-all">
            {t.viewAll}
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  )
}
