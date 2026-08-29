import './NpmPackage.css';

export default function NpmPackage() {
  return (
    <section className="section section--alt npm-section" id="npm" aria-labelledby="npm-heading">
      <div className="container">
        <div className="npm__layout">
          <div className="npm__text">
            <span className="label">For Developers</span>
            <h2 className="section-heading" id="npm-heading">
              DSPM for Developers
            </h2>
            <p className="section-sub">
              An installable npm package for integrating DSPM into applications
              is currently in development. It will expose the full seven-stage
              pipeline as a configurable, composable TypeScript module.
            </p>

            <div className="npm__features">
              <div className="npm__feature">
                <span className="npm__feature-icon" aria-hidden="true">⬡</span>
                <div>
                  <h3 className="npm__feature-title">Typed patch API</h3>
                  <p className="npm__feature-desc">Full TypeScript types for all six semantic patch types.</p>
                </div>
              </div>
              <div className="npm__feature">
                <span className="npm__feature-icon" aria-hidden="true">⬡</span>
                <div>
                  <h3 className="npm__feature-title">Configurable budget</h3>
                  <p className="npm__feature-desc">Set your token budget at instantiation; the pipeline adapts.</p>
                </div>
              </div>
              <div className="npm__feature">
                <span className="npm__feature-icon" aria-hidden="true">⬡</span>
                <div>
                  <h3 className="npm__feature-title">Drop-in pipeline</h3>
                  <p className="npm__feature-desc">Wrap your existing LLM calls with a single middleware layer.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="npm__card">
            <div className="npm__card-header">
              <div className="npm__card-pkg-row">
                <div className="npm__card-npm-icon" aria-hidden="true">npm</div>
                <span className="npm__card-pkg-name">dspm</span>
              </div>
              <span className="npm__card-coming-badge">Coming Soon</span>
            </div>

            <div className="npm__card-body">
              {/* Mock terminal */}
              <div className="npm__terminal" aria-label="Future install command (not yet published)">
                <div className="npm__terminal-bar" aria-hidden="true">
                  <span /><span /><span />
                </div>
                <div className="npm__terminal-content">
                  <span className="npm__terminal-prompt">$</span>
                  <span className="npm__terminal-cmd npm__terminal-cmd--dim">npm install dspm</span>
                </div>
                <div className="npm__terminal-note">Package not yet published</div>
              </div>

              {/* Mock usage */}
              <div className="npm__code-preview" aria-label="Anticipated API (illustrative)">
                <div className="npm__code-label">Anticipated API — illustrative only</div>
                <pre className="npm__code"><code>{`import { DSPM } from 'dspm';

const memory = new DSPM({ budget: 250 });

// Add a conversation turn
memory.ingest(turn);

// Get compressed context
const ctx = memory.getContext();`}</code></pre>
              </div>
            </div>

            <div className="npm__card-footer">
              <div className="npm__release-date">
                <span className="npm__release-label">Expected release</span>
                <span className="npm__release-val">September 6, 2026</span>
              </div>

              <button
                className="btn btn--disabled npm__btn"
                disabled
                aria-label="npm package coming soon — not yet available"
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="1" y="3" width="15" height="13" rx="1" />
                  <path d="M16 8h4a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-4" />
                  <line x1="12" y1="14" x2="12" y2="17" />
                </svg>
                npm package — Coming Soon
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
