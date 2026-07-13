import { ShieldCheck, Headphones, BadgePercent, Globe2 } from 'lucide-react'
import { type Language, translations } from '@/lib/i18n'

interface WhyUsSectionProps {
  lang: Language
}

export default function WhyUsSection({ lang }: WhyUsSectionProps) {
  const w = translations[lang].why

  const features = [
    { icon: BadgePercent, title: w.bestPrice, desc: w.bestPriceDesc, color: 'text-green-500', bg: 'bg-green-500/10' },
    { icon: Headphones, title: w.support, desc: w.supportDesc, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { icon: ShieldCheck, title: w.safety, desc: w.safetyDesc, color: 'text-accent', bg: 'bg-accent/10' },
    { icon: Globe2, title: w.destinations, desc: w.destinationsDesc, color: 'text-purple-500', bg: 'bg-purple-500/10' },
  ]

  return (
    <section className="py-20 px-4 md:px-8 bg-primary">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-primary-foreground text-balance">
            {w.title}
          </h2>
          <p className="mt-3 text-primary-foreground/60 text-lg max-w-xl mx-auto text-pretty">
            {w.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-6 transition-colors group"
            >
              <div className={`w-12 h-12 ${f.bg} rounded-xl flex items-center justify-center mb-4`}>
                <f.icon className={`w-6 h-6 ${f.color}`} />
              </div>
              <h3 className="text-primary-foreground font-semibold text-lg mb-2 leading-snug">{f.title}</h3>
              <p className="text-primary-foreground/60 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
