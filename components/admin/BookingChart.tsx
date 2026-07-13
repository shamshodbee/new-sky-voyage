'use client'

import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer
} from 'recharts'
import { type Language } from '@/lib/i18n'

interface BookingChartProps {
  lang: Language
}

const data = [
  { month: 'Jan', flights: 3200, tours: 1400 },
  { month: 'Feb', flights: 2800, tours: 1600 },
  { month: 'Mar', flights: 3800, tours: 2100 },
  { month: 'Apr', flights: 4200, tours: 2400 },
  { month: 'May', flights: 5100, tours: 3200 },
  { month: 'Jun', flights: 6400, tours: 3800 },
  { month: 'Jul', flights: 7200, tours: 4100 },
  { month: 'Aug', flights: 6800, tours: 4300 },
  { month: 'Sep', flights: 5600, tours: 3700 },
  { month: 'Oct', flights: 4900, tours: 3100 },
  { month: 'Nov', flights: 4100, tours: 2600 },
  { month: 'Dec', flights: 5800, tours: 3400 },
]

const chartCopy = {
  en: { title: 'Monthly Booking Trends', subtitle: 'Flights vs Tour Packages — Current Year', flights: 'Flights', tours: 'Tour Packages' },
  uz: { title: "Oylik Bron Tendentsiyalari", subtitle: 'Aviachiptalar vs Tur Paketlar — Joriy Yil', flights: 'Aviachiptalar', tours: 'Tur Paketlar' },
  ru: { title: 'Тренды бронирований по месяцам', subtitle: 'Авиабилеты vs туры — текущий год', flights: 'Авиабилеты', tours: 'Туры' },
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-xl shadow-xl p-3">
        <p className="text-foreground font-semibold text-sm mb-2">{label}</p>
        {payload.map((entry: { color: string; name: string; value: number }) => (
          <div key={entry.name} className="flex items-center gap-2 text-xs mb-1">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: entry.color }} />
            <span className="text-muted-foreground">{entry.name}:</span>
            <span className="font-semibold text-foreground">{entry.value.toLocaleString()}</span>
          </div>
        ))}
      </div>
    )
  }
  return null
}

export default function BookingChart({ lang }: BookingChartProps) {
  const c = chartCopy[lang]

  return (
    <div className="bg-card rounded-2xl border border-border p-5 md:p-6">
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-foreground font-semibold text-base">{c.title}</h3>
          <p className="text-muted-foreground text-xs mt-0.5">{c.subtitle}</p>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-primary" />
            <span className="text-muted-foreground">{c.flights}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-accent" />
            <span className="text-muted-foreground">{c.tours}</span>
          </div>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={280}>
        <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="flightGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="oklch(0.25 0.08 243)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="oklch(0.25 0.08 243)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="tourGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="oklch(0.72 0.15 58)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="oklch(0.72 0.15 58)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.88 0.01 240)" strokeOpacity={0.5} />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: 'oklch(0.5 0.03 243)' }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'oklch(0.5 0.03 243)' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip />} />
          <Area
            type="monotone"
            dataKey="flights"
            name={c.flights}
            stroke="oklch(0.25 0.08 243)"
            strokeWidth={2.5}
            fill="url(#flightGradient)"
          />
          <Area
            type="monotone"
            dataKey="tours"
            name={c.tours}
            stroke="oklch(0.72 0.15 58)"
            strokeWidth={2.5}
            fill="url(#tourGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}
