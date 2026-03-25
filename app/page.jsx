import Image from 'next/image';

import BrandMark from 'app/components/marketing/BrandMark';
import Reveal from 'app/components/marketing/Reveal';
import SectionIntro from 'app/components/marketing/SectionIntro';
import SignalSystem from 'app/components/marketing/SignalSystem';
import TrendChart from 'app/components/marketing/TrendChart';
import { Icon } from 'app/components/marketing/icons';
import {
  heroStats,
  industries,
  operationalChallenges,
  performanceSeries,
  platformAlerts,
  platformStats,
  platformStatuses,
  platformTimeline,
  principles,
  proofMetrics,
  solutionCards,
  trustedLogos,
  uptimeBars,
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

function TrustMetricCard({ metric, delay }) {
  return (
    <Reveal as="article" className="trust-metric-card glass-card" delay={delay}>
      <strong>{metric.value}</strong>
      <span>{metric.label}</span>
      <p>{metric.copy}</p>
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
          <Reveal className="hero-copy" threshold={0.08}>
            <p className="eyebrow">Enterprise Cloud, Cybersecurity and Managed Operations</p>
            <h1>Run enterprise infrastructure with platform-grade clarity.</h1>
            <p className="lede">
              SSG NetQ helps high-availability teams modernize cloud, harden
              security, and operate critical systems through one disciplined
              command layer.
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

        <Reveal as="section" className="trusted-band section-anchor" id="trust">
          <div className="trusted-band-head">
            <div>
              <p className="eyebrow">Trusted by enterprises</p>
              <h2>Trusted by enterprises running critical systems and complex environments.</h2>
            </div>
            <p>
              Built for regulated, distributed, and always-on environments where
              resilience, visibility, and response are non-negotiable.
            </p>
          </div>

          <div className="logo-wall">
            {trustedLogos.map((logo, index) => (
              <div key={logo} className="logo-card glass-card">
                <Image
                  src={logo}
                  alt={`SSG NetQ enterprise client logo ${index + 1}`}
                  fill
                  sizes="(max-width: 720px) 40vw, (max-width: 1080px) 20vw, 10vw"
                  className="logo-image"
                />
              </div>
            ))}
          </div>

          <div className="trust-metrics-grid">
            {proofMetrics.map((metric, index) => (
              <TrustMetricCard
                key={metric.label}
                metric={metric}
                delay={index * 80}
              />
            ))}
          </div>
        </Reveal>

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

        <section className="platform section-anchor" id="platform">
          <Reveal>
            <SectionIntro
              eyebrow="Platform Dashboard"
              title="A premium command center for performance, uptime, and security posture."
              description="A unified view of performance, uptime, security alerts, and system health for teams managing business-critical operations."
            />
          </Reveal>

          <div className="platform-layout">
            <Reveal className="dashboard-shell glass-card" threshold={0.08}>
              <div className="dashboard-topbar">
                <div className="dashboard-topbar-copy">
                  <span className="badge">SSG NetQ Platform</span>
                  <strong>Enterprise Operations Overview</strong>
                </div>
                <span className="status-pill">All systems monitored</span>
              </div>

              <div className="dashboard-stat-grid">
                {platformStats.map((stat) => (
                  <article key={stat.label} className="dashboard-stat-card">
                    <span>{stat.label}</span>
                    <strong>{stat.value}</strong>
                    <p>{stat.detail}</p>
                  </article>
                ))}
              </div>

              <div className="dashboard-main-grid">
                <article className="dashboard-panel dashboard-chart-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="badge">Performance graph</span>
                      <h3>Traffic, uptime, and response stay within guardrails.</h3>
                    </div>
                    <span className="panel-trend">+18% stability</span>
                  </div>

                  <TrendChart
                    points={performanceSeries}
                    label="Performance and uptime chart"
                    tone="violet"
                  />

                  <div className="chart-footer">
                    <span>Global edge and core systems</span>
                    <span>Updated every 30 seconds</span>
                  </div>
                </article>

                <article className="dashboard-panel dashboard-alert-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="badge">Security alerts</span>
                      <h3>Incidents move from detection to containment faster.</h3>
                    </div>
                  </div>

                  <div className="alert-list">
                    {platformAlerts.map((alert) => (
                      <div key={alert.title} className="alert-item">
                        <div className="alert-item-head">
                          <span>{alert.status}</span>
                          <strong>{alert.title}</strong>
                        </div>
                        <p>{alert.copy}</p>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="dashboard-panel dashboard-uptime-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="badge">Uptime graph</span>
                      <h3>Availability trends stay visible at a glance.</h3>
                    </div>
                  </div>

                  <div className="uptime-bars">
                    {uptimeBars.map((bar) => (
                      <div key={bar.label} className="uptime-bar-item">
                        <span
                          className="uptime-bar"
                          style={{ '--bar-height': `${bar.value}%` }}
                        />
                        <strong>{bar.value}%</strong>
                        <p>{bar.label}</p>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="dashboard-panel dashboard-status-panel">
                  <div className="panel-heading">
                    <div>
                      <span className="badge">System status</span>
                      <h3>Critical services stay aligned and audit-ready.</h3>
                    </div>
                  </div>

                  <div className="status-card-grid">
                    {platformStatuses.map((status) => (
                      <div key={status.name} className="status-card">
                        <span>{status.name}</span>
                        <strong>{status.state}</strong>
                      </div>
                    ))}
                  </div>

                  <div className="timeline">
                    {platformTimeline.map((item) => (
                      <div key={`${item.time}-${item.event}`} className="timeline-row">
                        <span>{item.time}</span>
                        <p>{item.event}</p>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </Reveal>

            <Reveal className="platform-aside" delay={140} threshold={0.08}>
              <article className="glass-card platform-note">
                <span className="badge">Operational clarity</span>
                <h3>Give teams one clear view of performance, risk, and system health.</h3>
                <p>
                  From daily monitoring to executive reporting, the platform helps
                  teams understand what is happening, what changed, and where
                  action is needed most.
                </p>
              </article>

              <article className="glass-card platform-note">
                <span className="badge">At a glance</span>
                <ul className="bullet-list compact-list">
                  <li>Performance and uptime trends across critical workloads</li>
                  <li>Security alerts with clear remediation status</li>
                  <li>System health indicators for daily operational readiness</li>
                </ul>
              </article>

              <a href="#contact" className="button button-secondary button-block">
                Talk to an Expert
              </a>
            </Reveal>
          </div>
        </section>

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
