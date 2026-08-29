import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" aria-label="DSPM introduction">
      {/* Top bar */}
      <div className="hero__topbar">
        <span className="label">Research Project</span>
        <span className="hero__topbar-sep" aria-hidden="true">·</span>
        <span className="label label--muted">Dynamic Semantic Patch Memory</span>
      </div>

      {/* Main content */}
      <div className="hero__body">
        <div className="hero__text">
          <h1 className="hero__title">
            Dynamic Semantic<br />
            <span className="hero__title-accent">Patch Memory</span>
          </h1>

          <p className="hero__subtitle">
            Token-Efficient Long-Dialogue LLM Context Management
          </p>

          <p className="hero__description">
            DSPM converts long conversational history into structured semantic
            patches and maintains a budget-constrained memory by prioritising
            information that matters.
          </p>

          <div className="hero__actions">
            <a href="#pipeline" className="btn btn--primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <polyline points="9 18 15 12 9 6" />
              </svg>
              Explore DSPM
            </a>
            <a
              href="https://doi.org/10.5281/zenodo.19438636"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              Read the Paper
            </a>
          </div>
        </div>

        {/* Decorative architecture mini-diagram */}
        <div className="hero__diagram" aria-hidden="true">
          <div className="hero__diag-flow">
            <div className="hero__diag-block hero__diag-block--raw">
              <span className="hero__diag-label">RAW DIALOGUE</span>
              <div className="hero__diag-msgs">
                <div className="hero__diag-msg" />
                <div className="hero__diag-msg" />
                <div className="hero__diag-msg hero__diag-msg--long" />
                <div className="hero__diag-msg" />
                <div className="hero__diag-msg hero__diag-msg--long" />
                <div className="hero__diag-msg hero__diag-msg--med" />
                <div className="hero__diag-msg" />
              </div>
            </div>

            <div className="hero__diag-arrow">
              <div className="hero__diag-arrow-line" />
              <span className="hero__diag-arrow-label">DSPM</span>
              <div className="hero__diag-arrow-head">▼</div>
            </div>

            <div className="hero__diag-block hero__diag-block--mem">
              <span className="hero__diag-label">SEMANTIC MEMORY</span>
              <div className="hero__diag-patches">
                <div className="hero__diag-patch hero__diag-patch--con">
                  <span>[CON]</span> latency ≤ 200 ms
                </div>
                <div className="hero__diag-patch hero__diag-patch--dec">
                  <span>[DEC]</span> pool_size = 32
                </div>
                <div className="hero__diag-patch hero__diag-patch--ent">
                  <span>[ENT]</span> PostgreSQL
                </div>
                <div className="hero__diag-patch hero__diag-patch--dec">
                  <span>[DEC]</span> SLA = 3 days
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Researcher attribution */}
      <div className="hero__attribution">
        <div className="hero__attr-line" aria-hidden="true" />
        <div className="hero__attr-text">
          <span className="hero__attr-name">Dhruv Dubey</span>
          <span className="hero__attr-role">Independent AI Researcher</span>
        </div>
        <div className="hero__attr-line" aria-hidden="true" />
      </div>

      {/* Scroll hint */}
      <div className="hero__scroll-hint" aria-hidden="true">
        <div className="hero__scroll-icon">
          <div className="hero__scroll-dot" />
        </div>
      </div>
    </section>
  );
}
