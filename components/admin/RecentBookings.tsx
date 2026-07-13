'use client'

import { useState } from 'react'
import { Eye, Edit, CheckCircle, MoreHorizontal } from 'lucide-react'
import { type Language } from '@/lib/i18n'

interface RecentBookingsProps {
  lang: Language
}

type BookingStatus = 'paid' | 'pending' | 'canceled'

interface Booking {
  id: string
  user: string
  avatar: string
  destination: string
  type: 'flight' | 'tour'
  date: string
  amount: number
  status: BookingStatus
}

const BOOKINGS: Booking[] = [
  { id: 'BK-2847', user: 'Sarah Johnson', avatar: 'SJ', destination: 'Paris, France', type: 'flight', date: 'Jul 8, 2026', amount: 890, status: 'paid' },
  { id: 'BK-2846', user: 'Ahmed Al-Rashid', avatar: 'AA', destination: 'Istanbul, Turkey', type: 'tour', date: 'Jul 8, 2026', amount: 1750, status: 'pending' },
  { id: 'BK-2845', user: 'Yuki Tanaka', avatar: 'YT', destination: 'Tokyo, Japan', type: 'tour', date: 'Jul 7, 2026', amount: 3500, status: 'paid' },
  { id: 'BK-2844', user: 'Elena Volkova', avatar: 'EV', destination: 'Barcelona, Spain', type: 'flight', date: 'Jul 7, 2026', amount: 620, status: 'canceled' },
  { id: 'BK-2843', user: 'James Martinez', avatar: 'JM', destination: 'Buenos Aires', type: 'tour', date: 'Jul 6, 2026', amount: 2890, status: 'paid' },
  { id: 'BK-2842', user: 'Fatima Hassan', avatar: 'FH', destination: 'Dubai, UAE', type: 'flight', date: 'Jul 6, 2026', amount: 540, status: 'pending' },
  { id: 'BK-2841', user: 'Chen Wei', avatar: 'CW', destination: 'Bali, Indonesia', type: 'tour', date: 'Jul 5, 2026', amount: 2100, status: 'paid' },
  { id: 'BK-2840', user: 'Lars Eriksen', avatar: 'LE', destination: 'Bergen, Norway', type: 'tour', date: 'Jul 5, 2026', amount: 3400, status: 'pending' },
]

const tableCopy = {
  en: {
    title: 'Recent Bookings',
    subtitle: 'Latest booking activity across all destinations',
    id: 'Booking ID', user: 'Traveler', destination: 'Destination',
    type: 'Type', date: 'Date', amount: 'Amount', status: 'Status', actions: 'Actions',
    paid: 'Paid', pending: 'Pending', canceled: 'Canceled',
    flight: 'Flight', tour: 'Tour',
    viewAll: 'View all bookings',
  },
  uz: {
    title: "So\u02BBnggi Bronlar",
    subtitle: "Barcha manzillar bo\u02BByicha so\u02BBnggi bron faoliyati",
    id: 'Bron ID', user: 'Sayoh', destination: 'Manzil',
    type: 'Tur', date: 'Sana', amount: 'Miqdor', status: 'Holat', actions: 'Amallar',
    paid: "To\u02BBlangan", pending: 'Kutilmoqda', canceled: 'Bekor qilingan',
    flight: 'Aviachipa', tour: 'Tur',
    viewAll: "Barcha bronlarni ko\u02BBreish",
  },
  ru: {
    title: 'Последние бронирования',
    subtitle: 'Последняя активность по всем направлениям',
    id: 'ID брони', user: 'Путешественник', destination: 'Направление',
    type: 'Тип', date: 'Дата', amount: 'Сумма', status: 'Статус', actions: 'Действия',
    paid: 'Оплачено', pending: 'Ожидание', canceled: 'Отменено',
    flight: 'Рейс', tour: 'Тур',
    viewAll: 'Все бронирования',
  },
}

const STATUS_STYLES: Record<BookingStatus, string> = {
  paid: 'bg-green-500/10 text-green-600 border-green-500/20',
  pending: 'bg-amber-500/10 text-amber-600 border-amber-500/20',
  canceled: 'bg-destructive/10 text-destructive border-destructive/20',
}

export default function RecentBookings({ lang }: RecentBookingsProps) {
  const c = tableCopy[lang]
  const [activeMenu, setActiveMenu] = useState<string | null>(null)

  return (
    <div className="bg-card rounded-2xl border border-border overflow-hidden">
      <div className="flex items-start justify-between p-5 md:p-6 border-b border-border">
        <div>
          <h3 className="text-foreground font-semibold text-base">{c.title}</h3>
          <p className="text-muted-foreground text-xs mt-0.5">{c.subtitle}</p>
        </div>
        <button className="text-primary text-sm font-medium hover:underline">{c.viewAll}</button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              {[c.id, c.user, c.destination, c.type, c.date, c.amount, c.status, c.actions].map((h) => (
                <th
                  key={h}
                  className="text-left px-4 py-3 text-xs font-semibold text-muted-foreground uppercase tracking-wide whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {BOOKINGS.map((b) => (
              <tr
                key={b.id}
                className="border-b border-border/50 hover:bg-muted/30 transition-colors"
              >
                <td className="px-4 py-3.5 font-mono text-xs text-muted-foreground whitespace-nowrap">
                  {b.id}
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xs font-bold flex-shrink-0">
                      {b.avatar}
                    </div>
                    <span className="text-foreground font-medium whitespace-nowrap">{b.user}</span>
                  </div>
                </td>
                <td className="px-4 py-3.5 text-foreground whitespace-nowrap">{b.destination}</td>
                <td className="px-4 py-3.5">
                  <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${
                    b.type === 'flight'
                      ? 'bg-blue-500/10 text-blue-600 border-blue-500/20'
                      : 'bg-purple-500/10 text-purple-600 border-purple-500/20'
                  }`}>
                    {b.type === 'flight' ? c.flight : c.tour}
                  </span>
                </td>
                <td className="px-4 py-3.5 text-muted-foreground whitespace-nowrap text-xs">{b.date}</td>
                <td className="px-4 py-3.5 font-semibold text-foreground whitespace-nowrap">
                  ${b.amount.toLocaleString()}
                </td>
                <td className="px-4 py-3.5">
                  <span className={`inline-flex items-center text-xs font-semibold px-2.5 py-1 rounded-full border ${STATUS_STYLES[b.status]}`}>
                    {c[b.status as BookingStatus]}
                  </span>
                </td>
                <td className="px-4 py-3.5">
                  <div className="flex items-center gap-1 relative">
                    <button
                      title="View"
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-primary hover:bg-primary/10 transition-colors"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>
                    <button
                      title="Edit"
                      className="p-1.5 rounded-lg text-muted-foreground hover:text-blue-500 hover:bg-blue-500/10 transition-colors"
                    >
                      <Edit className="w-3.5 h-3.5" />
                    </button>
                    {b.status === 'pending' && (
                      <button
                        title="Approve"
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-green-500 hover:bg-green-500/10 transition-colors"
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                      </button>
                    )}
                    <div className="relative">
                      <button
                        onClick={() => setActiveMenu(activeMenu === b.id ? null : b.id)}
                        className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                      >
                        <MoreHorizontal className="w-3.5 h-3.5" />
                      </button>
                      {activeMenu === b.id && (
                        <div className="absolute right-0 top-full mt-1 bg-card border border-border rounded-xl shadow-xl z-10 w-32 py-1">
                          {['View details', 'Send email', 'Cancel booking'].map((action) => (
                            <button
                              key={action}
                              onClick={() => setActiveMenu(null)}
                              className="w-full text-left px-3 py-2 text-xs text-foreground hover:bg-muted transition-colors"
                            >
                              {action}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
