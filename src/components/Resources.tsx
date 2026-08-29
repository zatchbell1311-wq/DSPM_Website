import './Resources.css';

export default function Resources() {
  return (
    <section className="section section--white resources" id="resources" aria-labelledby="resources-heading">
      <div className="container">
        <div className="resources__header">
          <span className="label">Research Resources</span>
          <h2 className="section-heading" id="resources-heading">
            Paper &amp; Code
          </h2>
          <p className="section-sub">
            The full paper and supporting materials are publicly available.
            GitHub hosts the research account; a dedicated DSPM repository
            link will be added when published.
          </p>
        </div>

        <div className="resources__grid">
          {/* Paper card */}
          <div className="resources__card resources__card--paper">
            <div className="resources__card-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
                <line x1="16" y1="13" x2="8" y2="13" />
                <line x1="16" y1="17" x2="8" y2="17" />
                <polyline points="10 9 9 9 8 9" />
              </svg>
            </div>
            <div className="resources__card-type">Preprint / Archived Paper</div>
            <h3 className="resources__card-title">
              DSPM: Dynamic Semantic Patch Memory for Token-Efficient Long-Dialogue LLM Context Management
            </h3>
            <div className="resources__card-meta">
              <div className="resources__meta-row">
                <span className="resources__meta-label">Author</span>
                <span className="resources__meta-val">Dhruv Dubey</span>
              </div>
              <div className="resources__meta-row">
                <span className="resources__meta-label">DOI</span>
                <a
                  href="https://doi.org/10.5281/zenodo.19438636"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resources__meta-link resources__meta-val"
                >
                  10.5281/zenodo.19438636
                </a>
              </div>
              <div className="resources__meta-row">
                <span className="resources__meta-label">Archive</span>
                <span className="resources__meta-val">Zenodo</span>
              </div>
            </div>
            <a
              href="https://doi.org/10.5281/zenodo.19438636"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--primary resources__btn"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                <polyline points="14 2 14 8 20 8" />
              </svg>
              Read Paper
            </a>
          </div>

          {/* GitHub card */}
          <div className="resources__card resources__card--github">
            <div className="resources__card-icon" aria-hidden="true">
              <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
            </div>
            <div className="resources__card-type">Source Code</div>
            <h3 className="resources__card-title">
              Research GitHub Account
            </h3>
            <div className="resources__card-meta">
              <div className="resources__meta-row">
                <span className="resources__meta-label">Account</span>
                <a
                  href="https://github.com/zatchbell1311-wq"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="resources__meta-link resources__meta-val"
                >
                  github.com/zatchbell1311-wq
                </a>
              </div>
              <div className="resources__meta-row">
                <span className="resources__meta-label">DSPM repo</span>
                <span className="resources__meta-val resources__meta-val--muted">
                  Link available on publication
                </span>
              </div>
            </div>
            <a
              href="https://github.com/zatchbell1311-wq"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn--outline resources__btn"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
              View GitHub
            </a>
          </div>
        </div>

        {/* Citation block */}
        <div className="resources__citation">
          <span className="label label--muted">Citation</span>
          <div className="resources__citation-box">
            <pre className="resources__citation-text"><code>{`Dubey, D. (2026). DSPM: Dynamic Semantic Patch Memory
for Token-Efficient Long-Dialogue LLM Context Management.
Zenodo. https://doi.org/10.5281/zenodo.19438636`}</code></pre>
            <button
              className="resources__citation-copy btn btn--outline"
              onClick={() => {
                navigator.clipboard?.writeText(
                  'Dubey, D. (2026). DSPM: Dynamic Semantic Patch Memory for Token-Efficient Long-Dialogue LLM Context Management. Zenodo. https://doi.org/10.5281/zenodo.19438636'
                );
              }}
              aria-label="Copy citation"
            >
              Copy
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
