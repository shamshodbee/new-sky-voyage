'use client'

import { Bell, Search, Menu, Globe } from 'lucide-react'
import { useState } from 'react'
import { type Language } from '@/lib/i18n'

interface AdminHeaderProps {
  lang: Language
  onLangChange: (l: Language) => void
  onMenuToggle: () => void
  title: string
}

const LANGS: { code: Language; flag: string; label: string }[] = [
  { code: 'en', flag: 'EN', label: 'English' },
  { code: 'uz', flag: 'UZ', label: "O'zbek" },
  { code: 'ru', flag: 'RU', label: 'Русский' },
]

export default function AdminHeader({ lang, onLangChange, onMenuToggle, title }: AdminHeaderProps) {
  const [langOpen, setLangOpen] = useState(false)

  return (
    <header className="h-16 bg-card border-b border-border flex items-center justify-between px-4 md:px-6 flex-shrink-0">
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuToggle}
          className="lg:hidden text-muted-foreground hover:text-foreground"
          aria-label="Toggle sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-semibold text-foreground">{title}</h1>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2 md:gap-3">
        {/* Search */}
        <div className="hidden md:flex items-center gap-2 bg-muted rounded-lg px-3 py-1.5 text-sm text-muted-foreground w-48">
          <Search className="w-4 h-4 flex-shrink-0" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm text-foreground placeholder-muted-foreground w-full"
          />
        </div>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg hover:bg-muted text-muted-foreground hover:text-foreground transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-destructive rounded-full" aria-label="3 notifications" />
        </button>

        {/* Language */}
        <div className="relative">
          <button
            onClick={() => setLangOpen(!langOpen)}
            className="flex items-center gap-1.5 border border-border rounded-lg px-2.5 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
          >
            <Globe className="w-4 h-4" />
            <span className="font-mono text-xs font-semibold">{LANGS.find(l => l.code === lang)?.flag}</span>
          </button>
          {langOpen && (
            <div className="absolute right-0 top-full mt-2 bg-card border border-border rounded-xl shadow-xl overflow-hidden w-36 z-50">
              {LANGS.map(l => (
                <button
                  key={l.code}
                  onClick={() => { onLangChange(l.code); setLangOpen(false) }}
                  className={`w-full text-left px-3 py-2 text-sm hover:bg-muted transition-colors ${
                    lang === l.code ? 'text-primary font-semibold' : 'text-foreground'
                  }`}
                >
                  <span className="font-mono text-xs mr-2 text-muted-foreground">{l.flag}</span>
                  {l.label}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Avatar */}
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-sm font-bold flex-shrink-0">
          A
        </div>
      </div>
    </header>
  )
}
