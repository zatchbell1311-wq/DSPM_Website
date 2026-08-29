import { useState } from 'react';
import './Pipeline.css';

interface Layer {
  id: string;
  code: string;
  name: string;
  tagline: string;
  what: string;
  before: React.ReactNode;
  after: React.ReactNode;
  change: string;
}

const Patch = ({
  tag,
  text,
  dim,
  highlight,
}: {
  tag: string;
  text: string;
  dim?: boolean;
  highlight?: boolean;
}) => {
  const cls = tag.toLowerCase().replace(/[^a-z]/g, '');
  return (
    <div className={`pl-patch pl-patch--${cls}${dim ? ' pl-patch--dim' : ''}${highlight ? ' pl-patch--highlight' : ''}`}>
      <span className="pl-patch-tag">[{tag}]</span>
      <span className="pl-patch-text">{text}</span>
    </div>
  );
};

const Arrow = () => (
  <div className="pl-transform-arrow" aria-hidden="true">
    <div className="pl-transform-arrow-line" />
    <div className="pl-transform-arrow-head">▶</div>
  </div>
);

const LAYERS: Layer[] = [
  {
    id: 'T1',
    code: 'T1',
    name: 'Semantic Fingerprinting',
    tagline: 'Identifies and collapses duplicate patches.',
    what:
      'Each patch is hashed into a semantic fingerprint. Two patches with the same meaning — even if phrased differently — produce matching or near-matching fingerprints and are merged into a single representative patch.',
    before: (
      <div className="pl-panel">
        <div className="pl-panel-label">BEFORE — duplicates present</div>
        <Patch tag="CON" text="latency ≤ 200 ms" />
        <Patch tag="CON" text="latency must be under 200 ms" highlight />
        <Patch tag="DEC" text="pool_size = 32" />
        <Patch tag="CON" text="response time ≤ 200 ms" highlight />
      </div>
    ),
    after: (
      <div className="pl-panel">
        <div className="pl-panel-label">AFTER — duplicates merged</div>
        <Patch tag="CON" text="latency ≤ 200 ms" />
        <Patch tag="DEC" text="pool_size = 32" />
        <div className="pl-merge-note">↑ 2 near-duplicate patches merged into 1</div>
      </div>
    ),
    change: 'Redundant semantic content removed. Token count reduced without information loss.',
  },
  {
    id: 'T2',
    code: 'T2',
    name: 'SlotFusion',
    tagline: 'Collapses related patches about the same topic.',
    what:
      'Groups of patches that refer to the same subject (e.g. multiple patches about the same service) are fused into a single composite patch. This reduces fragmented context while retaining all key attributes.',
    before: (
      <div className="pl-panel">
        <div className="pl-panel-label">BEFORE — fragmented</div>
        <Patch tag="ENT" text="PostgreSQL" />
        <Patch tag="ENT" text="PostgreSQL version 15" highlight />
        <Patch tag="DEC" text="PostgreSQL pool_size = 32" highlight />
        <Patch tag="CON" text="latency ≤ 200 ms" />
      </div>
    ),
    after: (
      <div className="pl-panel">
        <div className="pl-panel-label">AFTER — fused</div>
        <Patch tag="ENT" text="PostgreSQL v15, pool_size=32" />
        <Patch tag="CON" text="latency ≤ 200 ms" />
        <div className="pl-merge-note">↑ 3 PostgreSQL patches fused into 1</div>
      </div>
    ),
    change: 'Related attribute patches consolidated. Topic coherence increased.',
  },
  {
    id: 'T3',
    code: 'T3',
    name: 'Δ-Diff Encoding',
    tagline: 'Stores only what changed, not what was repeated.',
    what:
      'When a value is revised over time, DSPM records only the delta — the change — rather than both the old and new full statements. The old value is discarded and the patch is updated to reflect the current state.',
    before: (
      <div className="pl-panel">
        <div className="pl-panel-label">BEFORE — both versions present</div>
        <Patch tag="CON" text='SLA = 5 days' dim />
        <Patch tag="CON" text='SLA = 3 days  ← updated' highlight />
        <Patch tag="DEC" text="pool_size = 32" />
      </div>
    ),
    after: (
      <div className="pl-panel">
        <div className="pl-panel-label">AFTER — delta only</div>
        <Patch tag="CON" text='SLA = 3 days' />
        <Patch tag="DEC" text="pool_size = 32" />
        <div className="pl-merge-note">↑ Stale value removed; current value retained</div>
      </div>
    ),
    change: 'Outdated patch versions discarded. Only current values stored.',
  },
  {
    id: 'T4',
    code: 'T4',
    name: 'Causal Chain Pruning',
    tagline: 'Preserves important causal links while removing redundant intermediates.',
    what:
      'DSPM builds a lightweight dependency graph between patches. Intermediate patches that are fully explained by their parent and child nodes are pruned. The start, end, and branch points of causal chains are always retained.',
    before: (
      <div className="pl-panel">
        <div className="pl-panel-label">BEFORE — full chain</div>
        <div className="pl-chain">
          <Patch tag="DEC" text="Use async I/O" />
          <div className="pl-chain-arrow">↓</div>
          <Patch tag="DEC" text="Use async I/O with thread pool" dim />
          <div className="pl-chain-arrow">↓</div>
          <Patch tag="DEC" text="pool_size = 32" />
        </div>
      </div>
    ),
    after: (
      <div className="pl-panel">
        <div className="pl-panel-label">AFTER — pruned chain</div>
        <div className="pl-chain">
          <Patch tag="DEC" text="Use async I/O" />
          <div className="pl-chain-arrow pl-chain-arrow--skip">↓ (1 pruned)</div>
          <Patch tag="DEC" text="pool_size = 32" />
        </div>
        <div className="pl-merge-note">↑ Redundant intermediate removed</div>
      </div>
    ),
    change: 'Causal structure preserved at endpoints; redundant midpoints removed.',
  },
  {
    id: 'T5',
    code: 'T5',
    name: 'Utility Scoring',
    tagline: 'Ranks patches by their relevance to the current query context.',
    what:
      'Each patch is assigned a utility score using a combination of recency, type weight, and semantic proximity to the current query. This score determines how patches are ranked when the budget is enforced.',
    before: (
      <div className="pl-panel">
        <div className="pl-panel-label">BEFORE — unscored</div>
        <Patch tag="CON" text="latency ≤ 200 ms" />
        <Patch tag="DEC" text="pool_size = 32" />
        <Patch tag="ENT" text="PostgreSQL" />
        <Patch tag="CON" text="SLA = 3 days" />
      </div>
    ),
    after: (
      <div className="pl-panel">
        <div className="pl-panel-label">AFTER — utility assigned</div>
        <div className="pl-scored">
          <div className="pl-scored-row">
            <Patch tag="CON" text="latency ≤ 200 ms" highlight />
            <span className="pl-score pl-score--high">0.91</span>
          </div>
          <div className="pl-scored-row">
            <Patch tag="CON" text="SLA = 3 days" highlight />
            <span className="pl-score pl-score--high">0.87</span>
          </div>
          <div className="pl-scored-row">
            <Patch tag="DEC" text="pool_size = 32" />
            <span className="pl-score pl-score--mid">0.72</span>
          </div>
          <div className="pl-scored-row">
            <Patch tag="ENT" text="PostgreSQL" />
            <span className="pl-score pl-score--low">0.54</span>
          </div>
        </div>
      </div>
    ),
    change: 'Every patch now carries a utility score. Higher scores survive budget cuts.',
  },
  {
    id: 'T6',
    code: 'T6',
    name: 'Shadow Filtering',
    tagline: 'Removes low-value patches that fall below the budget threshold.',
    what:
      'Once patches are scored, those below the utility threshold for the current budget are moved to the shadow store — a discarded set. Critical patches (CON, DEC) are immune to shadow filtering regardless of their score.',
    before: (
      <div className="pl-panel">
        <div className="pl-panel-label">BEFORE — all patches</div>
        <div className="pl-scored">
          <div className="pl-scored-row">
            <Patch tag="CON" text="latency ≤ 200 ms" />
            <span className="pl-score pl-score--high">0.91</span>
          </div>
          <div className="pl-scored-row">
            <Patch tag="DEC" text="pool_size = 32" />
            <span className="pl-score pl-score--mid">0.72</span>
          </div>
          <div className="pl-scored-row">
            <Patch tag="ENT" text="Redis" dim />
            <span className="pl-score pl-score--low">0.31</span>
          </div>
          <div className="pl-scored-row">
            <Patch tag="COD" text="migration_v2.py" dim />
            <span className="pl-score pl-score--low">0.22</span>
          </div>
        </div>
      </div>
    ),
    after: (
      <div className="pl-panel">
        <div className="pl-panel-label">AFTER — low-value filtered</div>
        <div className="pl-scored">
          <div className="pl-scored-row">
            <Patch tag="CON" text="latency ≤ 200 ms" />
            <span className="pl-score pl-score--high">0.91</span>
          </div>
          <div className="pl-scored-row">
            <Patch tag="DEC" text="pool_size = 32" />
            <span className="pl-score pl-score--mid">0.72</span>
          </div>
        </div>
        <div className="pl-shadow-note">
          <span className="pl-shadow-label">Shadow store</span>
          <Patch tag="ENT" text="Redis" dim />
          <Patch tag="COD" text="migration_v2.py" dim />
        </div>
      </div>
    ),
    change: 'Low-utility patches moved to shadow store. Memory footprint reduced.',
  },
  {
    id: 'T7',
    code: 'T7',
    name: 'Adaptive Budget Redistribution',
    tagline: 'Reallocates token budget based on current patch composition.',
    what:
      'The remaining token budget is redistributed across patch types based on the current composition of active patches. If constraint patches dominate, they receive proportionally more budget. The allocation adapts each turn.',
    before: (
      <div className="pl-panel">
        <div className="pl-panel-label">FIXED BUDGET (250 tokens)</div>
        <div className="pl-budget">
          <div className="pl-budget-bar">
            <div className="pl-budget-seg pl-budget-seg--con" style={{ width: '25%' }}>
              <span>CON</span>
            </div>
            <div className="pl-budget-seg pl-budget-seg--dec" style={{ width: '25%' }}>
              <span>DEC</span>
            </div>
            <div className="pl-budget-seg pl-budget-seg--ent" style={{ width: '25%' }}>
              <span>ENT</span>
            </div>
            <div className="pl-budget-seg pl-budget-seg--cod" style={{ width: '25%' }}>
              <span>COD</span>
            </div>
          </div>
          <div className="pl-budget-caption">Uniform allocation</div>
        </div>
      </div>
    ),
    after: (
      <div className="pl-panel">
        <div className="pl-panel-label">ADAPTED BUDGET (250 tokens)</div>
        <div className="pl-budget">
          <div className="pl-budget-bar">
            <div className="pl-budget-seg pl-budget-seg--con" style={{ width: '40%' }}>
              <span>CON</span>
            </div>
            <div className="pl-budget-seg pl-budget-seg--dec" style={{ width: '35%' }}>
              <span>DEC</span>
            </div>
            <div className="pl-budget-seg pl-budget-seg--ent" style={{ width: '15%' }}>
              <span>ENT</span>
            </div>
            <div className="pl-budget-seg pl-budget-seg--cod" style={{ width: '10%' }}>
              <span>COD</span>
            </div>
          </div>
          <div className="pl-budget-caption">
            Budget shifted toward constraint &amp; decision patches
          </div>
        </div>
        <div className="pl-merge-note">↑ More budget allocated to critical patch types</div>
      </div>
    ),
    change: 'Token budget redistributed to reflect current information priorities.',
  },
];

export default function Pipeline() {
  const [active, setActive] = useState(0);

  const layer = LAYERS[active];

  return (
    <section className="section section--white pipeline" id="pipeline" aria-labelledby="pipeline-heading">
      <div className="container">
        {/* Header */}
        <div className="pipeline__header">
          <span className="label">Seven-Stage Architecture</span>
          <h2 className="section-heading" id="pipeline-heading">
            How DSPM Compresses Conversation<br />— Layer by Layer
          </h2>
          <p className="section-sub">
            Click each stage to see exactly what it does and how it transforms
            the patch set. The stages run in sequence on every dialogue turn.
          </p>
        </div>

        {/* Pipeline UI */}
        <div className="pipeline__layout">
          {/* Stage list sidebar */}
          <nav className="pipeline__nav" aria-label="Pipeline stages">
            {LAYERS.map((l, i) => (
              <button
                key={l.id}
                className={`pipeline__nav-item${active === i ? ' pipeline__nav-item--active' : ''}`}
                onClick={() => setActive(i)}
                aria-pressed={active === i}
              >
                <div className="pipeline__nav-connector" aria-hidden="true">
                  <div className={`pipeline__nav-dot${active === i ? ' pipeline__nav-dot--active' : ''}`} />
                  {i < LAYERS.length - 1 && <div className="pipeline__nav-line" />}
                </div>
                <div className="pipeline__nav-content">
                  <span className="pipeline__nav-code">{l.code}</span>
                  <span className="pipeline__nav-name">{l.name}</span>
                </div>
              </button>
            ))}
          </nav>

          {/* Detail panel */}
          <div className="pipeline__detail" key={active} role="region" aria-label={`Stage ${layer.code}: ${layer.name}`}>
            {/* Stage header */}
            <div className="pipeline__detail-header">
              <div className="pipeline__detail-code-badge">{layer.code}</div>
              <div>
                <h3 className="pipeline__detail-name">{layer.name}</h3>
                <p className="pipeline__detail-tagline">{layer.tagline}</p>
              </div>
            </div>

            {/* What it does */}
            <div className="pipeline__detail-what">
              <span className="label label--muted">What this stage does</span>
              <p className="pipeline__detail-what-text">{layer.what}</p>
            </div>

            {/* Before / After */}
            <div className="pipeline__detail-panels">
              <div className="pipeline__detail-before">
                {layer.before}
              </div>
              <Arrow />
              <div className="pipeline__detail-after">
                {layer.after}
              </div>
            </div>

            {/* What changes */}
            <div className="pipeline__detail-change">
              <span className="pipeline__detail-change-label" aria-hidden="true">▸</span>
              <p>{layer.change}</p>
            </div>

            {/* Navigation buttons */}
            <div className="pipeline__detail-nav">
              <button
                className="btn btn--outline"
                onClick={() => setActive(Math.max(0, active - 1))}
                disabled={active === 0}
                aria-label="Previous stage"
              >
                ← Prev
              </button>
              <div className="pipeline__detail-progress">
                {LAYERS.map((_, i) => (
                  <div
                    key={i}
                    className={`pipeline__detail-pip${i === active ? ' pipeline__detail-pip--active' : ''}`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <button
                className="btn btn--outline"
                onClick={() => setActive(Math.min(LAYERS.length - 1, active + 1))}
                disabled={active === LAYERS.length - 1}
                aria-label="Next stage"
              >
                Next →
              </button>
            </div>
          </div>
        </div>

        {/* Pipeline overview strip */}
        <div className="pipeline__strip" aria-label="All pipeline stages at a glance">
          {LAYERS.map((l, i) => (
            <div key={l.id} className="pipeline__strip-item">
              <button
                className={`pipeline__strip-btn${active === i ? ' pipeline__strip-btn--active' : ''}`}
                onClick={() => setActive(i)}
                aria-label={`Go to stage ${l.code}`}
              >
                {l.code}
              </button>
              {i < LAYERS.length - 1 && (
                <div className="pipeline__strip-arrow" aria-hidden="true">→</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
