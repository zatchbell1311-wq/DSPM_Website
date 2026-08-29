import { useState } from 'react';
import './Problem.css';

const TURNS = [
  { id: 1, text: '"Latency must stay under 200 ms."', tokens: 9, type: 'con' },
  { id: 2, text: '"Use PostgreSQL as the database."', tokens: 8, type: 'ent' },
  { id: 3, text: '"Set connection pool size to 32."', tokens: 9, type: 'dec' },
  { id: 4, text: '"Set query timeout to 5 seconds."', tokens: 9, type: 'dec' },
  {
    id: 5,
    text: '"Dependency SLA changes from 5 days to 3 days."',
    tokens: 12,
    type: 'con',
  },
];

const STAGES = [
  { label: 'Short Dialogue', turns: 1, tokens: 9 },
  { label: 'Longer Dialogue', turns: 3, tokens: 26 },
  { label: 'Very Long Dialogue', turns: 5, tokens: 47 },
  { label: 'Context Overload', turns: 5, tokens: 1263, overflow: true },
];

export default function Problem() {
  const [activeStage, setActiveStage] = useState(0);

  const stage = STAGES[activeStage];
  const visibleTurns = TURNS.slice(0, Math.min(stage.turns, TURNS.length));

  return (
    <section className="section section--white problem" id="problem" aria-labelledby="problem-heading">
      <div className="container">
        {/* Header */}
        <div className="problem__header">
          <span className="label">The Problem</span>
          <h2 className="section-heading" id="problem-heading">
            Why do long conversations<br />become difficult?
          </h2>
          <p className="section-sub">
            Every message added to a conversation consumes space in the model's
            context window. As dialogues grow, not every piece of information
            carries equal value — yet everything competes for the same limited
            token budget.
          </p>
        </div>

        {/* Stage selector — horizontal progression */}
        <div className="problem__stages" role="tablist" aria-label="Conversation length stages">
          {STAGES.map((s, i) => (
            <button
              key={s.label}
              role="tab"
              aria-selected={activeStage === i}
              className={`problem__stage-btn${activeStage === i ? ' problem__stage-btn--active' : ''}${s.overflow ? ' problem__stage-btn--overflow' : ''}`}
              onClick={() => setActiveStage(i)}
            >
              <span className="problem__stage-num">Stage {i + 1}</span>
              <span className="problem__stage-label">{s.label}</span>
              <span className={`problem__stage-tokens${s.overflow ? ' problem__stage-tokens--overflow' : ''}`}>
                ~{s.tokens.toLocaleString()} tokens
              </span>
            </button>
          ))}
          {/* connector lines */}
          <div className="problem__stage-connectors" aria-hidden="true">
            {STAGES.slice(0, -1).map((_, i) => (
              <div
                key={i}
                className={`problem__stage-connector${activeStage > i ? ' problem__stage-connector--active' : ''}`}
              />
            ))}
          </div>
        </div>

        {/* Main visualization */}
        <div className="problem__visual">
          {/* Left: conversation history */}
          <div className="problem__history" aria-live="polite" aria-label="Conversation history">
            <div className="problem__history-header">
              <span className="label label--muted">Conversation History</span>
              <span className={`problem__token-badge${stage.overflow ? ' problem__token-badge--overflow' : ''}`}>
                {stage.tokens.toLocaleString()} tokens
              </span>
            </div>

            <div className="problem__messages">
              {visibleTurns.map((turn, idx) => (
                <div
                  key={turn.id}
                  className={`problem__msg problem__msg--${turn.type}`}
                  style={{ animationDelay: `${idx * 60}ms` }}
                >
                  <div className="problem__msg-meta">
                    <span className="problem__msg-turn">Turn {turn.id}</span>
                    <span className="problem__msg-tokens">{turn.tokens} tok</span>
                  </div>
                  <p className="problem__msg-text">{turn.text}</p>
                </div>
              ))}

              {/* Overflow indicator */}
              {stage.overflow && (
                <div className="problem__overflow">
                  <div className="problem__overflow-dots">
                    <span />
                    <span />
                    <span />
                  </div>
                  <p className="problem__overflow-text">
                    + hundreds more turns accumulate…
                  </p>
                  <div className="problem__overflow-bar" />
                  <p className="problem__overflow-warn">
                    Context window approaching limit
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Right: insight callout */}
          <div className="problem__insight">
            <div className="problem__insight-card">
              <div className="problem__insight-icon" aria-hidden="true">≠</div>
              <h3 className="problem__insight-heading">
                Not all information is equally important
              </h3>
              <p className="problem__insight-text">
                Turn 1 established a hard constraint. Turn 5 updated an SLA.
                These are architectural facts. Other turns may repeat context
                already captured.
              </p>
              <div className="problem__insight-examples">
                <div className="problem__insight-row problem__insight-row--critical">
                  <span className="problem__insight-dot" />
                  <div>
                    <span className="problem__insight-badge problem__insight-badge--critical">Critical</span>
                    <p>latency ≤ 200 ms · SLA = 3 days</p>
                  </div>
                </div>
                <div className="problem__insight-row problem__insight-row--lower">
                  <span className="problem__insight-dot problem__insight-dot--lower" />
                  <div>
                    <span className="problem__insight-badge problem__insight-badge--lower">Lower Priority</span>
                    <p>Repeated context · filler acknowledgements</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="problem__insight-arrow" aria-hidden="true">
              <div className="problem__insight-arrow-line" />
              <div className="problem__insight-arrow-label">
                DSPM addresses this
              </div>
            </div>
          </div>
        </div>

        {/* Token growth chart — simple bar visual */}
        <div className="problem__growth">
          <span className="label label--muted">Token Budget Consumption Across Stages</span>
          <div className="problem__bars" aria-hidden="true">
            {STAGES.map((s, _i) => {
              const pct = Math.min((s.tokens / 1263) * 100, 100);
              return (
                <div key={s.label} className="problem__bar-group">
                  <div className="problem__bar-wrap">
                    <div
                      className={`problem__bar${s.overflow ? ' problem__bar--overflow' : ''}`}
                      style={{ height: `${Math.max(pct, 4)}%` }}
                    />
                  </div>
                  <span className="problem__bar-label">{s.label.split(' ')[0]}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
