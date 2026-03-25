import Image from 'next/image';

const trustedLogos = [
  '/clients/client-1.jpg',
  '/clients/client-2.jpg',
  '/clients/client-3.jpg',
  '/clients/client-4.jpg',
  '/clients/client-5.jpg',
  '/clients/client-6.jpg',
  '/clients/client-7.jpg',
  '/clients/client-8.jpg',
  '/clients/client-9.jpg',
  '/clients/client-10.jpg',
  '/clients/client-11.jpg',
  '/clients/client-12.jpg',
  '/clients/client-13.jpg',
  '/clients/client-14.jpg',
  '/clients/client-15.jpg',
];

const problems = [
  'Fragmented infrastructure estates',
  'Security blind spots across environments',
  'Downtime risk in critical operations',
  'Scaling pressure without operational clarity',
];

const capabilities = [
  {
    title: 'Cloud Command',
    description:
      'Build a cloud and infrastructure estate designed to move fast under pressure, stay performant, and remain visible at every layer.',
    items: [
      'Hybrid and multi-cloud architecture',
      'Infrastructure modernization and migration',
      'Performance, uptime, and cost control',
    ],
  },
  {
    title: 'Cyber Defense and Managed Operations',
    description:
      'Operate with the confidence of a continuously defended environment, backed by expert monitoring, response discipline, and operational support.',
    items: [
      'Threat defense and response',
      'Compliance and posture management',
      '24/7 monitoring and managed support',
    ],
  },
];

const industries = [
  {
    title: 'BFSI',
    copy: 'Resilience, auditability, and control for systems that cannot fail quietly.',
  },
  {
    title: 'Healthcare',
    copy: 'Protected workloads and dependable uptime for care delivery and patient data.',
  },
  {
    title: 'Manufacturing',
    copy: 'Secure distributed operations from plant systems to cloud intelligence layers.',
  },
  {
    title: 'Enterprise IT',
    copy: 'Governance and performance across large estates, teams, and critical workflows.',
  },
];

const proofMetrics = [
  { value: '99.99%', label: 'Operational uptime' },
  { value: '40%', label: 'Fewer major incidents' },
  { value: '24/7', label: 'Monitoring coverage' },
];

const principles = [
  {
    id: '01',
    title: 'Technical depth that shows up in execution',
    copy:
      'We work at architecture level, operations level, and incident level, so strategy does not drift away from reality.',
  },
  {
    id: '02',
    title: 'Security discipline built into every layer',
    copy:
      'Cloud, infrastructure, and cybersecurity are treated as one operating problem, not separate projects with separate blind spots.',
  },
  {
    id: '03',
    title: 'Accountability that does not disappear after launch',
    copy:
      'From migration to managed support, we stay inside the system long enough to keep it stable, fast, and defended.',
  },
];

function SignalSystem({ className = '' }) {
  return (
    <div className={`signal-system ${className}`} aria-hidden>
      <span className="orbit orbit-1">
        <span className="orbit-dot" />
      </span>
      <span className="orbit orbit-2 orbit-reverse">
        <span className="orbit-dot" />
      </span>
      <span className="orbit orbit-3">
        <span className="orbit-dot" />
      </span>
      <span className="trace trace-a" />
      <span className="trace trace-b" />
      <span className="trace trace-c" />
    </div>
  );
}

function BrandMark({ compact = false }) {
  return (
    <span className={`brand-lockup${compact ? ' brand-lockup-compact' : ''}`}>
      <span className="brand-logo-wrap">
        <Image
          src="/ssgnetq-logo.webp"
          alt="SSG NetQ"
          fill
          sizes={compact ? '140px' : '180px'}
          className="brand-logo-image"
          priority
        />
      </span>
      {!compact && (
        <span className="brand-copy">
          <strong>SSG NetQ</strong>
          <span>Enterprise cloud, cybersecurity, and infrastructure operations</span>
        </span>
      )}
    </span>
  );
}

export default function HomePage() {
  return (
    <div className="site-shell">
      <div className="aurora" aria-hidden />
      <div className="grid-overlay" aria-hidden>
        {Array.from({ length: 40 }).map((_, index) => (
          <span key={`grid-${index}`} className="grid-dot" />
        ))}
      </div>

      <header className="site-header">
        <a href="#top" className="brand-mark">
          <BrandMark compact />
          <span className="sr-only">SSG NetQ</span>
        </a>
        <nav>
          <a href="#solutions">Solutions</a>
          <a href="#platform">Platform</a>
          <a href="#proof">Proof</a>
          <a href="#contact" className="pill">
            Get Enterprise Consultation
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-copy">
            <p className="eyebrow">
              Enterprise Cloud and Cybersecurity Intelligence Platform
            </p>
            <h1>
              Secure the stack.
              <br />
              Command the edge.
              <br />
              Scale without hesitation.
            </h1>
            <p className="lede">
              SSG NetQ architects the cloud, cyber, and infrastructure layer
              serious enterprises rely on when downtime, drift, and blind spots
              are unacceptable.
            </p>
            <div className="hero-ctas">
              <a href="#contact" className="primary">
                Get Enterprise Consultation
              </a>
              <a href="#platform" className="ghost">
                See the Platform
              </a>
            </div>
            <div className="hero-proof">
              <span>99.99% uptime</span>
              <span>24/7 operational cover</span>
              <span>40% fewer major incidents</span>
            </div>
          </div>

          <div className="hero-stage">
            <SignalSystem className="signal-system-hero" />
            <div className="hero-stage-panel hero-stage-primary">
              <span className="badge">Mission Control</span>
              <strong>Environment stable</strong>
              <p>Cloud, infrastructure, and cyber telemetry in one live layer.</p>
            </div>
            <div className="hero-stage-panel hero-stage-side">
              <span className="badge">Threat surface</span>
              <strong>4 active alerts</strong>
            </div>
            <div className="hero-stage-panel hero-stage-bottom">
              <span className="badge">Latency</span>
              <strong>12ms avg response</strong>
            </div>
          </div>
        </section>

        <section className="trusted">
          <p className="eyebrow">Trusted by enterprises across critical industries</p>
          <div className="trusted-grid">
            {trustedLogos.map((logo, index) => (
              <div key={logo} className="trusted-card">
                <Image
                  src={logo}
                  alt={`SSG NetQ valued customer logo ${index + 1}`}
                  fill
                  sizes="(max-width: 720px) 45vw, (max-width: 1180px) 28vw, 16vw"
                  className="trusted-logo-image"
                />
              </div>
            ))}
          </div>
        </section>

        <section className="manifesto" id="overview">
          <div className="section-intro">
            <p className="eyebrow">Operating Reality</p>
            <h2>Complex estates break where teams lose visibility.</h2>
          </div>
          <div className="manifesto-grid">
            <div className="manifesto-problems">
              <span className="badge">What slows enterprise IT down</span>
              <ul className="bullet-list">
                {problems.map((problem) => (
                  <li key={problem}>{problem}</li>
                ))}
              </ul>
            </div>
            <div className="manifesto-statement">
              <span className="badge">What SSG NetQ changes</span>
              <h3>One disciplined operating model for cloud, cyber, and infrastructure.</h3>
              <p>
                We unify design, security, operational response, and managed
                support so your teams can move decisively without losing control.
              </p>
            </div>
          </div>
        </section>

        <section className="capabilities" id="solutions">
          <div className="section-intro">
            <p className="eyebrow">Solutions</p>
            <h2>Two operating pillars. One resilient enterprise estate.</h2>
          </div>
          <div className="capability-grid">
            {capabilities.map((capability) => (
              <article key={capability.title} className="capability-card">
                <h3>{capability.title}</h3>
                <p>{capability.description}</p>
                <ul className="capability-list">
                  {capability.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="platform-feature" id="platform">
          <div className="section-intro platform-intro">
            <p className="eyebrow">Platform</p>
            <h2>The operating layer your teams never had.</h2>
            <p>
              A unified interface for signal, response, capacity, and control,
              built for leaders who need clarity before risk becomes disruption.
            </p>
          </div>

          <div className="platform-shell">
            <div className="platform-canvas">
              <SignalSystem className="signal-system-platform" />
              <div className="canvas-topbar">
                <span>SSG NetQ Command Center</span>
                <span className="canvas-status">Live telemetry</span>
              </div>

              <div className="canvas-layout">
                <div className="canvas-map">
                  <span className="badge">Infrastructure mesh</span>
                  <div className="map-cluster">
                    {Array.from({ length: 9 }).map((_, index) => (
                      <span
                        key={`map-node-${index}`}
                        className={`map-node map-node-${index + 1}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="canvas-alerts">
                  <span className="badge">Security alerts</span>
                  <ul>
                    <li>Identity anomaly isolated</li>
                    <li>Policy drift corrected</li>
                    <li>Endpoint risk contained</li>
                  </ul>
                </div>

                <div className="canvas-usage">
                  <span className="badge">Cloud usage</span>
                  <div className="usage-bars">
                    <span className="usage-bar usage-bar-1" />
                    <span className="usage-bar usage-bar-2" />
                    <span className="usage-bar usage-bar-3" />
                    <span className="usage-bar usage-bar-4" />
                  </div>
                </div>

                <div className="canvas-performance">
                  <span className="badge">Performance</span>
                  <strong>12ms average response</strong>
                  <p>Stable across core workloads and edge services.</p>
                </div>
              </div>
            </div>

            <div className="platform-notes">
              <div className="platform-note">
                <span className="badge">Control</span>
                <h3>See posture, performance, and cloud behavior in one view.</h3>
              </div>
              <div className="platform-note">
                <span className="badge">Action</span>
                <p>
                  Move from reactive triage to confident operational control with
                  one shared intelligence layer.
                </p>
              </div>
              <div className="platform-points">
                <p>Security alerts, system health, cloud usage, and performance graphs.</p>
                <p>Designed to brief operators, architects, and executive stakeholders alike.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="industries" id="industries">
          <div className="section-intro">
            <p className="eyebrow">Industries</p>
            <h2>Built for environments where downtime has consequences.</h2>
          </div>
          <div className="industry-list">
            {industries.map((industry) => (
              <article key={industry.title} className="industry-row">
                <h3>{industry.title}</h3>
                <p>{industry.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="proof" id="proof">
          <div className="section-intro">
            <p className="eyebrow">Proof</p>
            <h2>Measured in uptime. Remembered for calm under pressure.</h2>
          </div>

          <div className="proof-stage">
            <SignalSystem className="signal-system-proof" />

            <div className="proof-metrics">
              {proofMetrics.map((metric) => (
                <div key={metric.label} className="proof-metric">
                  <strong>{metric.value}</strong>
                  <p>{metric.label}</p>
                </div>
              ))}
            </div>

            <article className="case-story">
              <div className="case-story-head">
                <span className="badge">Case Study</span>
                <h3>Leading financial institution</h3>
                <p>
                  SSG NetQ replaced reactive firefighting with a controlled
                  operating posture across cloud, security, and core systems.
                </p>
              </div>

              <div className="case-story-grid">
                <div>
                  <span className="badge">Challenge</span>
                  <p>Recurring downtime and increasing security exposure across critical services.</p>
                </div>
                <div>
                  <span className="badge">Response</span>
                  <p>Cloud migration, security architecture, and managed operational oversight.</p>
                </div>
                <div>
                  <span className="badge">Outcome</span>
                  <p>99.9% uptime, stronger performance, and zero major security incidents.</p>
                </div>
              </div>
            </article>
          </div>
        </section>

        <section className="principles" id="why-us">
          <div className="section-intro">
            <p className="eyebrow">Why SSG NetQ</p>
            <h2>Built for leaders who cannot afford blind spots.</h2>
          </div>
          <div className="principles-list">
            {principles.map((principle) => (
              <article key={principle.id} className="principle-row">
                <span className="principle-index">{principle.id}</span>
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="cta" id="contact">
          <div>
            <p className="eyebrow">Next Step</p>
            <h2>Build the system your business can trust under pressure.</h2>
            <p>
              Let&apos;s design a secure, scalable operating layer for your cloud,
              cyber, and infrastructure priorities.
            </p>
          </div>
          <a href="#top" className="primary">
            Schedule a Consultation
          </a>
        </section>
      </main>

      <footer className="site-footer">
        <div>
          <BrandMark />
        </div>
        <div className="footer-links">
          <a href="#solutions">Solutions</a>
          <a href="#platform">Platform</a>
          <a href="#proof">Proof</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="footer-meta">
          <p>
            &copy; {new Date().getFullYear()} SSG NetQ. Built for resilient
            enterprise operations.
          </p>
          <p>Cloud | Cybersecurity | Infrastructure | Managed Support</p>
        </div>
      </footer>
    </div>
  );
}
