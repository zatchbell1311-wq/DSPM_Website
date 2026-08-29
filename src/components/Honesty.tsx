import './Honesty.css';

const FINDINGS = [
  {
    n: '01',
    heading: 'Budget-constrained preservation of critical patches',
    body: 'DSPM can maintain a fixed token budget while preserving critical patch objects (constraint and decision types) under the tested configurations.',
    icon: '✓',
    cls: 'positive',
  },
  {
    n: '02',
    heading: 'Measurable compression–fidelity trade-off',
    body: 'The memory budget creates a measurable and predictable compression–fidelity trade-off. A smaller budget yields stronger compression; a larger budget supports higher downstream answer consistency.',
    icon: '⇌',
    cls: 'tradeoff',
  },
  {
    n: '03',
    heading: 'Evaluation scope is synthetic',
    body: 'Current evaluation uses synthetic technical dialogues. Extension to real conversational data — open-domain, multi-topic, or emotionally varied — remains future work.',
    icon: '◎',
    cls: 'scope',
  },
];

const LIMITATIONS = [
  'Consistency evaluation is indicative rather than definitive.',
  'Patch extraction quality depends on the underlying model prompt and is not independently validated.',
  'Experiments are conducted on a controlled synthetic dataset; generalisation to real-world dialogues requires further study.',
  'Utility scoring uses a fixed weighting scheme; adaptive weighting for different task domains is not yet explored.',
];

export default function Honesty() {
  return (
    <section className="section section--alt honesty" id="honesty" aria-labelledby="honesty-heading">
      <div className="container">
        <div className="honesty__header">
          <span className="label">Research Transparency</span>
          <h2 className="section-heading" id="honesty-heading">
            What These Results Show
          </h2>
          <p className="section-sub">
            Accurate representation of research scope and limitations is as
            important as the results themselves. The following statements
            reflect what the current experiments demonstrate — and what
            they do not.
          </p>
        </div>

        {/* Findings */}
        <div className="honesty__findings">
          {FINDINGS.map((f) => (
            <div key={f.n} className={`honesty__finding honesty__finding--${f.cls}`}>
              <div className="honesty__finding-num" aria-hidden="true">{f.n}</div>
              <div className="honesty__finding-icon" aria-hidden="true">{f.icon}</div>
              <div className="honesty__finding-body">
                <h3 className="honesty__finding-heading">{f.heading}</h3>
                <p className="honesty__finding-text">{f.body}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Limitations */}
        <div className="honesty__limitations">
          <div className="honesty__lim-header">
            <span className="label label--muted">Known Limitations</span>
          </div>
          <ul className="honesty__lim-list" role="list">
            {LIMITATIONS.map((lim, i) => (
              <li key={i} className="honesty__lim-item">
                <span className="honesty__lim-dot" aria-hidden="true" />
                <p>{lim}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* Research intent callout */}
        <div className="honesty__intent">
          <div className="honesty__intent-icon" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
            </svg>
          </div>
          <div>
            <h3 className="honesty__intent-heading">Research intent</h3>
            <p className="honesty__intent-text">
              DSPM is a research contribution, not a production system. These
              results establish a foundation for structured, budget-aware context
              management. Independent replication and extension are encouraged.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
