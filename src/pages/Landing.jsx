import { Link } from 'react-router-dom'
import { ArrowDownToLine, Ship, MapPin, ArrowRight, Phone, Clock, Truck, Check } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import FaqSection from '../components/sections/Faq'
import CtaBand from '../components/sections/CtaBand'
import Button from '../components/ui/Button'
import Reveal from '../components/ui/Reveal'
import { company } from '../data/site'
import { tel } from '../lib/utils'

const icons = { lift: ArrowDownToLine, ship: Ship, pin: MapPin }

function TextLink({ to, children }) {
  return (
    <Link to={to} className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand hover:underline">
      {children}
      <ArrowRight className="size-4" aria-hidden="true" />
    </Link>
  )
}

/**
 * Search landing page (service or town), built from src/data/landing.js:
 * keyword H1 with a friendly subtitle, plain-language sections, a fact card
 * with the quote button, the page's own FAQ, and links to related pages.
 */
export default function Landing({ page }) {
  const Icon = icons[page.icon] || Truck
  return (
    <>
      <PageHero eyebrow={page.eyebrow} crumbs={page.crumbs} icon={Icon} title={page.title} subtitle={page.subtitle} text={page.intro}>
        <Button href="/contact" icon={ArrowRight}>
          Get a free quote
        </Button>
      </PageHero>

      <section className="bg-white py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <div className="space-y-12 lg:col-span-8">
            {page.sections.map((s) => (
              <Reveal as="section" key={s.heading} aria-label={s.heading}>
                <h2 className="text-2xl leading-tight text-ink sm:text-3xl">{s.heading}</h2>
                {s.paras?.slice(0, s.steps ? 0 : undefined).map((p) => (
                  <p key={p} className="mt-4 leading-relaxed text-muted">
                    {p}
                  </p>
                ))}
                {s.list && (
                  <ul className="mt-5 space-y-3">
                    {s.list.map((li) => (
                      <li key={li} className="flex gap-3 leading-relaxed text-ink/85">
                        <span className="mt-1 grid size-5 shrink-0 place-items-center rounded-full bg-accent text-white">
                          <Check className="size-3" strokeWidth={3} aria-hidden="true" />
                        </span>
                        {li}
                      </li>
                    ))}
                  </ul>
                )}
                {s.steps && (
                  <>
                    <ol className="mt-5 space-y-4">
                      {s.steps.map((st, i) => (
                        <li key={st} className="flex gap-4 leading-relaxed text-ink/85">
                          <span className="grid size-8 shrink-0 place-items-center rounded-full bg-charcoal text-sm font-bold text-white">{i + 1}</span>
                          <span className="pt-1">{st}</span>
                        </li>
                      ))}
                    </ol>
                    {s.paras?.map((p) => (
                      <p key={p} className="mt-5 leading-relaxed text-muted">
                        {p}
                      </p>
                    ))}
                  </>
                )}
                {s.links && (
                  <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
                    {s.links.map((l) => (
                      <TextLink key={l.to} to={l.to}>
                        {l.label}
                      </TextLink>
                    ))}
                  </div>
                )}
              </Reveal>
            ))}
          </div>

          <aside className="lg:col-span-4">
            <Reveal effect="scale" className="card sticky top-28 p-7">
              <p className="eyebrow text-crimson-700">At a glance</p>
              <ul className="mt-5 space-y-4 text-sm text-ink/85">
                <li className="flex gap-3">
                  <Truck className="mt-0.5 size-5 shrink-0 text-crimson" aria-hidden="true" />7 trucks, 3 and 5 ton, with tailgate lifts
                </li>
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-crimson" aria-hidden="true" />
                  {company.baseLine}
                </li>
                <li className="flex gap-3">
                  <Ship className="mt-0.5 size-5 shrink-0 text-crimson" aria-hidden="true" />
                  Daily Island runs and a daily Lower Mainland run
                </li>
                <li className="flex gap-3">
                  <Clock className="mt-0.5 size-5 shrink-0 text-crimson" aria-hidden="true" />
                  {company.hoursRule}
                </li>
              </ul>
              <div className="mt-7 flex flex-col gap-3">
                <Button href="/contact" icon={ArrowRight} className="w-full">
                  Get a free quote
                </Button>
                <Button href={tel(company.phone)} variant="outline" iconLeft={Phone} className="w-full">
                  {company.phone}
                </Button>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      <div className="bg-surface">
        <FaqSection items={page.faqs} idPrefix="page-faq" title={`${page.eyebrow}: your questions`} text="Short answers to what shippers ask us most." />
      </div>

      {page.related?.length > 0 && (
        <section className="bg-white pb-16" aria-label="Related pages">
          <div className="container-x">
            <p className="eyebrow text-crimson-700">Also see</p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-3">
              {page.related.map((r) => (
                <li key={r.to}>
                  <Link to={r.to} className="card card-hover flex items-center justify-between p-5 font-semibold text-ink">
                    {r.label}
                    <ArrowRight className="size-4 text-crimson" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  )
}
