import { Link } from 'react-router-dom'
import { MapPinned, ArrowRight } from 'lucide-react'
import PageHero from '../components/layout/PageHero'
import CoverageSection from '../components/sections/Coverage'
import RoadDivider from '../components/sections/RoadDivider'
import TrustMarquee from '../components/sections/TrustMarquee'
import CtaBand from '../components/sections/CtaBand'
import { coverage } from '../data/site'

export default function Coverage() {
  return (
    <>
      <PageHero
        eyebrow="Coverage"
        icon={MapPinned}
        title="Victoria to Campbell River, and the towns along the way"
        text={`We serve ${coverage.all.length} Vancouver Island communities along Highways 1 and 19, with service west to Port Alberni on Highway 4 — plus a daily run to the Lower Mainland via the Duke Point – Tsawwassen ferry. Not sure we reach you? Ask us.`}
      />
      <TrustMarquee />
      <CoverageSection />
      <section className="bg-white pb-16" aria-labelledby="town-pages-title">
        <div className="container-x">
          <h2 id="town-pages-title" className="text-2xl text-ink sm:text-3xl">Freight by town</h2>
          <ul className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              { label: 'Nanaimo freight delivery', to: '/freight/nanaimo' },
              { label: 'Victoria freight delivery', to: '/freight/victoria' },
              { label: 'Nanaimo to Vancouver freight', to: '/mainland-freight' },
            ].map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="card card-hover flex items-center justify-between p-5 font-semibold text-ink">
                  {l.label}
                  <ArrowRight className="size-4 text-crimson" aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <RoadDivider rounded={false} />
      <CtaBand />
    </>
  )
}
