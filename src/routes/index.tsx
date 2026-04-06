import { createFileRoute } from '@tanstack/react-router'
import { Trophy, Target, BadgePercent, Mail, CircleDollarSign } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <main className="worldcup-page min-h-screen overflow-x-hidden text-emerald-50">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-16">
        <header className="worldcup-hero relative overflow-hidden rounded-3xl p-8 md:p-12">
          <div className="worldcup-hero-glow pointer-events-none absolute inset-0" />
          <div className="worldcup-grid-overlay pointer-events-none absolute inset-0" />
          <div className="relative">
            <p className="worldcup-kicker inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em]">
              <Trophy className="h-4 w-4" />
              2026 FIFA World Cup Astrology Predictions
            </p>
            <h1 className="worldcup-title mt-6 text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
              One Prediction. One Winner.
            </h1>
            <p className="worldcup-lede mt-4 max-w-3xl text-lg leading-relaxed text-emerald-100/85">
              There is only one prediction here, but it is sure.
            </p>
            <p className="worldcup-callout mt-4 max-w-3xl text-xl font-semibold text-white">
              Spain to win the 2026 FIFA World Cup.
            </p>
            <div className="relative mt-8 grid gap-4 md:grid-cols-3">
              <article className="worldcup-stat rounded-2xl p-6">
                <Target className="h-5 w-5 text-emerald-200" />
                <h2 className="mt-3 text-sm font-medium uppercase tracking-[0.12em] text-emerald-100/85">Odds</h2>
                <p className="worldcup-stat-number mt-2 text-3xl font-semibold text-white">5</p>
              </article>

              <article className="worldcup-stat rounded-2xl p-6">
                <BadgePercent className="h-5 w-5 text-emerald-200" />
                <h2 className="mt-3 text-sm font-medium uppercase tracking-[0.12em] text-emerald-100/85">Chance</h2>
                <p className="worldcup-stat-number mt-2 text-3xl font-semibold text-white">30%</p>
              </article>

              <article className="worldcup-stat rounded-2xl p-6">
                <Trophy className="h-5 w-5 text-emerald-200" />
                <h2 className="mt-3 text-sm font-medium uppercase tracking-[0.12em] text-emerald-100/85">Value</h2>
                <p className="worldcup-stat-number mt-2 text-3xl font-semibold text-white">150%</p>
              </article>
            </div>
          </div>
        </header>

        <section className="worldcup-section mt-10 rounded-3xl p-6 md:p-8">
          <h3 className="inline-flex items-center gap-2 text-2xl font-semibold text-white">
            <CircleDollarSign className="h-6 w-6 text-emerald-200" />
            Site Sale
          </h3>
          <p className="mt-3 leading-7 text-emerald-100/90">
            If you want to buy this site, contact <span className="font-semibold text-white">websiteswholesale@gmail.com</span>.
          </p>
          <p className="mt-2 leading-7 text-emerald-100/90">
            The price for the site is only <span className="font-semibold text-white">300 dollars</span>.
          </p>
          <p className="worldcup-pill mt-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm text-emerald-50">
            <Mail className="h-4 w-4" />
            Direct contact: websiteswholesale@gmail.com
          </p>
        </section>

        <section className="worldcup-section mt-8 rounded-3xl p-6 md:p-8">
          <h3 className="text-xl font-semibold text-white">Prediction Statement</h3>
          <p className="mt-3 leading-7 text-emerald-100/90">
            This page contains one football astrology prediction only: Spain to win the 2026 FIFA World Cup.
          </p>
        </section>
      </div>
    </main>
  )
}
