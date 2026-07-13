'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Globe, Menu, X, Plane } from 'lucide-react'
import { type Language, translations } from '@/lib/i18n'

interface NavbarProps {
  lang: Language
  onLangChange: (lang: Language) => void
}

const LANGS: { code: Language; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: 'EN' },
  { code: 'uz', label: "O'zbekcha", flag: 'UZ' },
  { code: 'ru', label: 'Русский', flag: 'RU' },
]

export default function Navbar({ lang, onLangChange }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const nav = translations[lang].nav

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-[oklch(0.18_0.06_243)] shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
            <Plane className="w-4 h-4 text-[oklch(0.14_0.03_240)]" />
          </div>
          <span className="font-serif font-bold text-xl text-white">SkyVoyage</span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {['flights', 'tours', 'destinations', 'about'].map((key) => (
            <a
              key={key}
              href={`#${key}`}
              className="text-white/80 hover:text-accent text-sm font-medium transition-colors"
            >
              {nav[key as keyof typeof nav]}
            </a>
          ))}
        </nav>

        {/* Right actions */}
        <div className="flex items-center gap-3">
          {/* Language Selector */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1.5 text-white/80 hover:text-accent text-sm font-medium transition-colors px-2 py-1 rounded"
            >
              <Globe className="w-4 h-4" />
              <span>{LANGS.find((l) => l.code === lang)?.flag}</span>
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-2 bg-[oklch(0.18_0.06_243)] border border-white/10 rounded-xl shadow-xl overflow-hidden w-40 z-50">
                {LANGS.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => { onLangChange(l.code); setLangOpen(false) }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-white/10 ${
                      lang === l.code ? 'text-accent font-semibold' : 'text-white/80'
                    }`}
                  >
                    <span className="font-mono text-xs mr-2 opacity-60">{l.flag}</span>
                    {l.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/auth"
            className="hidden md:block text-white/80 hover:text-white text-sm font-medium transition-colors px-3 py-1.5"
          >
            {nav.login}
          </Link>
          <Link
            href="/auth?tab=signup"
            className="hidden md:flex items-center gap-1.5 bg-accent text-[oklch(0.14_0.03_240)] text-sm font-semibold px-4 py-2 rounded-lg hover:opacity-90 transition-opacity"
          >
            {nav.signup}
          </Link>

          {/* Mobile menu button */}
          <button
            className="md:hidden text-white"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[oklch(0.18_0.06_243)] border-t border-white/10 px-4 py-4 flex flex-col gap-4">
          {['flights', 'tours', 'destinations', 'about'].map((key) => (
            <a
              key={key}
              href={`#${key}`}
              onClick={() => setMobileOpen(false)}
              className="text-white/80 hover:text-accent text-sm font-medium"
            >
              {nav[key as keyof typeof nav]}
            </a>
          ))}
          <div className="flex gap-3 pt-2 border-t border-white/10">
            <Link href="/auth" className="flex-1 text-center text-sm text-white/80 py-2">
              {nav.login}
            </Link>
            <Link
              href="/auth?tab=signup"
              className="flex-1 text-center text-sm bg-accent text-[oklch(0.14_0.03_240)] font-semibold py-2 rounded-lg"
            >
              {nav.signup}
            </Link>
          </div>
        </div>
      )}
    </header>
  )
}
