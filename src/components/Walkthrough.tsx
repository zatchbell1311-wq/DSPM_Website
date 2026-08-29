import { useState } from 'react';
import './Walkthrough.css';

interface WalkthroughStep {
  id: string;
  label: string;
  before: { title: string; content: React.ReactNode };
  after: { title: string; content: React.ReactNode };
  why: string;
}

const STEPS: WalkthroughStep[] = [
  {
    id: 'problem',
    label: 'Problem',
    before: {
      title: 'Multi-turn conversation',
      content: (
        <div className="wt-msgs">
          {['latency ≤ 200ms', 'Use PostgreSQL', 'pool_size = 32', 'timeout = 5s', 'SLA = 5 days', '...and many more turns'].map((t, i) => (
            <div key={i} className="wt-msg">{t}</div>
          ))}
          <div className="wt-token-count">~1,263 tokens</div>
        </div>
      ),
    },
    after: {
      title: 'Context pressure',
      content: (
        <div className="wt-pressure">
          <div className="wt-pressure-bar wt-pressure-bar--full" />
          <p className="wt-pressure-label">Token budget at limit</p>
          <p className="wt-pressure-note">Not all information is equally valuable, yet everything competes for the same space.</p>
        </div>
      ),
    },
    why: "As conversations grow, the model\u2019s context fills with repetitive, low-value, and already-superseded content. The challenge is preserving what matters while discarding what does not.",
  },
  {
    id: 'extract',
    label: 'Patch Extraction',
    before: {
      title: 'Raw turn text',
      content: (
        <div className="wt-raw">
          <div className="wt-raw-msg">"Latency must stay under 200 ms for the API."</div>
        </div>
      ),
    },
    after: {
      title: 'Extracted patch',
      content: (
        <div className="wt-patch wt-patch--con">
          <div className="wt-patch-row"><span className="wt-pk">type</span><span className="wt-pv">CON</span></div>
          <div className="wt-patch-row"><span className="wt-pk">content</span><span className="wt-pv">"latency ≤ 200 ms"</span></div>
          <div className="wt-patch-row"><span className="wt-pk">turn</span><span className="wt-pv">1</span></div>
          <div className="wt-patch-row"><span className="wt-pk">critical</span><span className="wt-pv wt-pv--amber">true</span></div>
        </div>
      ),
    },
    why: 'Each turn is parsed into structured, typed semantic patches. Natural language becomes a small, structured object with a known type, which can be prioritised, deduplicated, and budgeted.',
  },
  {
    id: 'fingerprint',
    label: 'Fingerprinting',
    before: {
      title: 'Two similar patches',
      content: (
        <div className="wt-two-patches">
          <div className="wt-patch wt-patch--con"><span className="wt-pk">CON</span> "latency ≤ 200 ms"</div>
          <div className="wt-patch wt-patch--con wt-patch--dim"><span className="wt-pk">CON</span> "response time under 200 ms"</div>
        </div>
      ),
    },
    after: {
      title: 'Deduplicated',
      content: (
        <div className="wt-one-patch">
          <div className="wt-patch wt-patch--con"><span className="wt-pk">CON</span> "latency ≤ 200 ms"</div>
          <div className="wt-merge-note">1 duplicate removed via semantic fingerprint</div>
        </div>
      ),
    },
    why: 'Semantic fingerprinting compares patches by meaning, not by exact text. Near-duplicates are merged, eliminating redundant token consumption from re-stated facts.',
  },
  {
    id: 'slotfusion',
    label: 'SlotFusion',
    before: {
      title: 'Fragmented entity patches',
      content: (
        <div className="wt-two-patches">
          <div className="wt-patch wt-patch--ent"><span className="wt-pk">ENT</span> PostgreSQL</div>
          <div className="wt-patch wt-patch--ent"><span className="wt-pk">ENT</span> PostgreSQL v15</div>
          <div className="wt-patch wt-patch--dec"><span className="wt-pk">DEC</span> pool_size = 32</div>
        </div>
      ),
    },
    after: {
      title: 'Fused patch',
      content: (
        <div className="wt-one-patch">
          <div className="wt-patch wt-patch--ent"><span className="wt-pk">ENT</span> PostgreSQL v15, pool_size=32</div>
          <div className="wt-merge-note">3 patches fused into 1</div>
        </div>
      ),
    },
    why: 'SlotFusion groups patches that share the same subject entity. Related attributes are merged into a single composite patch, keeping context coherent and compact.',
  },
  {
    id: 'delta',
    label: 'Delta',
    before: {
      title: 'Old and new value both stored',
      content: (
        <div className="wt-two-patches">
          <div className="wt-patch wt-patch--con wt-patch--dim"><span className="wt-pk">CON</span> SLA = 5 days ← stale</div>
          <div className="wt-patch wt-patch--con"><span className="wt-pk">CON</span> SLA = 3 days ← updated</div>
        </div>
      ),
    },
    after: {
      title: 'Only current value',
      content: (
        <div className="wt-one-patch">
          <div className="wt-patch wt-patch--con"><span className="wt-pk">CON</span> SLA = 3 days</div>
          <div className="wt-merge-note">Stale version removed</div>
        </div>
      ),
    },
    why: 'Δ-Diff encoding tracks value changes over turns. When a value is revised, the old patch is discarded and the new value is stored in its place. No duplicate historical values are kept.',
  },
  {
    id: 'causal',
    label: 'Causal',
    before: {
      title: 'Full causal chain',
      content: (
        <div className="wt-chain">
          <div className="wt-patch wt-patch--dec"><span className="wt-pk">DEC</span> Use async I/O</div>
          <div className="wt-chain-arrow">↓</div>
          <div className="wt-patch wt-patch--dec wt-patch--dim"><span className="wt-pk">DEC</span> Use async I/O + thread pool</div>
          <div className="wt-chain-arrow">↓</div>
          <div className="wt-patch wt-patch--dec"><span className="wt-pk">DEC</span> pool_size = 32</div>
        </div>
      ),
    },
    after: {
      title: 'Pruned chain',
      content: (
        <div className="wt-chain">
          <div className="wt-patch wt-patch--dec"><span className="wt-pk">DEC</span> Use async I/O</div>
          <div className="wt-chain-arrow wt-chain-arrow--skip">↓ (1 pruned)</div>
          <div className="wt-patch wt-patch--dec"><span className="wt-pk">DEC</span> pool_size = 32</div>
        </div>
      ),
    },
    why: 'Causal chain pruning removes intermediate nodes that add no information beyond their neighbours. The start and end of causal chains are always preserved; only the redundant midpoints are removed.',
  },
  {
    id: 'utility',
    label: 'Utility',
    before: {
      title: 'Unranked patches',
      content: (
        <div className="wt-two-patches">
          {['CON / latency ≤ 200 ms', 'DEC / pool_size = 32', 'ENT / PostgreSQL', 'CON / SLA = 3 days'].map((t, i) => {
            const [type, text] = t.split(' / ');
            const cls = type.toLowerCase();
            return (
              <div key={i} className={`wt-patch wt-patch--${cls}`}>
                <span className="wt-pk">{type}</span> {text}
              </div>
            );
          })}
        </div>
      ),
    },
    after: {
      title: 'Scored patches',
      content: (
        <div className="wt-scored">
          {[
            { type: 'CON', text: 'latency ≤ 200 ms', score: '0.91', cls: 'con' },
            { type: 'CON', text: 'SLA = 3 days', score: '0.87', cls: 'con' },
            { type: 'DEC', text: 'pool_size = 32', score: '0.72', cls: 'dec' },
            { type: 'ENT', text: 'PostgreSQL', score: '0.54', cls: 'ent' },
          ].map((p, i) => (
            <div key={i} className="wt-scored-row">
              <div className={`wt-patch wt-patch--${p.cls}`}><span className="wt-pk">{p.type}</span> {p.text}</div>
              <span className={`wt-score wt-score--${parseFloat(p.score) > 0.8 ? 'high' : parseFloat(p.score) > 0.65 ? 'mid' : 'low'}`}>{p.score}</span>
            </div>
          ))}
        </div>
      ),
    },
    why: 'Utility scoring assigns each patch a relevance score using recency, type weight, and semantic proximity to the current query. Higher-scoring patches survive when the budget is enforced.',
  },
  {
    id: 'shadow',
    label: 'Shadow',
    before: {
      title: 'All patches',
      content: (
        <div className="wt-scored">
          {[
            { type: 'CON', text: 'latency ≤ 200 ms', score: '0.91', cls: 'con' },
            { type: 'DEC', text: 'pool_size = 32', score: '0.72', cls: 'dec' },
            { type: 'ENT', text: 'Redis', score: '0.31', cls: 'ent', dim: true },
            { type: 'COD', text: 'migration_v2.py', score: '0.22', cls: 'cod', dim: true },
          ].map((p, i) => (
            <div key={i} className="wt-scored-row">
              <div className={`wt-patch wt-patch--${p.cls}${p.dim ? ' wt-patch--dim' : ''}`}><span className="wt-pk">{p.type}</span> {p.text}</div>
              <span className={`wt-score wt-score--${parseFloat(p.score) > 0.8 ? 'high' : parseFloat(p.score) > 0.5 ? 'mid' : 'low'}`}>{p.score}</span>
            </div>
          ))}
        </div>
      ),
    },
    after: {
      title: 'Active + shadow store',
      content: (
        <div className="wt-shadow">
          <div className="wt-shadow-active">
            <div className="wt-patch wt-patch--con"><span className="wt-pk">CON</span> latency ≤ 200 ms</div>
            <div className="wt-patch wt-patch--dec"><span className="wt-pk">DEC</span> pool_size = 32</div>
          </div>
          <div className="wt-shadow-store">
            <span className="wt-shadow-label">Shadow</span>
            <div className="wt-patch wt-patch--ent wt-patch--dim"><span className="wt-pk">ENT</span> Redis</div>
            <div className="wt-patch wt-patch--cod wt-patch--dim"><span className="wt-pk">COD</span> migration_v2.py</div>
          </div>
        </div>
      ),
    },
    why: 'Shadow filtering removes patches below the utility threshold. Critical patches (CON, DEC) are immune regardless of score. Low-value patches go to a shadow store and are not included in the context.',
  },
  {
    id: 'adaptive',
    label: 'Adaptive Budget',
    before: {
      title: 'Uniform budget',
      content: (
        <div className="wt-budget">
          <div className="wt-budget-bar">
            <div className="wt-seg wt-seg--con" style={{ width: '25%' }}>CON</div>
            <div className="wt-seg wt-seg--dec" style={{ width: '25%' }}>DEC</div>
            <div className="wt-seg wt-seg--ent" style={{ width: '25%' }}>ENT</div>
            <div className="wt-seg wt-seg--cod" style={{ width: '25%' }}>COD</div>
          </div>
          <p className="wt-budget-note">Equal allocation to each type</p>
        </div>
      ),
    },
    after: {
      title: 'Adapted budget',
      content: (
        <div className="wt-budget">
          <div className="wt-budget-bar">
            <div className="wt-seg wt-seg--con" style={{ width: '40%' }}>CON</div>
            <div className="wt-seg wt-seg--dec" style={{ width: '35%' }}>DEC</div>
            <div className="wt-seg wt-seg--ent" style={{ width: '15%' }}>ENT</div>
            <div className="wt-seg wt-seg--cod" style={{ width: '10%' }}>COD</div>
          </div>
          <p className="wt-budget-note">More budget toward CON + DEC</p>
        </div>
      ),
    },
    why: 'Adaptive budget redistribution reallocates the token budget based on what patch types are currently present. When constraints dominate the active set, more budget is allocated to them. The allocation is recalculated every turn.',
  },
  {
    id: 'final',
    label: 'Final Memory',
    before: {
      title: 'Raw history (1,263 tokens)',
      content: (
        <div className="wt-msgs">
          {['T1', 'T2', 'T3', 'T4', 'T5', 'T6', '...12 turns total'].map((t, i) => (
            <div key={i} className="wt-msg wt-msg--sm">{t}</div>
          ))}
        </div>
      ),
    },
    after: {
      title: 'Compressed memory (32 tokens)',
      content: (
        <div className="wt-final">
          {[
            { cls: 'con', tag: 'CON', text: 'latency ≤ 200 ms' },
            { cls: 'dec', tag: 'DEC', text: 'pool_size = 32' },
            { cls: 'dec', tag: 'DEC', text: 'timeout = 5 s' },
            { cls: 'con', tag: 'CON', text: 'SLA = 3 days' },
            { cls: 'ent', tag: 'ENT', text: 'PostgreSQL v15' },
            { cls: 'ent', tag: 'ENT', text: 'Redis (cache)' },
            { cls: 'cod', tag: 'COD', text: 'Alembic migration' },
          ].map((p, i) => (
            <div key={i} className={`wt-patch wt-patch--${p.cls}`}>
              <span className="wt-pk">{p.tag}</span> {p.text}
            </div>
          ))}
          <div className="wt-final-label">32 tokens · all critical patches retained</div>
        </div>
      ),
    },
    why: 'After all seven stages, the raw dialogue collapses into a small structured memory. Critical patches are preserved. Lower-value content is removed. The model now has a compact, high-signal context to work with.',
  },
];

export default function Walkthrough() {
  const [active, setActive] = useState(0);
  const step = STEPS[active];

  return (
    <section className="section section--white walkthrough" id="walkthrough" aria-labelledby="walkthrough-heading">
      <div className="container">
        <div className="walkthrough__header">
          <span className="label">Step-by-Step</span>
          <h2 className="section-heading" id="walkthrough-heading">
            Explore the Pipeline
          </h2>
          <p className="section-sub">
            Walk through every transformation — from raw conversation to final
            compressed memory — one step at a time.
          </p>
        </div>

        {/* Step tabs */}
        <div className="walkthrough__tabs" role="tablist" aria-label="Pipeline steps">
          {STEPS.map((s, i) => (
            <button
              key={s.id}
              role="tab"
              aria-selected={active === i}
              className={`walkthrough__tab${active === i ? ' walkthrough__tab--active' : ''}`}
              onClick={() => setActive(i)}
            >
              <span className="walkthrough__tab-n">{i + 1}</span>
              <span className="walkthrough__tab-label">{s.label}</span>
            </button>
          ))}
        </div>

        {/* Step content */}
        <div className="walkthrough__content" key={active} aria-live="polite">
          <div className="walkthrough__panels">
            {/* Before */}
            <div className="walkthrough__panel walkthrough__panel--before">
              <div className="walkthrough__panel-label">Before</div>
              <div className="walkthrough__panel-title">{step.before.title}</div>
              <div className="walkthrough__panel-body">{step.before.content}</div>
            </div>

            {/* Arrow */}
            <div className="walkthrough__arrow" aria-hidden="true">
              <div className="walkthrough__arrow-line" />
              <div className="walkthrough__arrow-head">▶</div>
            </div>

            {/* After */}
            <div className="walkthrough__panel walkthrough__panel--after">
              <div className="walkthrough__panel-label">After</div>
              <div className="walkthrough__panel-title">{step.after.title}</div>
              <div className="walkthrough__panel-body">{step.after.content}</div>
            </div>
          </div>

          {/* Why */}
          <div className="walkthrough__why">
            <span className="walkthrough__why-label">Why</span>
            <p className="walkthrough__why-text">{step.why}</p>
          </div>

          {/* Nav */}
          <div className="walkthrough__nav">
            <button
              className="btn btn--outline"
              onClick={() => setActive(Math.max(0, active - 1))}
              disabled={active === 0}
            >
              ← Previous
            </button>
            <span className="walkthrough__nav-count">
              {active + 1} / {STEPS.length}
            </span>
            <button
              className="btn btn--primary"
              onClick={() => setActive(Math.min(STEPS.length - 1, active + 1))}
              disabled={active === STEPS.length - 1}
            >
              Next →
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
