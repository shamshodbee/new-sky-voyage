import Link from 'next/link'
import { Plane } from 'lucide-react'
import { type Language, translations } from '@/lib/i18n'

interface FooterProps {
  lang: Language
}

export default function Footer({ lang }: FooterProps) {
  const f = translations[lang].footer
  const nav = translations[lang].nav

  return (
    <footer className="bg-[oklch(0.12_0.04_243)] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                <Plane className="w-4 h-4 text-[oklch(0.14_0.03_240)]" />
              </div>
              <span className="font-serif font-bold text-xl text-white">SkyVoyage</span>
            </div>
            <p className="text-white/50 text-sm leading-relaxed">{f.tagline}</p>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">{f.company}</h4>
            <ul className="space-y-2.5">
              {[nav.about, nav.destinations, 'Careers', 'Press'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-white/50 hover:text-accent text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">{f.support}</h4>
            <ul className="space-y-2.5">
              {['Help Center', 'Contact Us', 'Booking Policy', 'Cancellation'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-white/50 hover:text-accent text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-white font-semibold text-sm mb-4">{f.legal}</h4>
            <ul className="space-y-2.5">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'GDPR'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-white/50 hover:text-accent text-sm transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            &copy; {new Date().getFullYear()} SkyVoyage. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {['EN', 'UZ', 'RU'].map((l) => (
              <span key={l} className="text-white/30 hover:text-accent text-xs font-medium cursor-pointer transition-colors">
                {l}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
