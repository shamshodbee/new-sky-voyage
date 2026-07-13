'use client'

import { useState, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import {
  Eye, EyeOff, Mail, Lock, User, Globe, Plane,
  ArrowLeft, Check
} from 'lucide-react'
import { type Language } from '@/lib/i18n'

type Tab = 'signin' | 'signup'

const LANGS: { code: Language; label: string; flag: string }[] = [
  { code: 'en', label: 'English', flag: 'EN' },
  { code: 'uz', label: "O'zbekcha", flag: 'UZ' },
  { code: 'ru', label: 'Русский', flag: 'RU' },
]

const copy = {
  en: {
    signin: 'Sign In',
    signup: 'Create Account',
    email: 'Email address',
    password: 'Password',
    name: 'Full name',
    confirmPass: 'Confirm password',
    forgotPass: 'Forgot password?',
    noAccount: "Don't have an account?",
    hasAccount: 'Already have an account?',
    orContinue: 'Or continue with',
    google: 'Continue with Google',
    facebook: 'Continue with Facebook',
    terms: 'By signing up, you agree to our',
    termsLink: 'Terms & Privacy Policy',
    heroTitle: 'The World Awaits',
    heroSub: 'Join millions of travelers exploring breathtaking destinations worldwide.',
    feature1: '150+ global destinations',
    feature2: 'Best price guarantee',
    feature3: '24/7 customer support',
    signInBtn: 'Sign In',
    signUpBtn: 'Create Account',
    emailPlaceholder: 'you@example.com',
    passPraceholder: '••••••••',
    namePlaceholder: 'John Doe',
  },
  uz: {
    signin: 'Kirish',
    signup: "Ro'yxatdan o'tish",
    email: 'Elektron pochta',
    password: 'Parol',
    name: "To'liq ism",
    confirmPass: 'Parolni tasdiqlang',
    forgotPass: 'Parolni unutdingizmi?',
    noAccount: "Hisobingiz yo'qmi?",
    hasAccount: 'Hisobingiz bormi?',
    orContinue: 'Yoki davom eting',
    google: 'Google orqali kirish',
    facebook: 'Facebook orqali kirish',
    terms: "Ro'yxatdan o'tish orqali siz rozilik bildirasiz",
    termsLink: "Shartlar va Maxfiylik siyosatiga",
    heroTitle: 'Dunyo Kutmoqda',
    heroSub: "Dunyoning hayratlanarli manzillarini kashf etayotgan millionlab sayyohlarga qo'shiling.",
    feature1: '150+ global manzillar',
    feature2: 'Eng yaxshi narx kafolati',
    feature3: '24/7 mijozlarga yordam',
    signInBtn: 'Kirish',
    signUpBtn: "Ro'yxatdan o'tish",
    emailPlaceholder: 'siz@misol.com',
    passPraceholder: '••••••••',
    namePlaceholder: 'Ism Familiya',
  },
  ru: {
    signin: 'Войти',
    signup: 'Регистрация',
    email: 'Электронная почта',
    password: 'Пароль',
    name: 'Полное имя',
    confirmPass: 'Подтвердите пароль',
    forgotPass: 'Забыли пароль?',
    noAccount: 'Нет аккаунта?',
    hasAccount: 'Уже есть аккаунт?',
    orContinue: 'Или продолжить через',
    google: 'Войти через Google',
    facebook: 'Войти через Facebook',
    terms: 'Регистрируясь, вы соглашаетесь с',
    termsLink: 'Условиями и политикой конфиденциальности',
    heroTitle: 'Мир Ждёт Вас',
    heroSub: 'Присоединяйтесь к миллионам путешественников, исследующих удивительные направления.',
    feature1: '150+ мировых направлений',
    feature2: 'Гарантия лучшей цены',
    feature3: 'Поддержка 24/7',
    signInBtn: 'Войти',
    signUpBtn: 'Зарегистрироваться',
    emailPlaceholder: 'you@example.com',
    passPraceholder: '••••••••',
    namePlaceholder: 'Иван Иванов',
  },
}

function AuthContent() {
  const searchParams = useSearchParams()
  const initialTab: Tab = searchParams.get('tab') === 'signup' ? 'signup' : 'signin'
  const [tab, setTab] = useState<Tab>(initialTab)
  const [lang, setLang] = useState<Language>('en')
  const [langOpen, setLangOpen] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  const c = copy[lang]

  return (
    <div className="min-h-screen flex">
      {/* Left panel — visual */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12 overflow-hidden">
        <Image
          src="/images/auth-travel.png"
          alt="Travel destinations"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-[oklch(0.14_0.03_240)]/75" />

        {/* Content over image */}
        <div className="relative z-10">
          <Link href="/" className="flex items-center gap-2 text-white">
            <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
              <Plane className="w-4 h-4 text-[oklch(0.14_0.03_240)]" />
            </div>
            <span className="font-serif font-bold text-xl">SkyVoyage</span>
          </Link>
        </div>

        <div className="relative z-10">
          <h2 className="text-5xl font-serif font-bold text-white leading-tight text-balance mb-4">
            {c.heroTitle}
          </h2>
          <p className="text-white/70 text-lg leading-relaxed text-pretty mb-8">
            {c.heroSub}
          </p>
          <ul className="space-y-3">
            {[c.feature1, c.feature2, c.feature3].map((feat) => (
              <li key={feat} className="flex items-center gap-3 text-white/80 text-sm">
                <div className="w-5 h-5 rounded-full bg-accent/20 border border-accent/40 flex items-center justify-center flex-shrink-0">
                  <Check className="w-3 h-3 text-accent" />
                </div>
                {feat}
              </li>
            ))}
          </ul>
        </div>

        {/* Destination chips */}
        <div className="relative z-10 flex flex-wrap gap-2">
          {['Paris', 'Tokyo', 'Bali', 'New York', 'Istanbul', 'Kyoto'].map((dest) => (
            <span
              key={dest}
              className="bg-white/10 backdrop-blur-sm border border-white/20 text-white/80 text-xs px-3 py-1.5 rounded-full"
            >
              {dest}
            </span>
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex flex-col bg-background">
        {/* Top bar */}
        <div className="flex items-center justify-between px-6 md:px-12 py-5 border-b border-border">
          {/* Mobile logo */}
          <Link href="/" className="flex items-center gap-2 lg:hidden">
            <div className="w-7 h-7 rounded-md bg-accent flex items-center justify-center">
              <Plane className="w-3.5 h-3.5 text-[oklch(0.14_0.03_240)]" />
            </div>
            <span className="font-serif font-bold text-lg text-foreground">SkyVoyage</span>
          </Link>
          <Link href="/" className="hidden lg:flex items-center gap-1.5 text-muted-foreground hover:text-foreground text-sm transition-colors">
            <ArrowLeft className="w-4 h-4" />
            Back to home
          </Link>

          {/* Language switcher */}
          <div className="relative">
            <button
              onClick={() => setLangOpen(!langOpen)}
              className="flex items-center gap-1.5 border border-border rounded-lg px-3 py-1.5 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
            >
              <Globe className="w-4 h-4" />
              {LANGS.find((l) => l.code === lang)?.flag}
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-2 bg-card border border-border rounded-xl shadow-xl overflow-hidden w-40 z-50">
                {LANGS.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => { setLang(l.code); setLangOpen(false) }}
                    className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-muted ${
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
        </div>

        {/* Form area */}
        <div className="flex-1 flex items-center justify-center px-6 md:px-12 py-10">
          <div className="w-full max-w-md">
            {/* Tab switcher */}
            <div className="flex bg-muted rounded-xl p-1 mb-8">
              <button
                onClick={() => setTab('signin')}
                className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  tab === 'signin'
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {c.signin}
              </button>
              <button
                onClick={() => setTab('signup')}
                className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                  tab === 'signup'
                    ? 'bg-card text-foreground shadow-sm'
                    : 'text-muted-foreground hover:text-foreground'
                }`}
              >
                {c.signup}
              </button>
            </div>

            {/* Title */}
            <div className="mb-7">
              <h1 className="text-2xl font-bold text-foreground">
                {tab === 'signin' ? c.signin : c.signup}
              </h1>
              <p className="text-muted-foreground text-sm mt-1">
                {tab === 'signin'
                  ? c.hasAccount.replace('Already have an account?', 'Welcome back! Please sign in.')
                  : c.noAccount.replace("Don't have an account?", 'Create your free account today.')}
              </p>
            </div>

            {/* Social Auth */}
            <div className="flex flex-col gap-3 mb-6">
              <button className="w-full flex items-center justify-center gap-3 border border-border rounded-xl py-3 text-sm font-medium text-foreground hover:bg-muted transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
                {c.google}
              </button>
              <button className="w-full flex items-center justify-center gap-3 border border-border rounded-xl py-3 text-sm font-medium text-foreground hover:bg-muted transition-colors">
                <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
                {c.facebook}
              </button>
            </div>

            {/* Divider */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex-1 h-px bg-border" />
              <span className="text-muted-foreground text-xs">{c.orContinue}</span>
              <div className="flex-1 h-px bg-border" />
            </div>

            {/* Form */}
            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              {tab === 'signup' && (
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">{c.name}</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type="text"
                      placeholder={c.namePlaceholder}
                      className="w-full bg-background border border-input rounded-xl pl-10 pr-4 py-3 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/60 transition-colors"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-foreground mb-1.5">{c.email}</label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type="email"
                    placeholder={c.emailPlaceholder}
                    className="w-full bg-background border border-input rounded-xl pl-10 pr-4 py-3 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/60 transition-colors"
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-sm font-medium text-foreground">{c.password}</label>
                  {tab === 'signin' && (
                    <a href="#" className="text-xs text-primary hover:underline">{c.forgotPass}</a>
                  )}
                </div>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    placeholder={c.passPraceholder}
                    className="w-full bg-background border border-input rounded-xl pl-10 pr-10 py-3 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/60 transition-colors"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                    aria-label={showPass ? 'Hide password' : 'Show password'}
                  >
                    {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>

              {tab === 'signup' && (
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1.5">{c.confirmPass}</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <input
                      type={showConfirm ? 'text' : 'password'}
                      placeholder={c.passPraceholder}
                      className="w-full bg-background border border-input rounded-xl pl-10 pr-10 py-3 text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/60 transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirm(!showConfirm)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      aria-label={showConfirm ? 'Hide password' : 'Show password'}
                    >
                      {showConfirm ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-3.5 rounded-xl transition-colors text-sm mt-2"
              >
                {tab === 'signin' ? c.signInBtn : c.signUpBtn}
              </button>
            </form>

            {tab === 'signup' && (
              <p className="text-center text-xs text-muted-foreground mt-4">
                {c.terms}{' '}
                <a href="#" className="text-primary hover:underline">{c.termsLink}</a>.
              </p>
            )}

            <p className="text-center text-sm text-muted-foreground mt-6">
              {tab === 'signin' ? c.noAccount : c.hasAccount}{' '}
              <button
                onClick={() => setTab(tab === 'signin' ? 'signup' : 'signin')}
                className="text-primary font-semibold hover:underline"
              >
                {tab === 'signin' ? c.signup : c.signin}
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default function AuthPage() {
  return (
    <Suspense>
      <AuthContent />
    </Suspense>
  )
}
