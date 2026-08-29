import './CriticalInfo.css';

const CRITICAL = [
  {
    tag: 'CON',
    cls: 'con',
    name: 'Constraint',
    icon: '⚠',
    desc: 'Hard system requirements — latency bounds, memory limits, SLA targets.',
    example: 'latency ≤ 200 ms',
  },
  {
    tag: 'DEC',
    cls: 'dec',
    name: 'Decision',
    icon: '✓',
    desc: 'Explicit configuration choices that must be honoured downstream.',
    example: 'pool_size = 32',
  },
];

const NON_CRITICAL = [
  { tag: 'COD', cls: 'cod', name: 'Code', icon: '</>', desc: 'Implementation artefacts and identifiers.', example: 'Alembic migration' },
  { tag: 'EQU', cls: 'equ', name: 'Equation', icon: '∑', desc: 'Mathematical or quantitative expressions.', example: 'throughput = 1000/latency' },
  { tag: 'ENT', cls: 'ent', name: 'Entity', icon: '◈', desc: 'Named systems, services, or libraries.', example: 'PostgreSQL' },
  { tag: 'STR', cls: 'str', name: 'Structure', icon: '⊞', desc: 'Relational or hierarchical information.', example: 'API → DB → Cache' },
];

export default function CriticalInfo() {
  return (
    <section className="section section--white critinfo" id="critical-info" aria-labelledby="critinfo-heading">
      <div className="container">
        <div className="critinfo__header">
          <span className="label label--amber">Critical Patch Protection</span>
          <h2 className="section-heading" id="critinfo-heading">
            What DSPM Protects
          </h2>
          <p className="section-sub">
            DSPM distinguishes between patch types that carry critical
            information and those that do not. The criticality flag determines
            which patches are immune to shadow filtering regardless of their
            utility score.
          </p>
        </div>

        <div className="critinfo__layout">
          {/* Critical column */}
          <div className="critinfo__col critinfo__col--critical">
            <div className="critinfo__col-header">
              <span className="critinfo__col-badge critinfo__col-badge--critical">
                <span aria-hidden="true">●</span> Critical
              </span>
              <p className="critinfo__col-note">
                Always retained under budget enforcement in current implementation.
              </p>
            </div>

            <div className="critinfo__cards">
              {CRITICAL.map((pt) => (
                <div key={pt.tag} className={`critinfo__card critinfo__card--${pt.cls}`}>
                  <div className="critinfo__card-top">
                    <div className="critinfo__card-icon" aria-hidden="true">{pt.icon}</div>
                    <div className={`patch-badge patch-badge--${pt.cls}`}>{pt.tag}</div>
                  </div>
                  <h3 className="critinfo__card-name">{pt.name}</h3>
                  <p className="critinfo__card-desc">{pt.desc}</p>
                  <div className="critinfo__card-example">
                    <code>{pt.example}</code>
                  </div>
                </div>
              ))}
            </div>

            <div className="critinfo__survival">
              <div className="critinfo__survival-bar">
                <div className="critinfo__survival-fill" style={{ width: '100%' }} />
              </div>
              <div className="critinfo__survival-label">
                <span className="critinfo__survival-val">100%</span>
                <span className="critinfo__survival-desc">
                  critical-patch survival under tested configurations
                </span>
              </div>
              <p className="critinfo__survival-caveat">
                Current experiments report 100% critical-patch survival under the
                tested configurations. This does not guarantee every atomic fact
                is preserved in all cases.
              </p>
            </div>
          </div>

          {/* Divider */}
          <div className="critinfo__divider" aria-hidden="true">
            <div className="critinfo__divider-line" />
            <span className="critinfo__divider-label">vs.</span>
            <div className="critinfo__divider-line" />
          </div>

          {/* Non-critical column */}
          <div className="critinfo__col critinfo__col--noncritical">
            <div className="critinfo__col-header">
              <span className="critinfo__col-badge critinfo__col-badge--noncritical">
                <span aria-hidden="true">○</span> Non-Critical
              </span>
              <p className="critinfo__col-note">
                Subject to shadow filtering when budget is tight. Utility score determines survival.
              </p>
            </div>

            <div className="critinfo__cards critinfo__cards--nc">
              {NON_CRITICAL.map((pt) => (
                <div key={pt.tag} className={`critinfo__card critinfo__card--nc critinfo__card--${pt.cls}`}>
                  <div className="critinfo__card-top">
                    <div className="critinfo__card-icon critinfo__card-icon--sm" aria-hidden="true">{pt.icon}</div>
                    <div className={`patch-badge patch-badge--${pt.cls}`}>{pt.tag}</div>
                  </div>
                  <h3 className="critinfo__card-name">{pt.name}</h3>
                  <p className="critinfo__card-desc">{pt.desc}</p>
                  <div className="critinfo__card-example critinfo__card-example--muted">
                    <code>{pt.example}</code>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Clarification callout */}
        <div className="critinfo__callout">
          <div className="critinfo__callout-icon" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="8" x2="12" y2="12" />
              <line x1="12" y1="16" x2="12.01" y2="16" />
            </svg>
          </div>
          <div>
            <p className="critinfo__callout-text">
              Criticality classification applies to patch <em>types</em>, not
              to individual atomic facts. A constraint patch object is protected
              as a unit. Whether that captures every nuance of the original
              statement depends on extraction quality.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
