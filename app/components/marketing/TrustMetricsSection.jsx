import Image from 'next/image';

import Reveal from 'app/components/marketing/Reveal';
import CountUpValue from 'app/components/marketing/CountUpValue';
import { trustedLogos, trustStats } from 'app/data/home-content';

function TrustStatCard({ stat, delay }) {
  return (
    <Reveal
      as="article"
      className="trust-stat-card glass-card interactive-card"
      delay={delay}
    >
      <CountUpValue
        value={stat.value}
        decimals={stat.decimals ?? 0}
        prefix={stat.prefix}
        suffix={stat.suffix}
        className="trust-stat-value"
      />
      <span className="trust-stat-label">{stat.label}</span>
    </Reveal>
  );
}

export default function TrustMetricsSection({ id = 'trust' }) {
  return (
    <section className="trust-metrics-section section-anchor" id={id}>
      <Reveal className="trust-metrics-shell" threshold={0.08}>
        <div className="trust-metrics-head">
          <div>
            <p className="eyebrow">Trust & Metrics</p>
            <h2>Trusted by Modern Enterprises</h2>
          </div>
          <p className="trust-metrics-copy">
            Delivering secure, scalable IT solutions across industries.
          </p>
        </div>

        <div className="trust-logo-strip">
          {trustedLogos.map((logo, index) => (
            <div key={logo} className="trust-logo-tile glass-card">
              <Image
                src={logo}
                alt={`Enterprise client logo ${index + 1}`}
                fill
                sizes="(max-width: 720px) 42vw, (max-width: 1080px) 28vw, 14vw"
                className="trust-logo-image"
              />
            </div>
          ))}
        </div>

        <div className="trust-stat-grid">
          {trustStats.map((stat, index) => (
            <TrustStatCard
              key={stat.label}
              stat={stat}
              delay={index * 90}
            />
          ))}
        </div>
      </Reveal>
    </section>
  );
}
