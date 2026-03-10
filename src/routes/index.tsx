import { createFileRoute } from '@tanstack/react-router'
import { Trophy, Target, BadgePercent, Mail, CircleDollarSign } from 'lucide-react'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <main className="min-h-screen overflow-x-hidden bg-[radial-gradient(circle_at_15%_10%,#3cb371_0%,#1a7f45_28%,#0f5f32_60%,#084323_100%)] text-[#eafaf0]">
      <div className="mx-auto max-w-6xl px-6 py-10 md:py-16">
        <header className="relative overflow-hidden rounded-3xl border border-[#b4ffd2]/30 bg-[#0e2c1c]/80 p-8 shadow-2xl md:p-12">
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,transparent_0%,transparent_24%,rgba(255,255,255,0.08)_25%,transparent_26%,transparent_49%,rgba(255,255,255,0.08)_50%,transparent_51%,transparent_74%,rgba(255,255,255,0.08)_75%,transparent_76%,transparent_100%),linear-gradient(to_bottom,transparent_0%,transparent_39%,rgba(255,255,255,0.08)_40%,transparent_41%,transparent_59%,rgba(255,255,255,0.08)_60%,transparent_61%,transparent_100%)]" />
          <p className="relative inline-flex items-center gap-2 rounded-full border border-[#b8ffd0]/50 bg-[#173f2a]/90 px-4 py-2 text-xs uppercase tracking-[0.22em] text-[#dcffe8]">
            <Trophy className="h-4 w-4" />
            2026 FIFA World Cup Astrology Predictions
          </p>
          <h1 className="relative mt-6 text-4xl font-bold leading-tight tracking-tight md:text-6xl" style={{ fontFamily: '"Trebuchet MS", "Gill Sans", "Gill Sans MT", sans-serif' }}>
            One Prediction. One Winner.
          </h1>
          <p className="relative mt-4 max-w-3xl text-lg leading-relaxed text-[#d8ffea]">
            There is only one prediction here, but it is sure.
          </p>
          <p className="relative mt-4 max-w-3xl text-xl font-semibold text-[#ffffff]">
            Spain to win the 2026 FIFA World Cup.
          </p>
          <div className="relative mt-8 grid gap-4 md:grid-cols-3">
            <article className="rounded-2xl border border-[#c8ffe0]/30 bg-[#1a4b31]/90 p-6">
              <Target className="h-5 w-5 text-[#d4ffe6]" />
              <h2 className="mt-3 text-lg font-semibold">Odds</h2>
              <p className="mt-2 text-3xl font-bold text-white">5</p>
            </article>

            <article className="rounded-2xl border border-[#c8ffe0]/30 bg-[#1a4b31]/90 p-6">
              <BadgePercent className="h-5 w-5 text-[#d4ffe6]" />
              <h2 className="mt-3 text-lg font-semibold">Chance</h2>
              <p className="mt-2 text-3xl font-bold text-white">30%</p>
            </article>

            <article className="rounded-2xl border border-[#c8ffe0]/30 bg-[#1a4b31]/90 p-6">
              <Trophy className="h-5 w-5 text-[#d4ffe6]" />
              <h2 className="mt-3 text-lg font-semibold">Value</h2>
              <p className="mt-2 text-3xl font-bold text-white">150%</p>
            </article>
          </div>
        </header>

        <section className="mt-10 rounded-3xl border border-[#b8ffd0]/30 bg-[#0e2c1c]/85 p-6 md:p-8">
          <h3 className="inline-flex items-center gap-2 text-2xl font-semibold text-white">
            <CircleDollarSign className="h-6 w-6 text-[#d4ffe6]" />
            Site Sale
          </h3>
          <p className="mt-3 text-[#defeec] leading-7">
            If you want to buy this site, contact <span className="font-semibold text-white">websiteswholesale@gmail.com</span>.
          </p>
          <p className="mt-2 text-[#defeec] leading-7">
            The price for the site is only <span className="font-semibold text-white">300 dollars</span>.
          </p>
          <p className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#c8ffe0]/40 bg-[#1a4b31]/90 px-4 py-2 text-sm text-[#edfff5]">
            <Mail className="h-4 w-4" />
            Direct contact: websiteswholesale@gmail.com
          </p>
        </section>

        <section className="mt-8 rounded-3xl border border-[#b8ffd0]/30 bg-[#0e2c1c]/80 p-6 md:p-8">
          <h3 className="text-xl font-semibold text-white">Prediction Statement</h3>
          <p className="mt-3 text-[#defeec] leading-7">
            This page contains one football astrology prediction only: Spain to win the 2026 FIFA World Cup.
          </p>
        </section>
      </div>
    </main>
  )
}
