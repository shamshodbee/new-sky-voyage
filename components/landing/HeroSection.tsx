'use client'

import { useState, useRef, useEffect } from 'react'
import { Plane, MapPin, Calendar, Users, ChevronDown, Search, Package, ArrowRight, X } from 'lucide-react'
import { type Language, translations } from '@/lib/i18n'

interface HeroSectionProps {
  lang: Language
}

// 150 ta davlat va ularning poytaxtlari
const COUNTRIES_WITH_CAPITALS: { country: string; capital: string; flag: string }[] = [
  { country: 'Afghanistan', capital: 'Kabul', flag: '🇦🇫' },
  { country: 'Albania', capital: 'Tirana', flag: '🇦🇱' },
  { country: 'Algeria', capital: 'Algiers', flag: '🇩🇿' },
  { country: 'Angola', capital: 'Luanda', flag: '🇦🇴' },
  { country: 'Argentina', capital: 'Buenos Aires', flag: '🇦🇷' },
  { country: 'Armenia', capital: 'Yerevan', flag: '🇦🇲' },
  { country: 'Australia', capital: 'Canberra', flag: '🇦🇺' },
  { country: 'Austria', capital: 'Vienna', flag: '🇦🇹' },
  { country: 'Azerbaijan', capital: 'Baku', flag: '🇦🇿' },
  { country: 'Bahrain', capital: 'Manama', flag: '🇧🇭' },
  { country: 'Bangladesh', capital: 'Dhaka', flag: '🇧🇩' },
  { country: 'Belarus', capital: 'Minsk', flag: '🇧🇾' },
  { country: 'Belgium', capital: 'Brussels', flag: '🇧🇪' },
  { country: 'Bolivia', capital: 'Sucre', flag: '🇧🇴' },
  { country: 'Bosnia & Herzegovina', capital: 'Sarajevo', flag: '🇧🇦' },
  { country: 'Brazil', capital: 'Brasília', flag: '🇧🇷' },
  { country: 'Bulgaria', capital: 'Sofia', flag: '🇧🇬' },
  { country: 'Cambodia', capital: 'Phnom Penh', flag: '🇰🇭' },
  { country: 'Cameroon', capital: 'Yaoundé', flag: '🇨🇲' },
  { country: 'Canada', capital: 'Ottawa', flag: '🇨🇦' },
  { country: 'Chile', capital: 'Santiago', flag: '🇨🇱' },
  { country: 'China', capital: 'Beijing', flag: '🇨🇳' },
  { country: 'Colombia', capital: 'Bogotá', flag: '🇨🇴' },
  { country: 'Croatia', capital: 'Zagreb', flag: '🇭🇷' },
  { country: 'Cuba', capital: 'Havana', flag: '🇨🇺' },
  { country: 'Cyprus', capital: 'Nicosia', flag: '🇨🇾' },
  { country: 'Czech Republic', capital: 'Prague', flag: '🇨🇿' },
  { country: 'Denmark', capital: 'Copenhagen', flag: '🇩🇰' },
  { country: 'Dominican Republic', capital: 'Santo Domingo', flag: '🇩🇴' },
  { country: 'Ecuador', capital: 'Quito', flag: '🇪🇨' },
  { country: 'Egypt', capital: 'Cairo', flag: '🇪🇬' },
  { country: 'Estonia', capital: 'Tallinn', flag: '🇪🇪' },
  { country: 'Ethiopia', capital: 'Addis Ababa', flag: '🇪🇹' },
  { country: 'Finland', capital: 'Helsinki', flag: '🇫🇮' },
  { country: 'France', capital: 'Paris', flag: '🇫🇷' },
  { country: 'Georgia', capital: 'Tbilisi', flag: '🇬🇪' },
  { country: 'Germany', capital: 'Berlin', flag: '🇩🇪' },
  { country: 'Ghana', capital: 'Accra', flag: '🇬🇭' },
  { country: 'Greece', capital: 'Athens', flag: '🇬🇷' },
  { country: 'Guatemala', capital: 'Guatemala City', flag: '🇬🇹' },
  { country: 'Honduras', capital: 'Tegucigalpa', flag: '🇭🇳' },
  { country: 'Hungary', capital: 'Budapest', flag: '🇭🇺' },
  { country: 'Iceland', capital: 'Reykjavik', flag: '🇮🇸' },
  { country: 'India', capital: 'New Delhi', flag: '🇮🇳' },
  { country: 'Indonesia', capital: 'Jakarta', flag: '🇮🇩' },
  { country: 'Iran', capital: 'Tehran', flag: '🇮🇷' },
  { country: 'Iraq', capital: 'Baghdad', flag: '🇮🇶' },
  { country: 'Ireland', capital: 'Dublin', flag: '🇮🇪' },
  { country: 'Israel', capital: 'Jerusalem', flag: '🇮🇱' },
  { country: 'Italy', capital: 'Rome', flag: '🇮🇹' },
  { country: 'Jamaica', capital: 'Kingston', flag: '🇯🇲' },
  { country: 'Japan', capital: 'Tokyo', flag: '🇯🇵' },
  { country: 'Jordan', capital: 'Amman', flag: '🇯🇴' },
  { country: 'Kazakhstan', capital: 'Astana', flag: '🇰🇿' },
  { country: 'Kenya', capital: 'Nairobi', flag: '🇰🇪' },
  { country: 'Kuwait', capital: 'Kuwait City', flag: '🇰🇼' },
  { country: 'Kyrgyzstan', capital: 'Bishkek', flag: '🇰🇬' },
  { country: 'Laos', capital: 'Vientiane', flag: '🇱🇦' },
  { country: 'Latvia', capital: 'Riga', flag: '🇱🇻' },
  { country: 'Lebanon', capital: 'Beirut', flag: '🇱🇧' },
  { country: 'Libya', capital: 'Tripoli', flag: '🇱🇾' },
  { country: 'Lithuania', capital: 'Vilnius', flag: '🇱🇹' },
  { country: 'Luxembourg', capital: 'Luxembourg City', flag: '🇱🇺' },
  { country: 'Malaysia', capital: 'Kuala Lumpur', flag: '🇲🇾' },
  { country: 'Maldives', capital: 'Malé', flag: '🇲🇻' },
  { country: 'Malta', capital: 'Valletta', flag: '🇲🇹' },
  { country: 'Mexico', capital: 'Mexico City', flag: '🇲🇽' },
  { country: 'Moldova', capital: 'Chișinău', flag: '🇲🇩' },
  { country: 'Mongolia', capital: 'Ulaanbaatar', flag: '🇲🇳' },
  { country: 'Montenegro', capital: 'Podgorica', flag: '🇲🇪' },
  { country: 'Morocco', capital: 'Rabat', flag: '🇲🇦' },
  { country: 'Mozambique', capital: 'Maputo', flag: '🇲🇿' },
  { country: 'Myanmar', capital: 'Naypyidaw', flag: '🇲🇲' },
  { country: 'Nepal', capital: 'Kathmandu', flag: '🇳🇵' },
  { country: 'Netherlands', capital: 'Amsterdam', flag: '🇳🇱' },
  { country: 'New Zealand', capital: 'Wellington', flag: '🇳🇿' },
  { country: 'Nicaragua', capital: 'Managua', flag: '🇳🪄' },
  { country: 'Nigeria', capital: 'Abuja', flag: '🇳🇬' },
  { country: 'North Korea', capital: 'Pyongyang', flag: '🇰🇵' },
  { country: 'North Macedonia', capital: 'Skopje', flag: '🇲🇰' },
  { country: 'Norway', capital: 'Oslo', flag: '🇳🇴' },
  { country: 'Oman', capital: 'Muscat', flag: '🇴🇲' },
  { country: 'Pakistan', capital: 'Islamabad', flag: '🇵🇰' },
  { country: 'Palestine', capital: 'Ramallah', flag: '🇵🇸' },
  { country: 'Panama', capital: 'Panama City', flag: '🇵🇦' },
  { country: 'Paraguay', capital: 'Asunción', flag: '🇵🇾' },
  { country: 'Peru', capital: 'Lima', flag: '🇵🇪' },
  { country: 'Philippines', capital: 'Manila', flag: '🇵🇭' },
  { country: 'Poland', capital: 'Warsaw', flag: '🇵🇱' },
  { country: 'Portugal', capital: 'Lisbon', flag: '🇵🇹' },
  { country: 'Qatar', capital: 'Doha', flag: '🇶🇦' },
  { country: 'Romania', capital: 'Bucharest', flag: '🇷🇴' },
  { country: 'Russia', capital: 'Moscow', flag: '🇷🇺' },
  { country: 'Saudi Arabia', capital: 'Riyadh', flag: '🇸🇦' },
  { country: 'Senegal', capital: 'Dakar', flag: '🇸🇳' },
  { country: 'Serbia', capital: 'Belgrade', flag: '🇷🇸' },
  { country: 'Singapore', capital: 'Singapore', flag: '🇸🇬' },
  { country: 'Slovakia', capital: 'Bratislava', flag: '🇸🇰' },
  { country: 'Slovenia', capital: 'Ljubljana', flag: '🇸🇮' },
  { country: 'Somalia', capital: 'Mogadishu', flag: '🇸🇴' },
  { country: 'South Africa', capital: 'Pretoria', flag: '🇿🇦' },
  { country: 'South Korea', capital: 'Seoul', flag: '🇰🇷' },
  { country: 'Spain', capital: 'Madrid', flag: '🇪🇸' },
  { country: 'Sri Lanka', capital: 'Sri Jayawardenepura Kotte', flag: '🇱🇰' },
  { country: 'Sudan', capital: 'Khartoum', flag: '🇸🇩' },
  { country: 'Sweden', capital: 'Stockholm', flag: '🇸🇪' },
  { country: 'Switzerland', capital: 'Bern', flag: '🇨🇭' },
  { country: 'Syria', capital: 'Damascus', flag: '🇸🇾' },
  { country: 'Taiwan', capital: 'Taipei', flag: '🇹🇼' },
  { country: 'Tajikistan', capital: 'Dushanbe', flag: '🇹🇯' },
  { country: 'Tanzania', capital: 'Dodoma', flag: '🇹🇿' },
  { country: 'Thailand', capital: 'Bangkok', flag: '🇹🇭' },
  { country: 'Tunisia', capital: 'Tunis', flag: '🇹🇳' },
  { country: 'Turkey', capital: 'Ankara', flag: '🇹🇷' },
  { country: 'Turkmenistan', capital: 'Ashgabat', flag: '🇹🇲' },
  { country: 'Uganda', capital: 'Kampala', flag: '🇺🇬' },
  { country: 'Ukraine', capital: 'Kyiv', flag: '🇺🇦' },
  { country: 'United Arab Emirates', capital: 'Abu Dhabi', flag: '🇦🇪' },
  { country: 'United Kingdom', capital: 'London', flag: '🇬🇧' },
  { country: 'United States', capital: 'Washington D.C.', flag: '🇺🇸' },
  { country: 'Uruguay', capital: 'Montevideo', flag: '🇺🇾' },
  { country: 'Uzbekistan', capital: 'Tashkent', flag: '🇺🇿' },
  { country: 'Venezuela', capital: 'Caracas', flag: '🇻🇪' },
  { country: 'Vietnam', capital: 'Hanoi', flag: '🇻🇳' },
  { country: 'Yemen', capital: 'Sanaa', flag: '🇾🇪' },
  { country: 'Zambia', capital: 'Lusaka', flag: '🇿🇲' },
  { country: 'Zimbabwe', capital: 'Harare', flag: '🇿🇼' },
  // Qo'shimcha davlatlar
  { country: 'Alaska (USA)', capital: 'Juneau', flag: '🇺🇸' },
  { country: 'Andorra', capital: 'Andorra la Vella', flag: '🇦🇩' },
  { country: 'Bahamas', capital: 'Nassau', flag: '🇧🇸' },
  { country: 'Barbados', capital: 'Bridgetown', flag: '🇧🇧' },
  { country: 'Belize', capital: 'Belmopan', flag: '🇧🇿' },
  { country: 'Benin', capital: 'Porto-Novo', flag: '🇧🇯' },
  { country: 'Bhutan', capital: 'Thimphu', flag: '🇧🇹' },
  { country: 'Botswana', capital: 'Gaborone', flag: '🇧🇼' },
  { country: 'Brunei', capital: 'Bandar Seri Begawan', flag: '🇧🇳' },
  { country: 'Burkina Faso', capital: 'Ouagadougou', flag: '🇧🇫' },
  { country: 'Cape Verde', capital: 'Praia', flag: '🇨🇻' },
  { country: 'Chad', capital: "N'Djamena", flag: '🇹🇩' },
  { country: 'Comoros', capital: 'Moroni', flag: '🇰🇲' },
  { country: 'Congo', capital: 'Brazzaville', flag: '🇨🇬' },
  { country: 'Costa Rica', capital: 'San José', flag: '🇨🇷' },
  { country: 'Côte d\'Ivoire', capital: 'Yamoussoukro', flag: '🇨🇮' },
  { country: 'Djibouti', capital: 'Djibouti City', flag: '🇩🇯' },
  { country: 'East Timor', capital: 'Dili', flag: '🇹🇱' },
  { country: 'El Salvador', capital: 'San Salvador', flag: '🇸🇻' },
  { country: 'Eritrea', capital: 'Asmara', flag: '🇪🇷' },
  { country: 'Fiji', capital: 'Suva', flag: '🇫🇯' },
  { country: 'Gabon', capital: 'Libreville', flag: '🇬🇦' },
  { country: 'Gambia', capital: 'Banjul', flag: '🇬🇲' },
  { country: 'Guinea', capital: 'Conakry', flag: '🇬🇳' },
  { country: 'Haiti', capital: 'Port-au-Prince', flag: '🇭🇹' },
  { country: 'Kosovo', capital: 'Pristina', flag: '🇽🇰' },
  { country: 'Lesotho', capital: 'Maseru', flag: '🇱🇸' },
  { country: 'Liberia', capital: 'Monrovia', flag: '🇱🇷' },
  { country: 'Liechtenstein', capital: 'Vaduz', flag: '🇱🇮' },
  { country: 'Madagascar', capital: 'Antananarivo', flag: '🇲🇬' },
  { country: 'Malawi', capital: 'Lilongwe', flag: '🇲🇼' },
  { country: 'Mali', capital: 'Bamako', flag: '🇲🇱' },
  { country: 'Mauritania', capital: 'Nouakchott', flag: '🇲🇷' },
  { country: 'Mauritius', capital: 'Port Louis', flag: '🇲🇺' },
  { country: 'Monaco', capital: 'Monaco', flag: '🇲🇨' },
  { country: 'Namibia', capital: 'Windhoek', flag: '🇳🇦' },
  { country: 'Papua New Guinea', capital: 'Port Moresby', flag: '🇵🇬' },
  { country: 'Rwanda', capital: 'Kigali', flag: '🇷🇼' },
  { country: 'San Marino', capital: 'San Marino City', flag: '🇸🇲' },
  { country: 'Sierra Leone', capital: 'Freetown', flag: '🇸🇱' },
  { country: 'Togo', capital: 'Lomé', flag: '🇹🇬' },
  { country: 'Trinidad & Tobago', capital: 'Port of Spain', flag: '🇹🇹' },
]

const TOUR_DESTINATIONS = [
  'Argentina — Patagonia', 'Mexico — Cancun', 'Brazil — Rio de Janeiro',
  'Chile — Torres del Paine', 'Canada — Banff', 'Alaska — Denali National Park',
  'France — Paris', 'Portugal — Lisbon', 'Spain — Barcelona', 'Italy — Amalfi Coast',
  'Turkey — Cappadocia', 'Germany — Bavaria', 'UK — London', 'Belgium — Bruges',
  'Norway — Fjords', 'Japan — Kyoto', 'Thailand — Phuket', 'Indonesia — Bali',
  'Maldives — Male Atoll', 'Vietnam — Ha Long Bay', 'India — Rajasthan',
  'China — Great Wall', 'South Korea — Seoul', 'Singapore — Marina Bay',
  'Malaysia — Kuala Lumpur', 'Nepal — Everest Base Camp', 'Jordan — Petra',
  'UAE — Dubai', 'Morocco — Marrakech', 'South Africa — Cape Town',
]

// Dropdown komponenti
function CountryDropdown({
  label,
  value,
  onChange,
  placeholder,
  disabled,
  disabledText,
}: {
  label: string
  value: string
  onChange: (country: string, capital: string) => void
  placeholder: string
  disabled?: boolean
  disabledText?: string
}) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const filtered = COUNTRIES_WITH_CAPITALS.filter(
    (c) =>
      c.country.toLowerCase().includes(query.toLowerCase()) ||
      c.capital.toLowerCase().includes(query.toLowerCase())
  )

  function handleSelect(country: string, capital: string) {
    onChange(country, capital)
    setQuery('')
    setOpen(false)
  }

  function handleOpen() {
    if (disabled) return
    setOpen(true)
    setTimeout(() => inputRef.current?.focus(), 50)
  }

  return (
    <div ref={containerRef} className="relative">
      <label className="block text-white/60 text-xs mb-1.5 font-medium">{label}</label>
      <button
        type="button"
        onClick={handleOpen}
        disabled={disabled}
        className={`w-full flex items-center gap-2 bg-white/10 border rounded-xl pl-9 pr-3 py-3 text-sm transition-colors text-left ${
          disabled
            ? 'border-white/10 opacity-50 cursor-not-allowed text-white/30'
            : value
            ? 'border-accent/40 text-white hover:border-accent/70'
            : 'border-white/20 text-white/40 hover:border-white/40'
        }`}
      >
        <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent" />
        <span className="truncate flex-1">
          {disabled && disabledText ? disabledText : value || placeholder}
        </span>
        {value && !disabled && (
          <X
            className="w-3.5 h-3.5 text-white/40 hover:text-white shrink-0"
            onClick={(e) => {
              e.stopPropagation()
              onChange('', '')
              setQuery('')
            }}
          />
        )}
        <ChevronDown className={`w-4 h-4 text-white/40 shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-1.5 bg-[oklch(0.14_0.05_243)] border border-white/15 rounded-xl shadow-2xl z-50 w-72 overflow-hidden">
          {/* Search input */}
          <div className="p-2 border-b border-white/10">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/40" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search country or capital..."
                className="w-full bg-white/10 rounded-lg pl-8 pr-3 py-2 text-white text-xs placeholder-white/30 focus:outline-none focus:ring-1 focus:ring-accent/50"
              />
            </div>
          </div>
          {/* List */}
          <div className="max-h-52 overflow-y-auto">
            {filtered.length === 0 ? (
              <div className="px-4 py-6 text-center text-white/40 text-xs">No results found</div>
            ) : (
              filtered.map((c) => (
                <button
                  key={c.country}
                  type="button"
                  onMouseDown={() => handleSelect(c.country, c.capital)}
                  className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-white/10 transition-colors group"
                >
                  <span className="text-base shrink-0">{c.flag}</span>
                  <div className="min-w-0">
                    <div className="text-white text-xs font-medium truncate group-hover:text-accent transition-colors">
                      {c.country}
                    </div>
                    <div className="text-white/40 text-[10px] truncate">{c.capital}</div>
                  </div>
                </button>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default function HeroSection({ lang }: HeroSectionProps) {
  const [activeTab, setActiveTab] = useState<'flights' | 'tours'>('flights')
  const [tripType, setTripType] = useState<'round' | 'one-way'>('round')
  const [flightClass, setFlightClass] = useState('economy')
  const [passengers, setPassengers] = useState(1)
  const [fromCountry, setFromCountry] = useState('')
  const [toCountry, setToCountry] = useState('')
  const [toCapital, setToCapital] = useState('')
  const [departDate, setDepartDate] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [tourDest, setTourDest] = useState('')
  const [tourDestOpen, setTourDestOpen] = useState(false)
  const [tourDuration, setTourDuration] = useState('')
  const [tourType, setTourType] = useState('')
  const [tourStartDate, setTourStartDate] = useState('')
  const [showResults, setShowResults] = useState(false)

  const s = translations[lang].search
  const h = translations[lang].hero

  function handleFromChange(country: string, capital: string) {
    setFromCountry(country)
    // "To" ga avtomatik poytaxt qo'yish, agar "To" bo'sh bo'lsa
    if (country && !toCountry) {
      // "To"ga poytaxtni qo'y, lekin "From" bilan bir xil bo'lmasin
      setToCapital(capital)
    }
  }

  function handleToChange(country: string, capital: string) {
    setToCountry(country)
    setToCapital(capital)
  }

  function handleSearch() {
    setShowResults(true)
    setTimeout(() => {
      const section = document.getElementById('tours')
      if (section) section.scrollIntoView({ behavior: 'smooth' })
      setShowResults(false)
    }, 800)
  }

  // "To" field uchun — fromdan tanlangan davlatning poytaxtini ko'rsatish
  const toDisplayValue = toCountry
    ? `${toCountry}`
    : toCapital
    ? `${toCapital} (auto)`
    : ''

  return (
    <section
      id="flights"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url('/images/hero-travel.png')" }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-[oklch(0.14_0.03_240)]/70" aria-hidden="true" />

      {/* Animated particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {[...Array(6)].map((_, i) => (
          <div
            key={i}
            className="absolute rounded-full bg-accent/10 animate-pulse"
            style={{
              width: `${80 + i * 40}px`,
              height: `${80 + i * 40}px`,
              top: `${10 + i * 15}%`,
              left: `${5 + i * 16}%`,
              animationDelay: `${i * 0.7}s`,
              animationDuration: `${3 + i}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 w-full max-w-5xl mx-auto px-4 md:px-8 pt-24 pb-16 flex flex-col items-center gap-8">
        {/* Badge */}
        <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5">
          <div className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <span className="text-white/90 text-xs font-medium">{h.badge}</span>
        </div>

        {/* Title */}
        <div className="text-center">
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white leading-tight text-balance">
            {h.title}{' '}
            <span className="text-accent">{h.titleAccent}</span>
          </h1>
          <p className="mt-4 text-white/70 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed text-pretty">
            {h.subtitle}
          </p>
        </div>

        {/* Search Widget */}
        <div className="w-full bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl overflow-visible shadow-2xl">
          {/* Tabs */}
          <div className="flex rounded-t-2xl overflow-hidden">
            <button
              type="button"
              onClick={() => setActiveTab('flights')}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-semibold transition-colors ${
                activeTab === 'flights'
                  ? 'bg-accent text-[oklch(0.14_0.03_240)]'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              <Plane className="w-4 h-4" />
              {h.searchFlights}
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('tours')}
              className={`flex items-center gap-2 px-6 py-4 text-sm font-semibold transition-colors ${
                activeTab === 'tours'
                  ? 'bg-accent text-[oklch(0.14_0.03_240)]'
                  : 'text-white/70 hover:text-white hover:bg-white/5'
              }`}
            >
              <Package className="w-4 h-4" />
              {h.searchTours}
            </button>
          </div>

          <div className="p-4 md:p-6">
            {activeTab === 'flights' ? (
              <>
                {/* Trip type */}
                <div className="flex items-center gap-3 mb-4 flex-wrap">
                  {(['round', 'one-way'] as const).map((type) => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setTripType(type)}
                      className={`text-xs font-medium px-4 py-1.5 rounded-full transition-all border ${
                        tripType === type
                          ? 'bg-accent text-[oklch(0.14_0.03_240)] border-accent'
                          : 'text-white/60 border-white/20 hover:border-white/40 hover:text-white'
                      }`}
                    >
                      {type === 'round'
                        ? lang === 'uz' ? 'Tur-retur' : lang === 'ru' ? 'Туда-обратно' : 'Round Trip'
                        : lang === 'uz' ? 'Bir tomonlama' : lang === 'ru' ? 'В одну сторону' : 'One Way'}
                    </button>
                  ))}
                  <div className="ml-auto flex items-center gap-2">
                    <span className="text-white/50 text-xs">
                      {lang === 'uz' ? 'Sinf:' : lang === 'ru' ? 'Класс:' : 'Class:'}
                    </span>
                    <div className="relative">
                      <select
                        value={flightClass}
                        onChange={(e) => setFlightClass(e.target.value)}
                        className="bg-white/10 border border-white/20 rounded-lg px-3 py-1.5 text-white text-xs focus:outline-none focus:border-accent/60 appearance-none pr-7 cursor-pointer"
                      >
                        <option value="economy" className="bg-[oklch(0.18_0.06_243)]">
                          {s.economy}
                        </option>
                        <option value="business" className="bg-[oklch(0.18_0.06_243)]">
                          {s.business}
                        </option>
                        <option value="first" className="bg-[oklch(0.18_0.06_243)]">
                          {s.first}
                        </option>
                      </select>
                      <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3 h-3 text-white/40 pointer-events-none" />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* From — 150 davlat */}
                  <div className="relative">
                    <CountryDropdown
                      label={s.from}
                      value={fromCountry}
                      onChange={handleFromChange}
                      placeholder={
                        lang === 'uz' ? 'Davlat tanlang...' : lang === 'ru' ? 'Выберите страну...' : 'Select country...'
                      }
                    />
                  </div>

                  {/* To — avtomatik poytaxt */}
                  <div className="relative">
                    <label className="block text-white/60 text-xs mb-1.5 font-medium">{s.to}</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent z-10" />
                      {/* Agar fromCountry tanlangan bo'lsa — poytaxtni ko'rsatuvchi info box */}
                      {toCapital && !toCountry ? (
                        <div className="w-full flex items-center gap-2 bg-accent/10 border border-accent/40 rounded-xl pl-9 pr-3 py-3 text-sm">
                          <div className="flex-1 min-w-0">
                            <div className="text-accent text-xs font-semibold truncate">
                              {toCapital}
                            </div>
                            <div className="text-white/40 text-[10px]">
                              {lang === 'uz'
                                ? 'Avtomatik tanlangan poytaxt'
                                : lang === 'ru'
                                ? 'Столица выбрана автоматически'
                                : 'Auto-selected capital city'}
                            </div>
                          </div>
                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => setToCapital('')}
                              className="text-white/30 hover:text-white/60 transition-colors"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ) : (
                        <CountryDropdown
                          label=""
                          value={toCountry}
                          onChange={handleToChange}
                          placeholder={
                            lang === 'uz'
                              ? 'Davlat tanlang...'
                              : lang === 'ru'
                              ? 'Выберите страну...'
                              : 'Select destination...'
                          }
                        />
                      )}
                    </div>
                  </div>

                  {/* Departure date */}
                  <div>
                    <label className="block text-white/60 text-xs mb-1.5 font-medium">
                      {lang === 'uz' ? 'Jo\'natiish sanasi' : lang === 'ru' ? 'Дата вылета' : 'Departure Date'}
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent pointer-events-none" />
                      <input
                        type="date"
                        value={departDate}
                        onChange={(e) => setDepartDate(e.target.value)}
                        min={new Date().toISOString().split('T')[0]}
                        className="w-full bg-white/10 border border-white/20 rounded-xl pl-9 pr-3 py-3 text-white text-sm focus:outline-none focus:border-accent/60 [color-scheme:dark] cursor-pointer hover:border-white/40 transition-colors"
                      />
                    </div>
                  </div>

                  {/* Return date + Passengers */}
                  <div className="grid grid-cols-2 gap-3">
                    {/* Return date (only for round trip) */}
                    <div>
                      <label className="block text-white/60 text-xs mb-1.5 font-medium">
                        {lang === 'uz' ? 'Qaytish sanasi' : lang === 'ru' ? 'Дата возврата' : 'Return Date'}
                      </label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent pointer-events-none" />
                        <input
                          type="date"
                          value={returnDate}
                          onChange={(e) => setReturnDate(e.target.value)}
                          min={departDate || new Date().toISOString().split('T')[0]}
                          disabled={tripType === 'one-way'}
                          className={`w-full bg-white/10 border border-white/20 rounded-xl pl-9 pr-2 py-3 text-white text-sm focus:outline-none focus:border-accent/60 [color-scheme:dark] transition-colors ${
                            tripType === 'one-way'
                              ? 'opacity-40 cursor-not-allowed'
                              : 'cursor-pointer hover:border-white/40'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Passengers */}
                    <div>
                      <label className="block text-white/60 text-xs mb-1.5 font-medium">
                        {s.passengers}
                      </label>
                      <div className="relative flex items-center bg-white/10 border border-white/20 rounded-xl overflow-hidden hover:border-white/40 transition-colors">
                        <button
                          type="button"
                          onClick={() => setPassengers((p) => Math.max(1, p - 1))}
                          className="px-3 py-3 text-white/60 hover:text-white hover:bg-white/10 transition-colors text-lg leading-none"
                        >
                          −
                        </button>
                        <div className="flex-1 text-center text-white font-semibold text-sm select-none">
                          {passengers}
                        </div>
                        <button
                          type="button"
                          onClick={() => setPassengers((p) => Math.min(9, p + 1))}
                          className="px-3 py-3 text-white/60 hover:text-white hover:bg-white/10 transition-colors text-lg leading-none"
                        >
                          +
                        </button>
                        <Users className="absolute left-1/2 -translate-x-[200%] top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-accent pointer-events-none hidden" />
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              /* Tour Search */
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Tour Destination */}
                <div className="relative md:col-span-2">
                  <label className="block text-white/60 text-xs mb-1.5 font-medium">{s.destination}</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent z-10" />
                    <input
                      type="text"
                      placeholder="Argentina — Patagonia"
                      value={tourDest}
                      onChange={(e) => { setTourDest(e.target.value); setTourDestOpen(true) }}
                      onFocus={() => setTourDestOpen(true)}
                      onBlur={() => setTimeout(() => setTourDestOpen(false), 200)}
                      className="w-full bg-white/10 border border-white/20 rounded-xl pl-9 pr-3 py-3 text-white placeholder-white/40 text-sm focus:outline-none focus:border-accent/60 hover:border-white/40 transition-colors"
                    />
                    {tourDest && (
                      <button
                        type="button"
                        onClick={() => setTourDest('')}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                    {tourDestOpen && (
                      <div className="absolute left-0 top-full mt-1.5 bg-[oklch(0.14_0.05_243)] border border-white/15 rounded-xl shadow-2xl z-50 w-full max-h-52 overflow-y-auto">
                        {TOUR_DESTINATIONS.filter((d) =>
                          d.toLowerCase().includes(tourDest.toLowerCase())
                        ).map((d) => (
                          <button
                            key={d}
                            type="button"
                            onMouseDown={() => { setTourDest(d); setTourDestOpen(false) }}
                            className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-white/80 hover:bg-white/10 hover:text-white text-left transition-colors"
                          >
                            <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                            {d}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Start Date */}
                <div>
                  <label className="block text-white/60 text-xs mb-1.5 font-medium">
                    {lang === 'uz' ? 'Boshlanish sanasi' : lang === 'ru' ? 'Дата начала' : 'Start Date'}
                  </label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-accent pointer-events-none" />
                    <input
                      type="date"
                      value={tourStartDate}
                      onChange={(e) => setTourStartDate(e.target.value)}
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full bg-white/10 border border-white/20 rounded-xl pl-9 pr-3 py-3 text-white text-sm focus:outline-none focus:border-accent/60 [color-scheme:dark] cursor-pointer hover:border-white/40 transition-colors"
                    />
                  </div>
                </div>

                {/* Duration */}
                <div>
                  <label className="block text-white/60 text-xs mb-1.5 font-medium">{s.duration}</label>
                  <div className="relative">
                    <select
                      value={tourDuration}
                      onChange={(e) => setTourDuration(e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-3 text-white text-sm focus:outline-none focus:border-accent/60 appearance-none cursor-pointer hover:border-white/40 transition-colors"
                    >
                      <option value="" className="bg-[oklch(0.18_0.06_243)]">
                        {lang === 'uz' ? 'Davomiylik...' : lang === 'ru' ? 'Продолжительность...' : 'Any duration'}
                      </option>
                      <option value="3-5" className="bg-[oklch(0.18_0.06_243)]">3–5 days</option>
                      <option value="7-10" className="bg-[oklch(0.18_0.06_243)]">7–10 days</option>
                      <option value="14" className="bg-[oklch(0.18_0.06_243)]">14 days</option>
                      <option value="21" className="bg-[oklch(0.18_0.06_243)]">21+ days</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
                  </div>
                </div>

                {/* Tour Type */}
                <div>
                  <label className="block text-white/60 text-xs mb-1.5 font-medium">{s.type}</label>
                  <div className="relative">
                    <select
                      value={tourType}
                      onChange={(e) => setTourType(e.target.value)}
                      className="w-full bg-white/10 border border-white/20 rounded-xl px-3 py-3 text-white text-sm focus:outline-none focus:border-accent/60 appearance-none cursor-pointer hover:border-white/40 transition-colors"
                    >
                      <option value="" className="bg-[oklch(0.18_0.06_243)]">{s.all}</option>
                      <option value="adventure" className="bg-[oklch(0.18_0.06_243)]">{s.adventure}</option>
                      <option value="cultural" className="bg-[oklch(0.18_0.06_243)]">{s.cultural}</option>
                      <option value="beach" className="bg-[oklch(0.18_0.06_243)]">{s.beach}</option>
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 pointer-events-none" />
                  </div>
                </div>

                {/* Passengers for Tour */}
                <div>
                  <label className="block text-white/60 text-xs mb-1.5 font-medium">{s.passengers}</label>
                  <div className="relative flex items-center bg-white/10 border border-white/20 rounded-xl overflow-hidden hover:border-white/40 transition-colors">
                    <button
                      type="button"
                      onClick={() => setPassengers((p) => Math.max(1, p - 1))}
                      className="px-4 py-3 text-white/60 hover:text-white hover:bg-white/10 transition-colors text-lg leading-none font-bold"
                    >
                      −
                    </button>
                    <div className="flex-1 text-center text-white font-semibold text-sm select-none">
                      {passengers} {lang === 'uz' ? 'kishi' : lang === 'ru' ? 'чел.' : 'pax'}
                    </div>
                    <button
                      type="button"
                      onClick={() => setPassengers((p) => Math.min(20, p + 1))}
                      className="px-4 py-3 text-white/60 hover:text-white hover:bg-white/10 transition-colors text-lg leading-none font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>
            )}

            {/* Search Button */}
            <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={handleSearch}
                className={`flex-1 sm:flex-none sm:px-12 bg-accent hover:opacity-90 active:scale-95 text-[oklch(0.14_0.03_240)] font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 transition-all text-sm shadow-lg shadow-accent/20 ${
                  showResults ? 'opacity-75 pointer-events-none' : ''
                }`}
              >
                {showResults ? (
                  <>
                    <div className="w-4 h-4 border-2 border-[oklch(0.14_0.03_240)]/30 border-t-[oklch(0.14_0.03_240)] rounded-full animate-spin" />
                    {lang === 'uz' ? 'Qidirilmoqda...' : lang === 'ru' ? 'Поиск...' : 'Searching...'}
                  </>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    {s.search}
                  </>
                )}
              </button>
              <a
                href="#tours"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-white/20 text-white/70 hover:text-white hover:border-white/40 transition-colors text-sm font-medium"
              >
                {lang === 'uz' ? 'Barcha turlar' : lang === 'ru' ? 'Все туры' : 'Browse All Tours'}
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-8 mt-4">
          {[
            { value: '2M+', label: lang === 'uz' ? 'Sayyohlar' : lang === 'ru' ? 'Путешественников' : 'Travelers' },
            { value: '150+', label: lang === 'uz' ? 'Manzillar' : lang === 'ru' ? "Направлений" : 'Destinations' },
            { value: '98%', label: lang === 'uz' ? 'Mamnunlik' : lang === 'ru' ? 'Довольны' : 'Satisfaction' },
            { value: '24/7', label: lang === 'uz' ? 'Yordam' : lang === 'ru' ? 'Поддержка' : 'Support' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-2xl font-bold font-serif text-accent">{stat.value}</div>
              <div className="text-white/60 text-xs mt-0.5">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
