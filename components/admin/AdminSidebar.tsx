'use client'

import Link from 'next/link'
import {
  LayoutDashboard, Ticket, Package, Users, MapPin,
  BarChart3, Settings, Globe, Plane, ChevronRight, X
} from 'lucide-react'
import { type Language } from '@/lib/i18n'

interface AdminSidebarProps {
  activeSection: string
  onSectionChange: (s: string) => void
  lang: Language
  mobileOpen: boolean
  onClose: () => void
}

const sidebarCopy = {
  en: { dashboard: 'Dashboard', bookings: 'Bookings', flights: 'Flights', tours: 'Tour Packages', users: 'User Management', destinations: 'Destinations', reports: 'Financial Reports', settings: 'Settings', multilang: 'Language Settings' },
  uz: { dashboard: 'Boshqaruv paneli', bookings: 'Bronlar', flights: 'Aviachiptalar', tours: 'Tur Paketlar', users: 'Foydalanuvchilar', destinations: 'Manzillar', reports: 'Moliyaviy Hisobotlar', settings: 'Sozlamalar', multilang: 'Til Sozlamalari' },
  ru: { dashboard: 'Панель управления', bookings: 'Бронирования', flights: 'Авиабилеты', tours: 'Туры', users: 'Пользователи', destinations: 'Направления', reports: 'Финансовые отчёты', settings: 'Настройки', multilang: 'Настройки языка' },
}

const NAV_GROUPS = [
  {
    label: 'Main',
    items: [
      { id: 'dashboard', icon: LayoutDashboard },
      { id: 'bookings', icon: Ticket },
      { id: 'flights', icon: Plane },
      { id: 'tours', icon: Package },
    ],
  },
  {
    label: 'Management',
    items: [
      { id: 'users', icon: Users },
      { id: 'destinations', icon: MapPin },
      { id: 'reports', icon: BarChart3 },
    ],
  },
  {
    label: 'Config',
    items: [
      { id: 'multilang', icon: Globe },
      { id: 'settings', icon: Settings },
    ],
  },
]

export default function AdminSidebar({ activeSection, onSectionChange, lang, mobileOpen, onClose }: AdminSidebarProps) {
  const c = sidebarCopy[lang]

  return (
    <>
      {/* Overlay for mobile */}
      {mobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`
          fixed top-0 left-0 h-full w-64 bg-sidebar border-r border-sidebar-border z-50
          flex flex-col transition-transform duration-300
          lg:relative lg:translate-x-0 lg:flex
          ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-5 border-b border-sidebar-border">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sidebar-primary flex items-center justify-center">
              <Plane className="w-4 h-4 text-sidebar-primary-foreground" />
            </div>
            <span className="font-serif font-bold text-base text-sidebar-foreground">SkyVoyage</span>
          </Link>
          <button onClick={onClose} className="lg:hidden text-sidebar-foreground/60 hover:text-sidebar-foreground">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Admin badge */}
        <div className="px-5 py-3 border-b border-sidebar-border">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-sidebar-primary/20 flex items-center justify-center text-sidebar-primary text-sm font-bold">
              A
            </div>
            <div>
              <p className="text-sidebar-foreground text-sm font-medium">Admin Panel</p>
              <p className="text-sidebar-foreground/50 text-xs">admin@skyvoyage.com</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="mb-6">
              <p className="text-sidebar-foreground/40 text-[10px] font-semibold uppercase tracking-widest px-3 mb-2">
                {group.label}
              </p>
              <ul className="space-y-0.5">
                {group.items.map(({ id, icon: Icon }) => {
                  const isActive = activeSection === id
                  return (
                    <li key={id}>
                      <button
                        onClick={() => { onSectionChange(id); onClose() }}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all group ${
                          isActive
                            ? 'bg-sidebar-primary text-sidebar-primary-foreground'
                            : 'text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground'
                        }`}
                      >
                        <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-sidebar-primary-foreground' : ''}`} />
                        <span className="flex-1 text-left">{c[id as keyof typeof c]}</span>
                        {isActive && <ChevronRight className="w-3.5 h-3.5 opacity-70" />}
                      </button>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-5 py-4 border-t border-sidebar-border">
          <Link href="/" className="text-sidebar-foreground/50 hover:text-sidebar-foreground text-xs transition-colors">
            ← Back to website
          </Link>
        </div>
      </aside>
    </>
  )
}
