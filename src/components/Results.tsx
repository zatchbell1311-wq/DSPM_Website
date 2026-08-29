import './Results.css';

const BUDGET_CARDS = [
  {
    budget: 250,
    trr: 82.9,
    trrNote: 'Token Retention Ratio',
    survival: 100,
    consistency: 2.14,
    consistencyMax: 5,
    label: 'Smaller budget — stronger compression',
    highlight: true,
  },
  {
    budget: 400,
    trr: 72.39,
    trrNote: 'Token Retention Ratio',
    survival: 100,
    consistency: 3.0,
    consistencyMax: 5,
    label: 'Larger budget — more memory for downstream answering',
    highlight: false,
  },
];

function ScoreBar({ value, max, cls }: { value: number; max: number; cls: string }) {
  const pct = (value / max) * 100;
  return (
    <div className="results__bar-wrap">
      <div className="results__bar-track">
        <div
          className={`results__bar-fill results__bar-fill--${cls}`}
          style={{ width: `${pct}%` }}
          role="progressbar"
          aria-valuenow={value}
          aria-valuemin={0}
          aria-valuemax={max}
        />
      </div>
    </div>
  );
}

export default function Results() {
  return (
    <section className="section section--dark results" id="results" aria-labelledby="results-heading">
      <div className="container">
        <div className="results__header">
          <span className="label">Experimental Results</span>
          <h2 className="section-heading section-heading--light" id="results-heading">
            Latest Experimental Results
          </h2>
          <p className="results__sub">
            Results from synthetic technical dialogue experiments across two memory budget settings.
            Both budgets achieve 100% critical-patch survival.
          </p>
        </div>

        {/* Budget cards */}
        <div className="results__cards">
          {BUDGET_CARDS.map((card) => (
            <div
              key={card.budget}
              className={`results__card${card.highlight ? ' results__card--highlight' : ''}`}
            >
              <div className="results__card-header">
                <div className="results__card-budget">
                  <span className="results__card-b-label">Budget</span>
                  <span className="results__card-b-val">B = {card.budget}</span>
                  <span className="results__card-b-unit">tokens</span>
                </div>
              </div>

              <div className="results__metrics">
                {/* TRR */}
                <div className="results__metric">
                  <div className="results__metric-header">
                    <span className="results__metric-label">TRR</span>
                    <span className="results__metric-sub">{card.trrNote}</span>
                  </div>
                  <div className="results__metric-val results__metric-val--trr">
                    {card.trr}%
                  </div>
                  <ScoreBar value={card.trr} max={100} cls="trr" />
                </div>

                {/* Critical patch survival */}
                <div className="results__metric">
                  <div className="results__metric-header">
                    <span className="results__metric-label">Critical-patch survival</span>
                  </div>
                  <div className="results__metric-val results__metric-val--survival">
                    {card.survival}%
                  </div>
                  <ScoreBar value={card.survival} max={100} cls="survival" />
                </div>

                {/* Consistency */}
                <div className="results__metric">
                  <div className="results__metric-header">
                    <span className="results__metric-label">Consistency</span>
                    <span className="results__metric-sub">/ {card.consistencyMax}</span>
                  </div>
                  <div className="results__metric-val results__metric-val--consistency">
                    {card.consistency.toFixed(2)}<span className="results__metric-denom">/{card.consistencyMax}</span>
                  </div>
                  <ScoreBar value={card.consistency} max={card.consistencyMax} cls="consistency" />
                </div>
              </div>

              <div className="results__card-label">
                <span aria-hidden="true">{card.budget === 250 ? '↓' : '↑'}</span>
                {card.label}
              </div>
            </div>
          ))}
        </div>

        {/* Trade-off explanation */}
        <div className="results__tradeoff">
          <div className="results__tradeoff-header">
            <span className="label">Compression–Fidelity Trade-off</span>
            <h3 className="results__tradeoff-heading">
              A smaller budget compresses more aggressively.<br />
              A larger budget preserves more context for downstream answering.
            </h3>
          </div>

          <div className="results__tradeoff-visual" aria-label="Trade-off spectrum">
            <div className="results__tradeoff-axis">
              <div className="results__tradeoff-end results__tradeoff-end--left">
                <span className="results__tradeoff-budget">B = 250</span>
                <div className="results__tradeoff-chips">
                  <span className="results__tradeoff-chip results__tradeoff-chip--good">TRR: 82.9%</span>
                  <span className="results__tradeoff-chip results__tradeoff-chip--note">Consistency: 2.14</span>
                </div>
                <span className="results__tradeoff-desc">Stronger compression</span>
              </div>

              <div className="results__tradeoff-bar-wrap" aria-hidden="true">
                <div className="results__tradeoff-bar">
                  <div className="results__tradeoff-gradient" />
                </div>
                <div className="results__tradeoff-labels">
                  <span>← More compression</span>
                  <span>More fidelity →</span>
                </div>
              </div>

              <div className="results__tradeoff-end results__tradeoff-end--right">
                <span className="results__tradeoff-budget">B = 400</span>
                <div className="results__tradeoff-chips">
                  <span className="results__tradeoff-chip results__tradeoff-chip--note">TRR: 72.39%</span>
                  <span className="results__tradeoff-chip results__tradeoff-chip--good">Consistency: 3.0</span>
                </div>
                <span className="results__tradeoff-desc">Higher fidelity</span>
              </div>
            </div>
          </div>

          <p className="results__tradeoff-note">
            The B = 400 result is not a failure mode. It demonstrates the
            expected budget–compression–fidelity relationship: allowing more
            memory increases downstream answer consistency at the cost of
            lower compression.
          </p>
        </div>

        {/* Metric glossary */}
        <div className="results__glossary">
          <span className="label label--muted">Metric Definitions</span>
          <div className="results__glossary-items">
            <div className="results__glossary-item">
              <span className="results__glossary-term">TRR</span>
              <span className="results__glossary-def">
                Token Retention Ratio — fraction of tokens in the compressed memory relative to a reference context.
              </span>
            </div>
            <div className="results__glossary-item">
              <span className="results__glossary-term">Critical-patch survival</span>
              <span className="results__glossary-def">
                Percentage of constraint and decision patches retained after budget enforcement.
              </span>
            </div>
            <div className="results__glossary-item">
              <span className="results__glossary-term">Consistency</span>
              <span className="results__glossary-def">
                Indicative rating (0–5) of how consistently the compressed memory supports correct downstream answers.
                Evaluated on synthetic technical dialogues only.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
