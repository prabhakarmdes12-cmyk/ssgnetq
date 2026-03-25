import BrandMark from 'app/components/marketing/BrandMark';
import TrustMetricsSection from 'app/components/marketing/TrustMetricsSection';
import Reveal from 'app/components/marketing/Reveal';
import SectionIntro from 'app/components/marketing/SectionIntro';
import SignalSystem from 'app/components/marketing/SignalSystem';
import TrendChart from 'app/components/marketing/TrendChart';
import UnifiedPlatformSection from 'app/components/marketing/UnifiedPlatformSection';
import { Icon } from 'app/components/marketing/icons';
import {
  heroStats,
  industries,
  operationalChallenges,
  performanceSeries,
  platformAlerts,
  platformStatuses,
  principles,
  proofMetrics,
  solutionCards,
} from 'app/data/home-content';

function HeroStatCard({ stat, delay }) {
  return (
    <Reveal as="article" className="hero-stat-card glass-card" delay={delay}>
      <strong>{stat.value}</strong>
      <span>{stat.label}</span>
      <p>{stat.copy}</p>
    </Reveal>
  );
}

function SolutionCard({ solution, delay }) {
  return (
    <Reveal as="article" className="solution-card glass-card interactive-card" delay={delay}>
      <div className="solution-icon-wrap">
        <Icon name={solution.icon} className="solution-icon" />
      </div>
      <div className="solution-copy">
        <h3>{solution.title}</h3>
        <p>{solution.benefit}</p>
      </div>
      <div className="solution-tags">
        {solution.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </Reveal>
  );
}

export default function HomePage() {
  return (
    <div className="site-shell">
      <div className="aurora aurora-primary" aria-hidden />
      <div className="aurora aurora-secondary" aria-hidden />
      <div className="grid-overlay" aria-hidden />
      <div className="gradient-ribbon" aria-hidden />

      <header className="site-header">
        <a href="#top" className="brand-mark">
          <BrandMark compact />
          <span className="sr-only">SSG NetQ</span>
        </a>

        <nav className="site-nav" aria-label="Primary">
          <div className="site-nav-links">
            <a href="#solutions">Solutions</a>
            <a href="#platform">Platform</a>
            <a href="#proof">Proof</a>
          </div>
          <a href="#contact" className="button button-nav">
            <span className="nav-cta-label nav-cta-label-desktop">
              Get Enterprise Consultation
            </span>
            <span className="nav-cta-label nav-cta-label-mobile">Consultation</span>
          </a>
        </nav>
      </header>

      <main>
        <section className="hero section-anchor" id="top">
          <Reveal className="hero-copy hero-copy-shell" threshold={0.04}>
            <div className="hero-copy-ambient" aria-hidden>
              <span className="hero-orb hero-orb-primary" />
              <span className="hero-orb hero-orb-secondary" />
              <span className="hero-light-line hero-light-line-a" />
              <span className="hero-light-line hero-light-line-b" />
            </div>

            <p className="eyebrow hero-eyebrow">
              Enterprise Infrastructure, Security, and Managed Operations
            </p>
            <h1>Powering Secure, Scalable Enterprise IT</h1>
            <p className="lede">
              We architect, secure, and manage mission-critical IT
              infrastructure for modern enterprises.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="button button-primary">
                Get Enterprise Consultation
              </a>
              <a href="#contact" className="button button-secondary">
                Talk to an Expert
              </a>
            </div>

            <div className="hero-stat-grid">
              {heroStats.map((stat, index) => (
                <HeroStatCard
                  key={stat.label}
                  stat={stat}
                  delay={120 + index * 90}
                />
              ))}
            </div>
          </Reveal>

          <Reveal className="hero-stage" delay={120} threshold={0.08}>
            <SignalSystem className="signal-system-hero" />
            <div className="hero-stage-glow" aria-hidden />

            <div className="hero-console glass-card">
              <div className="console-topbar">
                <div className="console-chip">
                  <span className="status-dot" />
                  <span>SSG NetQ Command Layer</span>
                </div>
                <span className="status-pill">Live signal</span>
              </div>

              <div className="console-grid">
                <article className="console-card console-card-chart">
                  <span className="badge">Performance and uptime</span>
                  <strong>Operational signal: healthy</strong>
                  <p>
                    Telemetry stays unified across cloud, security, and
                    infrastructure operations.
                  </p>
                  <TrendChart
                    points={performanceSeries}
                    label="Operational performance trend"
                    className="hero-trend"
                  />
                  <div className="chart-meta">
                    <span>72 hour trend</span>
                    <span>12ms avg response</span>
                  </div>
                </article>

                <article className="console-card console-card-status">
                  <span className="badge">System status</span>
                  <div className="status-list">
                    {platformStatuses.slice(0, 3).map((status) => (
                      <div key={status.name} className="status-row">
                        <span>{status.name}</span>
                        <strong>{status.state}</strong>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="console-card console-card-feed">
                  <span className="badge">Security alerts</span>
                  <div className="mini-feed">
                    {platformAlerts.slice(0, 2).map((alert) => (
                      <div key={alert.title} className="mini-feed-item">
                        <span>{alert.status}</span>
                        <p>{alert.title}</p>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </div>

            <div className="floating-chip floating-chip-top">24/7 monitoring</div>
            <div className="floating-chip floating-chip-bottom">Policy drift auto-remediated</div>
          </Reveal>
        </section>

        <TrustMetricsSection />

        <Reveal as="section" className="overview section-anchor section-surface">
          <SectionIntro
            eyebrow="Operating Reality"
            title="More tooling does not fix enterprise risk. Better operating design does."
            description="SSG NetQ connects architecture, security, observability, and managed support into one operating model so teams can scale without fragmentation."
          />

          <div className="overview-grid">
            <article className="glass-card overview-card challenge-card">
              <span className="badge">Where teams lose velocity</span>
              <ul className="bullet-list">
                {operationalChallenges.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </article>

            <article className="glass-card overview-card narrative-card">
              <span className="badge">What changes with SSG NetQ</span>
              <h3>One accountable layer for cloud, cyber, and infrastructure operations.</h3>
              <p>
                We replace isolated projects with a platform-led delivery motion
                that gives operators, leadership, and security teams a shared
                view of posture, performance, and risk.
              </p>

              <div className="narrative-points">
                <div>
                  <strong>Architected for resilience</strong>
                  <span>Hybrid and multi-cloud environments designed to stay stable under load.</span>
                </div>
                <div>
                  <strong>Governed for trust</strong>
                  <span>Policy, compliance, and reporting built into the operational baseline.</span>
                </div>
                <div>
                  <strong>Operated with live visibility</strong>
                  <span>Continuous monitoring and managed response when availability matters most.</span>
                </div>
              </div>
            </article>
          </div>
        </Reveal>

        <section className="solutions section-anchor" id="solutions">
          <Reveal>
            <SectionIntro
              eyebrow="Solutions"
              title="Cloud, cybersecurity, and infrastructure services built for measurable outcomes."
              description="From architecture to managed operations, every engagement is designed to improve resilience, visibility, security posture, and operational control."
            />
          </Reveal>

          <div className="solution-grid">
            {solutionCards.map((solution, index) => (
              <SolutionCard
                key={solution.title}
                solution={solution}
                delay={index * 80}
              />
            ))}
          </div>
        </section>

        <UnifiedPlatformSection />

        <section className="industries section-anchor" id="industries">
          <Reveal>
            <SectionIntro
              eyebrow="Industries"
              title="Built for sectors where downtime, risk, and compliance have real cost."
              description="Aligned to industries where resilience, security, and governance shape every technology decision."
            />
          </Reveal>

          <div className="industry-grid">
            {industries.map((industry, index) => (
              <Reveal
                key={industry.title}
                as="article"
                className="industry-card glass-card interactive-card"
                delay={index * 80}
              >
                <span className="badge">Sector</span>
                <h3>{industry.title}</h3>
                <p>{industry.copy}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="proof section-anchor" id="proof">
          <Reveal>
            <SectionIntro
              eyebrow="Proof"
              title="Trust is earned through uptime, responsiveness, and calm execution."
              description="Measured outcomes, disciplined operations, and delivery experience across business-critical environments."
            />
          </Reveal>

          <div className="proof-grid">
            <div className="proof-metric-stack">
              {proofMetrics.map((metric, index) => (
                <Reveal
                  key={metric.label}
                  as="article"
                  className="proof-metric-card glass-card"
                  delay={index * 80}
                >
                  <strong>{metric.value}</strong>
                  <span>{metric.label}</span>
                  <p>{metric.copy}</p>
                </Reveal>
              ))}
            </div>

            <Reveal as="article" className="case-study glass-card" delay={140}>
              <div className="case-study-head">
                <span className="badge">Case study snapshot</span>
                <h3>Financial services modernization with security-led operations.</h3>
                <p>
                  SSG NetQ replaced reactive firefighting with a controlled
                  operating posture across cloud, cybersecurity, and core systems.
                </p>
              </div>

              <div className="case-study-grid">
                <div>
                  <span className="badge">Challenge</span>
                  <p>
                    Recurring downtime, fragmented tooling, and rising risk exposure
                    across customer-facing systems.
                  </p>
                </div>
                <div>
                  <span className="badge">Response</span>
                  <p>
                    Cloud architecture redesign, security hardening, and managed
                    monitoring with incident ownership.
                  </p>
                </div>
                <div>
                  <span className="badge">Outcome</span>
                  <p>
                    Stronger uptime, faster response, and leadership-ready
                    visibility into posture and performance.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        <section className="principles section-anchor" id="why-us">
          <Reveal>
            <SectionIntro
              eyebrow="Why SSG NetQ"
              title="Built for enterprises that need depth, discipline, and accountability."
              description="SSG NetQ brings architecture, cybersecurity, and managed operations together so leadership teams can rely on one accountable operating partner."
            />
          </Reveal>

          <div className="principle-grid">
            {principles.map((principle, index) => (
              <Reveal
                key={principle.id}
                as="article"
                className="principle-card glass-card interactive-card"
                delay={index * 80}
              >
                <span className="principle-index">{principle.id}</span>
                <h3>{principle.title}</h3>
                <p>{principle.copy}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <Reveal as="section" className="cta section-anchor" id="contact" threshold={0.08}>
          <div className="cta-copy">
            <p className="eyebrow">Closing CTA</p>
            <h2>Design the enterprise operating layer your business can trust under pressure.</h2>
            <p>
              Speak with SSG NetQ to design a secure, scalable operating model
              for your cloud, cybersecurity, and infrastructure priorities.
            </p>
            <div className="cta-points">
              <span>Cloud architecture</span>
              <span>Cybersecurity</span>
              <span>Infrastructure operations</span>
              <span>Managed support</span>
            </div>
          </div>

          <div className="cta-actions">
            <a href="#contact" className="button button-primary">
              Get Enterprise Consultation
            </a>
            <a href="#contact" className="button button-secondary">
              Talk to an Expert
            </a>
          </div>
        </Reveal>
      </main>

      <footer className="site-footer">
        <div className="footer-brand">
          <BrandMark />
          <p>
            Cloud, cybersecurity, and infrastructure operations designed for
            enterprises that need resilience to look intentional.
          </p>
        </div>

        <div className="footer-links">
          <a href="#solutions">Solutions</a>
          <a href="#platform">Platform</a>
          <a href="#proof">Proof</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-meta">
          <p>&copy; {new Date().getFullYear()} SSG NetQ. Built for resilient enterprise operations.</p>
          <p>Enterprise cloud | Cybersecurity | Managed infrastructure</p>
        </div>
      </footer>
    </div>
  );
}
