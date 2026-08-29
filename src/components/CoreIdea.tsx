import './CoreIdea.css';

const PATCH_TYPES = [
  {
    tag: 'CON',
    name: 'Constraint',
    cls: 'con',
    icon: '⚠',
    desc: 'Hard system or design requirements that must be preserved.',
    example: 'latency ≤ 200 ms',
    critical: true,
  },
  {
    tag: 'DEC',
    name: 'Decision',
    cls: 'dec',
    icon: '✓',
    desc: 'An explicit configuration or architectural choice made during the dialogue.',
    example: 'pool_size = 32',
    critical: true,
  },
  {
    tag: 'COD',
    name: 'Code',
    cls: 'cod',
    icon: '</>',
    desc: 'Code identifiers, migrations, or implementation artefacts mentioned.',
    example: 'Alembic migration',
    critical: false,
  },
  {
    tag: 'EQU',
    name: 'Equation',
    cls: 'equ',
    icon: '∑',
    desc: 'Mathematical expressions or quantitative relationships.',
    example: 'throughput = 1000 / latency',
    critical: false,
  },
  {
    tag: 'ENT',
    name: 'Entity',
    cls: 'ent',
    icon: '◈',
    desc: 'Named systems, libraries, services, or components discussed.',
    example: 'PostgreSQL',
    critical: false,
  },
  {
    tag: 'STR',
    name: 'Structure',
    cls: 'str',
    icon: '⊞',
    desc: 'Relational or hierarchical information about how components connect.',
    example: 'API → DB → Cache',
    critical: false,
  },
];

const FLOW_STEPS = [
  {
    label: 'Raw Conversation',
    desc: 'Unstructured turns accumulate across the dialogue history.',
    icon: '≡',
    cls: 'raw',
  },
  {
    label: 'Semantic Patches',
    desc: 'Each turn is parsed into typed, atomic patch objects.',
    icon: '◧',
    cls: 'patches',
  },
  {
    label: 'Budget-Aware Memory',
    desc: 'Patches are scored, filtered, and stored under a token budget.',
    icon: '▣',
    cls: 'memory',
  },
];

export default function CoreIdea() {
  return (
    <section className="section section--alt coreidea" id="core-idea" aria-labelledby="coreidea-heading">
      <div className="container">
        {/* Header */}
        <div className="coreidea__header">
          <span className="label">Core Idea</span>
          <h2 className="section-heading" id="coreidea-heading">
            DSPM does not treat every part<br />of a conversation equally.
          </h2>
          <p className="section-sub">
            Rather than keeping raw dialogue text, DSPM extracts meaningful
            pieces of information from each turn and represents them as
            typed semantic patches — small, structured units that are far
            easier to prioritise, compress, and reason over.
          </p>
        </div>

        {/* Transformation flow */}
        <div className="coreidea__flow" aria-label="Transformation pipeline overview">
          {FLOW_STEPS.map((step, i) => (
            <div key={step.label} className="coreidea__flow-row">
              <div className={`coreidea__flow-card coreidea__flow-card--${step.cls}`}>
                <div className="coreidea__flow-icon" aria-hidden="true">{step.icon}</div>
                <div>
                  <h3 className="coreidea__flow-label">{step.label}</h3>
                  <p className="coreidea__flow-desc">{step.desc}</p>
                </div>
              </div>
              {i < FLOW_STEPS.length - 1 && (
                <div className="coreidea__flow-arrow" aria-hidden="true">
                  <div className="coreidea__flow-arrow-line" />
                  <div className="coreidea__flow-arrow-head">▼</div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Patch types grid */}
        <div className="coreidea__patches-section">
          <div className="coreidea__patches-header">
            <span className="label label--muted">Six Semantic Patch Types</span>
            <p className="coreidea__patches-intro">
              Every piece of information extracted from the conversation is
              assigned one of these six types. The type determines how the patch
              is scored, stored, and protected during budget enforcement.
            </p>
          </div>

          <div className="coreidea__patches-grid">
            {PATCH_TYPES.map((pt) => (
              <div
                key={pt.tag}
                className={`coreidea__patch-card coreidea__patch-card--${pt.cls}`}
              >
                <div className="coreidea__patch-top">
                  <div className="coreidea__patch-icon" aria-hidden="true">{pt.icon}</div>
                  {pt.critical && (
                    <span className="coreidea__patch-critical-badge">Critical</span>
                  )}
                </div>
                <div className={`patch-badge patch-badge--${pt.cls}`} style={{ display: 'inline-flex', marginBottom: '0.5rem' }}>
                  {pt.tag}
                </div>
                <h3 className="coreidea__patch-name">{pt.name}</h3>
                <p className="coreidea__patch-desc">{pt.desc}</p>
                <div className="coreidea__patch-example">
                  <span className="coreidea__patch-example-label">Example</span>
                  <code className="coreidea__patch-example-val">{pt.example}</code>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Callout: what a patch looks like */}
        <div className="coreidea__patch-anatomy">
          <span className="label label--muted">Anatomy of a Semantic Patch</span>
          <div className="coreidea__anatomy-card">
            <div className="coreidea__anatomy-row">
              <div className="coreidea__anatomy-field">
                <span className="coreidea__anatomy-key">type</span>
                <span className={`patch-badge patch-badge--con`}>CON</span>
              </div>
              <div className="coreidea__anatomy-field">
                <span className="coreidea__anatomy-key">content</span>
                <code className="coreidea__anatomy-val">"latency ≤ 200 ms"</code>
              </div>
              <div className="coreidea__anatomy-field">
                <span className="coreidea__anatomy-key">turn</span>
                <code className="coreidea__anatomy-val">1</code>
              </div>
              <div className="coreidea__anatomy-field">
                <span className="coreidea__anatomy-key">utility</span>
                <code className="coreidea__anatomy-val coreidea__anatomy-val--high">0.91</code>
              </div>
              <div className="coreidea__anatomy-field">
                <span className="coreidea__anatomy-key">critical</span>
                <code className="coreidea__anatomy-val coreidea__anatomy-val--critical">true</code>
              </div>
            </div>
          </div>
          <p className="coreidea__anatomy-note">
            Each patch carries its type, content string, origin turn, a utility
            score assigned by the pipeline, and a criticality flag. These
            fields drive every compression decision downstream.
          </p>
        </div>
      </div>
    </section>
  );
}
