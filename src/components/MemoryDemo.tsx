import { useState } from 'react';
import './MemoryDemo.css';

const RAW_TURNS = [
  { id: 1, text: "We need the API to respond fast \u2014 latency must stay under 200 ms.", tokens: 18 },
  { id: 2, text: "Let\u2019s go with PostgreSQL as our primary database.", tokens: 12 },
  { id: 3, text: "Okay, PostgreSQL it is. What version should we use?", tokens: 13 },
  { id: 4, text: "Version 15 should be fine. Let\u2019s set the connection pool size to 32.", tokens: 17 },
  { id: 5, text: "Right, pool_size = 32. Got it. Should we add a query timeout?", tokens: 16 },
  { id: 6, text: "Yes \u2014 set query timeout to 5 seconds.", tokens: 10 },
  { id: 7, text: "The dependency SLA was 5 days. The vendor just changed it to 3 days.", tokens: 17 },
  { id: 8, text: "Noted. We\u2019ll need to update our release schedule accordingly.", tokens: 13 },
  { id: 9, text: "Also, the cache layer should sit in front of the DB for read-heavy paths.", tokens: 17 },
  { id: 10, text: "Let\u2019s use Redis for the cache. It\u2019s well-supported.", tokens: 12 },
  { id: 11, text: "Redis confirmed. What about the migration strategy?", tokens: 10 },
  { id: 12, text: "We\u2019ll use Alembic for migrations. Standard approach.", tokens: 11 },
];

const TOTAL_RAW_TOKENS = RAW_TURNS.reduce((s, t) => s + t.tokens, 0);

const COMPRESSED_PATCHES = [
  { tag: 'CON', cls: 'con', text: 'latency ≤ 200 ms', tokens: 5, critical: true },
  { tag: 'ENT', cls: 'ent', text: 'PostgreSQL v15', tokens: 4, critical: false },
  { tag: 'DEC', cls: 'dec', text: 'pool_size = 32', tokens: 5, critical: true },
  { tag: 'DEC', cls: 'dec', text: 'timeout = 5 s', tokens: 5, critical: true },
  { tag: 'CON', cls: 'con', text: 'SLA = 3 days', tokens: 5, critical: true },
  { tag: 'ENT', cls: 'ent', text: 'Redis (cache)', tokens: 4, critical: false },
  { tag: 'COD', cls: 'cod', text: 'Alembic migration', tokens: 4, critical: false },
];

const COMPRESSED_TOKENS = COMPRESSED_PATCHES.reduce((s, p) => s + p.tokens, 0);

type Step = 'raw' | 'compressing' | 'compressed';

export default function MemoryDemo() {
  const [step, setStep] = useState<Step>('raw');

  const handleCompress = () => {
    setStep('compressing');
    setTimeout(() => setStep('compressed'), 900);
  };

  const handleReset = () => setStep('raw');

  const compressionRatio = Math.round((1 - COMPRESSED_TOKENS / TOTAL_RAW_TOKENS) * 100);

  return (
    <section className="section section--alt memdemo" id="demo" aria-labelledby="memdemo-heading">
      <div className="container">
        <div className="memdemo__header">
          <span className="label">Interactive Demo</span>
          <h2 className="section-heading" id="memdemo-heading">
            Watch a Long Dialogue<br />Become Semantic Memory
          </h2>
          <p className="section-sub">
            A multi-turn technical conversation is passed through the DSPM pipeline.
            Press <strong>Compress</strong> to watch repeated and lower-value content
            collapse into structured semantic patches.
          </p>
        </div>

        {/* Control bar */}
        <div className="memdemo__controls">
          {step !== 'compressed' ? (
            <button
              className="btn btn--primary"
              onClick={handleCompress}
              disabled={step === 'compressing'}
              aria-label="Run DSPM compression"
            >
              {step === 'compressing' ? (
                <>
                  <span className="memdemo__spinner" aria-hidden="true" />
                  Compressing…
                </>
              ) : (
                <>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <polyline points="5 12 19 12" />
                    <polyline points="13 6 19 12 13 18" />
                  </svg>
                  Compress with DSPM
                </>
              )}
            </button>
          ) : (
            <button className="btn btn--outline" onClick={handleReset}>
              ↺ Reset
            </button>
          )}

          {step === 'compressed' && (
            <div className="memdemo__stats" aria-live="polite">
              <div className="memdemo__stat">
                <span className="memdemo__stat-val">{TOTAL_RAW_TOKENS}</span>
                <span className="memdemo__stat-label">tokens in</span>
              </div>
              <div className="memdemo__stat-arrow" aria-hidden="true">→</div>
              <div className="memdemo__stat">
                <span className="memdemo__stat-val memdemo__stat-val--compressed">{COMPRESSED_TOKENS}</span>
                <span className="memdemo__stat-label">tokens out</span>
              </div>
              <div className="memdemo__stat memdemo__stat--ratio">
                <span className="memdemo__stat-val memdemo__stat-val--ratio">{compressionRatio}%</span>
                <span className="memdemo__stat-label">reduction</span>
              </div>
            </div>
          )}
        </div>

        {/* Main visual */}
        <div className="memdemo__visual">
          {/* Left — raw history */}
          <div className="memdemo__side memdemo__side--left">
            <div className="memdemo__side-header">
              <span className="label label--muted">Raw History</span>
              <span className="memdemo__token-chip memdemo__token-chip--raw">
                {TOTAL_RAW_TOKENS} tokens
              </span>
            </div>

            <div className="memdemo__scroll-area">
              {RAW_TURNS.map((turn, idx) => (
                <div
                  key={turn.id}
                  className={`memdemo__turn${step === 'compressing' || step === 'compressed' ? ' memdemo__turn--fading' : ''}`}
                  style={{ animationDelay: step === 'compressing' ? `${idx * 55}ms` : '0ms' }}
                >
                  <div className="memdemo__turn-meta">
                    <span className="memdemo__turn-id">T{turn.id}</span>
                    <span className="memdemo__turn-tok">{turn.tokens} tok</span>
                  </div>
                  <p className="memdemo__turn-text">{turn.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Center arrow */}
          <div className="memdemo__center" aria-hidden="true">
            <div className={`memdemo__pipeline-box${step === 'compressing' ? ' memdemo__pipeline-box--active' : ''}`}>
              <span className="memdemo__pipeline-label">DSPM</span>
              <div className="memdemo__pipeline-stages">
                {['T1','T2','T3','T4','T5','T6','T7'].map((t, i) => (
                  <div
                    key={t}
                    className={`memdemo__pip-stage${step === 'compressing' ? ' memdemo__pip-stage--active' : ''}`}
                    style={{ animationDelay: `${i * 110}ms` }}
                  >
                    {t}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — compressed memory */}
          <div className={`memdemo__side memdemo__side--right${step === 'compressed' ? ' memdemo__side--revealed' : ''}`}>
            <div className="memdemo__side-header">
              <span className="label">Compressed Memory</span>
              <span className="memdemo__token-chip memdemo__token-chip--mem">
                {COMPRESSED_TOKENS} tokens
              </span>
            </div>

            <div className="memdemo__patches">
              {COMPRESSED_PATCHES.map((p, i) => (
                <div
                  key={i}
                  className={`memdemo__patch memdemo__patch--${p.cls}${step === 'compressed' ? ' memdemo__patch--visible' : ''}`}
                  style={{ animationDelay: `${i * 80}ms` }}
                >
                  <span className="memdemo__patch-tag">[{p.tag}]</span>
                  <span className="memdemo__patch-text">{p.text}</span>
                  <span className="memdemo__patch-tok">{p.tokens}t</span>
                  {p.critical && <span className="memdemo__patch-crit" title="Critical patch">●</span>}
                </div>
              ))}
            </div>

            {step === 'compressed' && (
              <p className="memdemo__caption">
                DSPM compresses repeated and lower-value conversational content
                while prioritising structured semantic information.
              </p>
            )}
          </div>
        </div>

        {/* Compression bar */}
        {step === 'compressed' && (
          <div className="memdemo__bar-section" aria-label="Compression visualisation">
            <span className="label label--muted">Token budget usage</span>
            <div className="memdemo__bar-wrap">
              <div className="memdemo__bar memdemo__bar--raw" style={{ width: '100%' }}>
                <span>Raw: {TOTAL_RAW_TOKENS} tokens</span>
              </div>
            </div>
            <div className="memdemo__bar-wrap">
              <div
                className="memdemo__bar memdemo__bar--mem"
                style={{ width: `${(COMPRESSED_TOKENS / TOTAL_RAW_TOKENS) * 100}%` }}
              >
                <span>DSPM: {COMPRESSED_TOKENS} tokens</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
