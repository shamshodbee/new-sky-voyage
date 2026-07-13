'use client'

import { useState } from 'react'
import { type Language } from '@/lib/i18n'
import AdminSidebar from '@/components/admin/AdminSidebar'
import AdminHeader from '@/components/admin/AdminHeader'
import DashboardStats from '@/components/admin/DashboardStats'
import BookingChart from '@/components/admin/BookingChart'
import TopDestinations from '@/components/admin/TopDestinations'
import RecentBookings from '@/components/admin/RecentBookings'
import {
  Users, MapPin, BarChart3, Ticket, Plane, Package,
  Globe, Settings, TrendingUp
} from 'lucide-react'

const sectionTitles = {
  en: {
    dashboard: 'Dashboard Overview',
    bookings: 'All Bookings',
    flights: 'Flight Bookings',
    tours: 'Tour Package Bookings',
    users: 'User Management',
    destinations: 'Destination Analytics',
    reports: 'Financial Reports',
    multilang: 'Language Settings',
    settings: 'System Settings',
  },
  uz: {
    dashboard: 'Boshqaruv Paneli',
    bookings: 'Barcha Bronlar',
    flights: 'Aviachipa Bronlari',
    tours: 'Tur Paket Bronlari',
    users: 'Foydalanuvchilar',
    destinations: 'Manzil Tahlili',
    reports: 'Moliyaviy Hisobotlar',
    multilang: 'Til Sozlamalari',
    settings: 'Tizim Sozlamalari',
  },
  ru: {
    dashboard: 'Панель управления',
    bookings: 'Все бронирования',
    flights: 'Авиабилеты',
    tours: 'Туры',
    users: 'Пользователи',
    destinations: 'Аналитика направлений',
    reports: 'Финансовые отчёты',
    multilang: 'Языковые настройки',
    settings: 'Настройки системы',
  },
}

function PlaceholderSection({ icon: Icon, title, desc }: { icon: React.ElementType; title: string; desc: string }) {
  return (
    <div className="flex-1 flex items-center justify-center">
      <div className="text-center">
        <div className="w-16 h-16 bg-muted rounded-2xl flex items-center justify-center mx-auto mb-4">
          <Icon className="w-8 h-8 text-muted-foreground" />
        </div>
        <h3 className="text-foreground font-semibold text-lg mb-2">{title}</h3>
        <p className="text-muted-foreground text-sm max-w-xs">{desc}</p>
      </div>
    </div>
  )
}

function LanguageSettingsSection({ lang, onLangChange }: { lang: Language; onLangChange: (l: Language) => void }) {
  const langs = [
    { code: 'en' as Language, flag: '🇬🇧', name: 'English', native: 'English', active: true },
    { code: 'uz' as Language, flag: '🇺🇿', name: 'Uzbek', native: "O'zbekcha", active: true },
    { code: 'ru' as Language, flag: '🇷🇺', name: 'Russian', native: 'Русский', active: true },
  ]
  return (
    <div className="p-6 max-w-2xl">
      <p className="text-muted-foreground text-sm mb-6">Configure supported languages for the platform UI.</p>
      <div className="space-y-3">
        {langs.map((l) => (
          <div key={l.code} className="flex items-center justify-between bg-card border border-border rounded-xl p-4">
            <div className="flex items-center gap-3">
              <span className="text-2xl">{l.flag}</span>
              <div>
                <p className="font-medium text-foreground text-sm">{l.name}</p>
                <p className="text-muted-foreground text-xs">{l.native}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              {lang === l.code && (
                <span className="text-xs bg-accent/10 text-accent border border-accent/20 px-2 py-0.5 rounded-full font-medium">
                  Active
                </span>
              )}
              <button
                onClick={() => onLangChange(l.code)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                  lang === l.code
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:text-foreground'
                }`}
              >
                {lang === l.code ? 'Current' : 'Switch'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function AdminPage() {
  const [activeSection, setActiveSection] = useState('dashboard')
  const [lang, setLang] = useState<Language>('en')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const title = sectionTitles[lang][activeSection as keyof typeof sectionTitles.en]

  const renderContent = () => {
    switch (activeSection) {
      case 'dashboard':
        return (
          <div className="flex flex-col gap-6">
            <DashboardStats lang={lang} />
            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
              <div className="xl:col-span-2">
                <BookingChart lang={lang} />
              </div>
              <TopDestinations lang={lang} />
            </div>
            <RecentBookings lang={lang} />
          </div>
        )
      case 'bookings':
      case 'flights':
      case 'tours':
        return (
          <div className="flex flex-col gap-6">
            <DashboardStats lang={lang} />
            <RecentBookings lang={lang} />
          </div>
        )
      case 'destinations':
        return (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            <div className="xl:col-span-2">
              <BookingChart lang={lang} />
            </div>
            <TopDestinations lang={lang} />
            <PlaceholderSection icon={MapPin} title="Destination Map" desc="Interactive world map showing booking density coming soon." />
          </div>
        )
      case 'reports':
        return (
          <div className="flex flex-col gap-6">
            <DashboardStats lang={lang} />
            <BookingChart lang={lang} />
          </div>
        )
      case 'users':
        return <PlaceholderSection icon={Users} title="User Management" desc="Manage user accounts, roles, and permissions." />
      case 'multilang':
        return <LanguageSettingsSection lang={lang} onLangChange={setLang} />
      case 'settings':
        return <PlaceholderSection icon={Settings} title="System Settings" desc="Configure platform settings, integrations, and notifications." />
      default:
        return <PlaceholderSection icon={TrendingUp} title={title} desc="This section is under development." />
    }
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <AdminSidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        lang={lang}
        mobileOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        <AdminHeader
          lang={lang}
          onLangChange={setLang}
          onMenuToggle={() => setMobileMenuOpen(true)}
          title={title}
        />

        {/* Quick nav pills */}
        <div className="flex items-center gap-2 px-4 md:px-6 py-3 border-b border-border bg-card overflow-x-auto scrollbar-hide flex-shrink-0">
          {[
            { id: 'dashboard', icon: BarChart3, label: { en: 'Overview', uz: 'Umumiy', ru: 'Обзор' } },
            { id: 'flights', icon: Plane, label: { en: 'Flights', uz: 'Aviachiptalar', ru: 'Рейсы' } },
            { id: 'tours', icon: Package, label: { en: 'Tours', uz: 'Turlar', ru: 'Туры' } },
            { id: 'users', icon: Users, label: { en: 'Users', uz: 'Foydalanuvchilar', ru: 'Пользователи' } },
            { id: 'destinations', icon: MapPin, label: { en: 'Destinations', uz: 'Manzillar', ru: 'Направления' } },
            { id: 'reports', icon: BarChart3, label: { en: 'Reports', uz: 'Hisobotlar', ru: 'Отчёты' } },
            { id: 'multilang', icon: Globe, label: { en: 'Languages', uz: 'Tillar', ru: 'Языки' } },
          ].map(({ id, icon: Icon, label }) => (
            <button
              key={id}
              onClick={() => setActiveSection(id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
                activeSection === id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {label[lang]}
            </button>
          ))}
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6">
          {renderContent()}
        </div>
      </div>
    </div>
  )
}
