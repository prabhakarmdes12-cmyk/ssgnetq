import React from 'react';

const logoPartners = ['Helix Tech', 'Northwind Finance', 'Arbor Group', 'Lattice Grid', 'Vanguard Health'];
const solutions = [
  {
    title: 'Cloud Resilience',
    description: 'Global multi-region infrastructure with autonomous failover and cost intelligence.',
    metric: '99.999% uptime',
  },
  {
    title: 'Cyber Defense',
    description: 'AI-powered threat telemetry, zero-trust enforcement, and SOC-led remediation.',
    metric: '154 threats neutralized/day',
  },
  {
    title: 'Digital Infrastructure',
    description: 'Composable networking, storage, and compute delivered as a managed platform.',
    metric: '120+ datacenters orchestrated',
  },
];

const platformCards = [
  {
    title: 'Mission Control',
    description: 'Live operational canvas with predictive alerts, topology, and runbooks.',
    stat: '3s to detect drift',
  },
  {
    title: 'Security Fabric',
    description: 'Unified policy engine with adaptive micro-segmentation and compliance paths.',
    stat: 'ISO 27001 + SOC2',
  },
  {
    title: 'Cloud Pulse',
    description: 'Spend analytics, rightsizing AI, and carbon-aware cost models.',
    stat: '45% cost efficiency',
  },
];

const caseStudies = [
  {
    title: 'Global Bank',
    snippet: 'Cut incident triage time by 82% while running cross-border migrations.',
    outcome: 'Industry: Financial Services',
  },
  {
    title: 'Utility Conglomerate',
    snippet: 'Scaled edge IoT security across 5,000+ substations with zero breaches.',
    outcome: 'Industry: Energy & Utilities',
  },
  {
    title: 'Healthcare Alliance',
    snippet: 'Implemented secure hybrid cloud backbone for 8 hospitals in 12 weeks.',
    outcome: 'Industry: Healthcare',
  },
];

const whyPoints = [
  {
    title: 'Enterprise-grade controls',
    copy: 'Granular RBAC, immutable audits, and compliance automation baked into every engagement.',
  },
  {
    title: 'Futuristic intelligence',
    copy: 'Continuous AI observations anticipate risk vectors and orchestrate preventive action.',
  },
  {
    title: 'Trusted partners',
    copy: 'Advisory teams co-build with your architects to embed our platform within your workflows.',
  },
];

const App = () => {
  return (
    <div className= site-shell>
      <div className=aurora aria-hidden />
      <div className=grid-overlay aria-hidden>
        {Array.from({ length: 40 }).map((_, index) => (
          <span key={grid-} className=grid-dot />
        ))}
      </div>

      <header className=site-header>
        <div className=brand-mark>electronix</div>
        <nav>
          <a href=#solutions>Solutions</a>
          <a href=#platform>Platform</a>
          <a href=#cases>Case Studies</a>
          <a href=#insights>Insights</a>
          <a href=#contact className=pill>
            Talk to an Architect
          </a>
        </nav>
      </header>

      <main>
        <section className=hero id=top>
          <div className=hero-content>
            <p className=eyebrow>Enterprise IT | Cloud | Cybersecurity</p>
            <h1>
              Infrastructure intelligence for the next era of secure cloud operations.
            </h1>
            <p className=lede>
              We architect, operate, and defend cloud-native infra with AI-assisted
              automation, always-on response, and human-led advisory.
            </p>
            <div className=hero-ctas>
              <button className=primary>Book a mission briefing</button>
              <button className=ghost>View live architecture</button>
            </div>
            <div className=hero-stats>
              <div>
                <span>2,400+</span>
                <p>Global endpoints orchestrated</p>
              </div>
              <div>
                <span>12ms</span>
                <p>Average command latency</p>
              </div>
              <div>
                <span>17</span>
                <p>Global SOCs connected</p>
              </div>
            </div>
          </div>
          <div className=network-visual>
            <div className=network-core />
            <div className=network-prefix />
            <div className=network-path />
            <div className=node-grid>
              {Array.from({ length: 12 }).map((_, index) => (
                <span key={
ode-} className=node />
              ))}
            </div>
          </div>
        </section>

        <section className=trusted>
          <h3>Trusted by enterprises scaling at speed</h3>
          <div className=logo-row>
            {logoPartners.map((logo) => (
              <div key={logo} className=logo-chip>
                {logo}
              </div>
            ))}
          </div>
        </section>

        <section className=solutions id=solutions>
          <header>
            <p className=eyebrow>Solutions</p>
            <h2>Composable security, cloud, and infrastructure services.</h2>
            <p>Mix and match guided services, managed platforms, and SOC-level defense.</p>
          </header>
          <div className=solution-grid>
            {solutions.map((solution) => (
              <article key={solution.title} className=solution-card>
                <div className=card-top>
                  <span className=metric>{solution.metric}</span>
                  <h3>{solution.title}</h3>
                </div>
                <p>{solution.description}</p>
                <button className=link-btn>Explore {solution.title}</button>
              </article>
            ))}
          </div>
        </section>

        <section className=platform id=platform>
          <header>
            <p className=eyebrow>Platform</p>
            <h2>Command your estate from a holographic control plane.</h2>
          </header>
          <div className=platform-shell>
            <div className=platform-dashboard>
              <div className=dashboard-top>
                <span>Mission Control</span>
                <div className=pulse-line />
              </div>
              <div className=dashboard-body>
                <div className=dashboard-panel>
                  <p className=panel-label>Cloud availability</p>
                  <strong>99.9998%</strong>
                  <p className=panel-detail>Across 8 regions + edge nodes</p>
                </div>
                <div className=dashboard-panel>
                  <p className=panel-label>Threat queue</p>
                  <strong>4 active</strong>
                  <p className=panel-detail>AI triage + SOC analyst</p>
                </div>
                <div className=dashboard-panel>
                  <p className=panel-label>Latency</p>
                  <strong>12ms</strong>
                  <p className=panel-detail>Command API + orchestration</p>
                </div>
              </div>
              <div className=dashboard-footer>
                <p>Live topology • Auto-heal • Compliance trace</p>
                <button className=ghost>Drive the dashboard</button>
              </div>
            </div>
            <div className=platform-cards>
              {platformCards.map((card) => (
                <article key={card.title} className=platform-card>
                  <div className=card-head>
                    <span className=badge>{card.stat}</span>
                    <h3>{card.title}</h3>
                  </div>
                  <p>{card.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className=cases id=cases>
          <header>
            <p className=eyebrow>Case Studies</p>
            <h2>Proof that trillion-dollar-grade runs are possible.</h2>
          </header>
          <div className=case-grid>
            {caseStudies.map((cs) => (
              <article key={cs.title} className=case-card>
                <div className=case-badge>{cs.outcome}</div>
                <h3>{cs.title}</h3>
                <p>{cs.snippet}</p>
                <button className=link-btn>Read briefing</button>
              </article>
            ))}
          </div>
        </section>

        <section className=why id=insights>
          <header>
            <p className=eyebrow>Why choose us</p>
            <h2>Trust, scale, security — engineered for complex enterprises.</h2>
          </header>
          <div className=why-grid>
            {whyPoints.map((point) => (
              <article key={point.title} className=why-card>
                <h3>{point.title}</h3>
                <p>{point.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className=cta id=contact>
          <div>
            <p className=eyebrow>Ready when you are</p>
            <h2>Let’s build your intelligent infrastructure nucleus.</h2>
            <p>Share your objectives and we will respond with a tailored briefing and roadmap.</p>
          </div>
          <button className=primary>Talk to an enterprise architect</button>
        </section>
      </main>

      <footer className=site-footer>
        <div>
          <strong>Electronix</strong>
          <p>Cloud, cybersecurity, and infrastructure orchestration across every surface.</p>
        </div>
        <div className=footer-links>
          <a href=#solutions>Solutions</a>
          <a href=#platform>Platform</a>
          <a href=#cases>Case Studies</a>
          <a href=#contact>Contact</a>
        </div>
        <div className=footer-meta>
          <p>© {new Date().getFullYear()} Electronix. Designed for resilient scale.</p>
          <p>Global HQ • +1 (415) 555-0102 • hello@electronix.com</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
