import { DollarSign, Ticket, Users, TrendingUp } from 'lucide-react'
import { type Language } from '@/lib/i18n'

interface DashboardStatsProps {
  lang: Language
}

const statsCopy = {
  en: {
    revenue: 'Total Revenue',
    bookings: 'Active Bookings',
    users: 'Active Users',
    growth: 'Monthly Growth',
    vsLast: 'vs last month',
  },
  uz: {
    revenue: "Jami Daromad",
    bookings: 'Faol Bronlar',
    users: 'Faol Foydalanuvchilar',
    growth: "Oylik O'sish",
    vsLast: "o'tgan oyga nisbatan",
  },
  ru: {
    revenue: 'Общая выручка',
    bookings: 'Активные брони',
    users: 'Активные пользователи',
    growth: 'Рост за месяц',
    vsLast: 'по сравнению с прошлым месяцем',
  },
}

export default function DashboardStats({ lang }: DashboardStatsProps) {
  const c = statsCopy[lang]

  const stats = [
    {
      label: c.revenue,
      value: '$2,847,920',
      change: '+18.4%',
      positive: true,
      icon: DollarSign,
      color: 'bg-green-500/10 text-green-600',
      border: 'border-green-500/20',
    },
    {
      label: c.bookings,
      value: '14,382',
      change: '+12.7%',
      positive: true,
      icon: Ticket,
      color: 'bg-blue-500/10 text-blue-600',
      border: 'border-blue-500/20',
    },
    {
      label: c.users,
      value: '98,241',
      change: '+9.2%',
      positive: true,
      icon: Users,
      color: 'bg-accent/10 text-amber-600',
      border: 'border-accent/20',
    },
    {
      label: c.growth,
      value: '+24.8%',
      change: '+3.1%',
      positive: true,
      icon: TrendingUp,
      color: 'bg-purple-500/10 text-purple-600',
      border: 'border-purple-500/20',
    },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className={`bg-card rounded-2xl border ${stat.border} p-5 hover:shadow-md transition-shadow`}
        >
          <div className="flex items-start justify-between mb-4">
            <p className="text-muted-foreground text-sm font-medium">{stat.label}</p>
            <div className={`w-10 h-10 rounded-xl ${stat.color} flex items-center justify-center`}>
              <stat.icon className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold font-serif text-foreground mb-1.5">{stat.value}</div>
          <div className="flex items-center gap-1.5">
            <span className={`text-xs font-semibold px-1.5 py-0.5 rounded-md ${
              stat.positive ? 'bg-green-500/10 text-green-600' : 'bg-destructive/10 text-destructive'
            }`}>
              {stat.change}
            </span>
            <span className="text-xs text-muted-foreground">{c.vsLast}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
