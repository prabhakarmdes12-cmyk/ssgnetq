import Reveal from 'app/components/marketing/Reveal';
import TrendChart from 'app/components/marketing/TrendChart';
import { Icon } from 'app/components/marketing/icons';
import {
  performanceSeries,
  platformAlerts,
  platformStatuses,
} from 'app/data/home-content';

const overviewPoints = [
  {
    icon: 'layers',
    title: 'One operational surface',
    copy: 'Bring cloud, infrastructure, identity, and security signals into one decision layer.',
  },
  {
    icon: 'shield',
    title: 'Security-led visibility',
    copy: 'Track posture, active alerts, and remediation progress without jumping between tools.',
  },
  {
    icon: 'pulse',
    title: 'Live performance intelligence',
    copy: 'Understand uptime, latency, and capacity behavior in a view built for action.',
  },
];

const widgetMetrics = [
  { label: 'Connected estates', value: '42', tone: 'cyan' },
  { label: 'Policies enforced', value: '148', tone: 'blue' },
  { label: 'Mean response', value: '12ms', tone: 'green' },
  { label: 'Threat queues', value: '03', tone: 'amber' },
];

const healthRows = [
  { name: 'Core network fabric', state: 'Healthy', tone: 'green' },
  { name: 'Identity layer', state: 'Monitoring', tone: 'amber' },
  { name: 'Backup readiness', state: 'Verified', tone: 'green' },
  { name: 'Edge endpoints', state: 'Stable', tone: 'green' },
];

function WarningIcon({ className = '' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
      className={className}
    >
      <path d="m12 4 8 14H4L12 4Z" />
      <path d="M12 9v4.5" />
      <path d="M12 17h.01" />
    </svg>
  );
}

function StatusPill({ tone, children }) {
  return <span className={`intelligence-status-pill tone-${tone}`}>{children}</span>;
}

export default function UnifiedPlatformSection({ id = 'platform' }) {
  return (
    <section className="platform-intelligence section-anchor" id={id}>
      <div className="platform-intelligence-layout">
        <Reveal className="platform-intelligence-copy" threshold={0.08}>
          <p className="eyebrow">Platform</p>
          <h2>Unified IT Intelligence Platform</h2>
          <p className="platform-intelligence-lede">
            Monitor, manage, and secure your entire IT ecosystem from a single
            interface.
          </p>

          <div className="platform-intelligence-points">
            {overviewPoints.map((point) => (
              <article
                key={point.title}
                className="platform-intelligence-point glass-card interactive-card"
              >
                <div className="platform-intelligence-point-icon">
                  <Icon name={point.icon} className="platform-intelligence-icon" />
                </div>
                <div>
                  <h3>{point.title}</h3>
                  <p>{point.copy}</p>
                </div>
              </article>
            ))}
          </div>
        </Reveal>

        <Reveal className="platform-intelligence-visual" delay={120} threshold={0.08}>
          <div className="intelligence-dashboard glass-card">
            <div className="intelligence-dashboard-topbar">
              <div>
                <span className="badge">SSG NetQ Platform</span>
                <strong>Unified Operations View</strong>
              </div>
              <StatusPill tone="green">All systems monitored</StatusPill>
            </div>

            <div className="intelligence-widget-row">
              {widgetMetrics.map((widget) => (
                <article
                  key={widget.label}
                  className="intelligence-widget interactive-card"
                >
                  <span className={`widget-dot tone-${widget.tone}`} />
                  <p>{widget.label}</p>
                  <strong>{widget.value}</strong>
                </article>
              ))}
            </div>

            <div className="intelligence-board-grid">
              <article className="intelligence-panel intelligence-chart-panel interactive-card">
                <div className="intelligence-panel-head">
                  <div>
                    <span className="badge">Performance / uptime</span>
                    <h3>Performance and service availability stay visible in real time.</h3>
                  </div>
                  <StatusPill tone="cyan">99.9% uptime</StatusPill>
                </div>

                <TrendChart
                  points={performanceSeries}
                  label="Unified platform performance trend"
                  tone="violet"
                />

                <div className="intelligence-chart-meta">
                  <span>Traffic and latency trend</span>
                  <span>Updated every 30 seconds</span>
                </div>
              </article>

              <div className="intelligence-side-stack">
                <article className="intelligence-panel intelligence-status-panel interactive-card">
                  <div className="intelligence-card-head">
                    <span className="intelligence-card-icon tone-green">
                      <Icon name="pulse" className="intelligence-card-symbol" />
                    </span>
                    <div>
                      <span className="badge">System health</span>
                      <h3>Healthy operating baseline across critical services.</h3>
                    </div>
                  </div>

                  <div className="intelligence-status-list">
                    {healthRows.map((item) => (
                      <div key={item.name} className="intelligence-status-row">
                        <span>{item.name}</span>
                        <StatusPill tone={item.tone}>{item.state}</StatusPill>
                      </div>
                    ))}
                  </div>
                </article>

                <article className="intelligence-panel intelligence-alert-panel interactive-card">
                  <div className="intelligence-card-head">
                    <span className="intelligence-card-icon tone-amber">
                      <WarningIcon className="intelligence-card-symbol" />
                    </span>
                    <div>
                      <span className="badge">Threat alerts</span>
                      <h3>Warnings surface with context and remediation status.</h3>
                    </div>
                  </div>

                  <div className="intelligence-alert-list">
                    {platformAlerts.slice(0, 3).map((alert, index) => (
                      <div key={alert.title} className="intelligence-alert-item">
                        <div className="intelligence-alert-item-head">
                          <StatusPill tone={index === 0 ? 'amber' : 'green'}>
                            {alert.status}
                          </StatusPill>
                          <strong>{alert.title}</strong>
                        </div>
                        <p>{alert.copy}</p>
                      </div>
                    ))}
                  </div>
                </article>
              </div>
            </div>

            <div className="intelligence-footer-strip">
              {platformStatuses.map((status) => (
                <div key={status.name} className="intelligence-footer-item">
                  <span>{status.name}</span>
                  <StatusPill tone="green">{status.state}</StatusPill>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
