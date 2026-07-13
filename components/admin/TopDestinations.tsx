import { type Language } from '@/lib/i18n'

interface TopDestinationsProps {
  lang: Language
}

const destCopy = {
  en: { title: 'Top Destinations', bookings: 'bookings', share: 'Share' },
  uz: { title: 'Top Manzillar', bookings: 'bron', share: 'Ulush' },
  ru: { title: 'Топ направлений', bookings: 'брони', share: 'Доля' },
}

const destinations = [
  { country: 'France', city: 'Paris', flag: '🇫🇷', bookings: 4821, share: 18, color: 'bg-blue-500' },
  { country: 'Japan', city: 'Tokyo', flag: '🇯🇵', bookings: 4102, share: 15, color: 'bg-red-500' },
  { country: 'Turkey', city: 'Istanbul', flag: '🇹🇷', bookings: 3876, share: 14, color: 'bg-amber-500' },
  { country: 'Italy', city: 'Rome', flag: '🇮🇹', bookings: 3540, share: 13, color: 'bg-green-500' },
  { country: 'Argentina', city: 'Buenos Aires', flag: '🇦🇷', bookings: 3201, share: 12, color: 'bg-cyan-500' },
  { country: 'Spain', city: 'Barcelona', flag: '🇪🇸', bookings: 2984, share: 11, color: 'bg-orange-500' },
  { country: 'Indonesia', city: 'Bali', flag: '🇮🇩', bookings: 2750, share: 10, color: 'bg-purple-500' },
  { country: 'Norway', city: 'Bergen', flag: '🇳🇴', bookings: 1980, share: 7, color: 'bg-indigo-500' },
]

export default function TopDestinations({ lang }: TopDestinationsProps) {
  const c = destCopy[lang]

  return (
    <div className="bg-card rounded-2xl border border-border p-5 md:p-6">
      <h3 className="text-foreground font-semibold text-base mb-5">{c.title}</h3>
      <ul className="space-y-3.5">
        {destinations.map((dest, i) => (
          <li key={dest.country} className="flex items-center gap-3">
            <span className="text-muted-foreground text-xs w-4 text-right font-mono">{i + 1}</span>
            <span className="text-lg">{dest.flag}</span>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium text-foreground truncate">{dest.city}, {dest.country}</span>
                <span className="text-xs text-muted-foreground ml-2 flex-shrink-0">{dest.bookings.toLocaleString()} {c.bookings}</span>
              </div>
              <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                <div
                  className={`h-full ${dest.color} rounded-full transition-all duration-500`}
                  style={{ width: `${dest.share}%` }}
                />
              </div>
            </div>
            <span className="text-xs font-semibold text-muted-foreground w-8 text-right">{dest.share}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
