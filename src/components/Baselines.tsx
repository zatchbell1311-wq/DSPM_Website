import './Baselines.css';

const METHODS = [
  {
    name: 'Raw History',
    abbr: 'RAW',
    cls: 'raw',
    desc: 'The full conversation history is passed to the model unchanged.',
    trr: '100%',
    trrNote: 'no compression',
    survival: '100%',
    survivalNote: 'everything retained',
    consistency: '—',
    consistencyNote: 'See paper',
    tokenEff: 'None',
    structured: false,
    budgetAware: false,
    highlight: false,
  },
  {
    name: 'Truncation',
    abbr: 'TRUNC',
    cls: 'trunc',
    desc: 'Oldest turns are discarded when the context limit is reached.',
    trr: '—',
    trrNote: 'See paper',
    survival: 'Not guaranteed',
    survivalNote: 'critical info may be dropped',
    consistency: '—',
    consistencyNote: 'See paper',
    tokenEff: 'Fixed cut',
    structured: false,
    budgetAware: false,
    highlight: false,
  },
  {
    name: 'LLM Compression',
    abbr: 'LLM-C',
    cls: 'llmc',
    desc: 'A language model is prompted to summarise the history into a shorter form.',
    trr: '—',
    trrNote: 'See paper',
    survival: 'Not guaranteed',
    survivalNote: 'depends on summarisation',
    consistency: '—',
    consistencyNote: 'See paper',
    tokenEff: 'Variable',
    structured: false,
    budgetAware: false,
    highlight: false,
  },
  {
    name: 'DSPM',
    abbr: 'DSPM',
    cls: 'dspm',
    desc: 'Seven-stage semantic pipeline with typed patch extraction and budget-aware filtering.',
    trr: '82.9% / 72.39%',
    trrNote: 'B=250 / B=400',
    survival: '100%',
    survivalNote: 'under tested configurations',
    consistency: '2.14 / 3.0',
    consistencyNote: 'B=250 / B=400',
    tokenEff: 'Budget-constrained',
    structured: true,
    budgetAware: true,
    highlight: true,
  },
];

export default function Baselines() {
  return (
    <section className="section section--white baselines" id="baselines" aria-labelledby="baselines-heading">
      <div className="container">
        <div className="baselines__header">
          <span className="label">Comparison</span>
          <h2 className="section-heading" id="baselines-heading">
            DSPM vs. Baseline Methods
          </h2>
          <p className="section-sub">
            Four approaches to managing long conversational context. Baseline
            results beyond DSPM's own experiments are described qualitatively —
            exact numeric baselines are available in the paper.
          </p>
        </div>

        {/* Table */}
        <div className="baselines__table-wrap" role="region" aria-label="Comparison table" tabIndex={0}>
          <table className="baselines__table">
            <thead>
              <tr>
                <th scope="col">Method</th>
                <th scope="col">TRR</th>
                <th scope="col">Critical Survival</th>
                <th scope="col">Consistency</th>
                <th scope="col">Token Efficiency</th>
                <th scope="col">Structured</th>
                <th scope="col">Budget-Aware</th>
              </tr>
            </thead>
            <tbody>
              {METHODS.map((m) => (
                <tr key={m.name} className={m.highlight ? 'baselines__row--highlight' : ''}>
                  <td className="baselines__td-method">
                    <span className={`baselines__abbr baselines__abbr--${m.cls}`}>{m.abbr}</span>
                    <div>
                      <span className="baselines__name">{m.name}</span>
                      <span className="baselines__desc">{m.desc}</span>
                    </div>
                  </td>
                  <td>
                    <span className="baselines__val">{m.trr}</span>
                    <span className="baselines__note">{m.trrNote}</span>
                  </td>
                  <td>
                    <span className={`baselines__val${m.survival === '100%' ? ' baselines__val--good' : ''}`}>
                      {m.survival}
                    </span>
                    <span className="baselines__note">{m.survivalNote}</span>
                  </td>
                  <td>
                    <span className="baselines__val">{m.consistency}</span>
                    <span className="baselines__note">{m.consistencyNote}</span>
                  </td>
                  <td>
                    <span className="baselines__val">{m.tokenEff}</span>
                  </td>
                  <td className="baselines__td-bool">
                    {m.structured
                      ? <span className="baselines__check" aria-label="Yes">✓</span>
                      : <span className="baselines__cross" aria-label="No">✗</span>}
                  </td>
                  <td className="baselines__td-bool">
                    {m.budgetAware
                      ? <span className="baselines__check" aria-label="Yes">✓</span>
                      : <span className="baselines__cross" aria-label="No">✗</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Cards — mobile-friendly alternative */}
        <div className="baselines__cards">
          {METHODS.map((m) => (
            <div key={m.name} className={`baselines__card${m.highlight ? ' baselines__card--highlight' : ''}`}>
              <div className="baselines__card-top">
                <span className={`baselines__abbr baselines__abbr--${m.cls}`}>{m.abbr}</span>
                <span className="baselines__name">{m.name}</span>
              </div>
              <p className="baselines__desc">{m.desc}</p>
              <div className="baselines__card-metrics">
                <div className="baselines__card-metric">
                  <span className="baselines__card-mlabel">TRR</span>
                  <span className="baselines__card-mval">{m.trr}</span>
                </div>
                <div className="baselines__card-metric">
                  <span className="baselines__card-mlabel">Critical survival</span>
                  <span className={`baselines__card-mval${m.survival === '100%' ? ' baselines__card-mval--good' : ''}`}>
                    {m.survival}
                  </span>
                </div>
                <div className="baselines__card-metric">
                  <span className="baselines__card-mlabel">Consistency</span>
                  <span className="baselines__card-mval">{m.consistency}</span>
                </div>
              </div>
              <div className="baselines__card-flags">
                <span className={`baselines__flag${m.structured ? ' baselines__flag--yes' : ''}`}>
                  Structured patches
                </span>
                <span className={`baselines__flag${m.budgetAware ? ' baselines__flag--yes' : ''}`}>
                  Budget-aware
                </span>
              </div>
            </div>
          ))}
        </div>

        <p className="baselines__caveat">
          Baseline values marked "See paper" require quantitative evaluation
          against the same experimental setup. Refer to the experiment notebook
          for full details.
        </p>
      </div>
    </section>
  );
}
