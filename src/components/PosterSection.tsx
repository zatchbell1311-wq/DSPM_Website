import './PosterSection.css';

export default function PosterSection() {
  return (
    <section className="section section--dark poster-section" id="poster" aria-labelledby="poster-heading">
      <div className="container">
        <div className="poster__layout">
          <div className="poster__icon" aria-hidden="true">
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <path d="M7 7h4v4H7z" />
              <path d="M13 7h4" />
              <path d="M13 11h4" />
              <path d="M7 13h10" />
              <path d="M7 17h10" />
            </svg>
          </div>

          <div className="poster__content">
            <p className="poster__eyebrow">Scanned from the CAICS research poster?</p>
            <h2 className="poster__heading" id="poster-heading">
              Welcome — here's where to go next.
            </h2>

            <div className="poster__links">
              <a href="#pipeline" className="poster__link">
                <div className="poster__link-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="2" y="3" width="20" height="14" rx="2" />
                    <line x1="8" y1="21" x2="16" y2="21" />
                    <line x1="12" y1="17" x2="12" y2="21" />
                  </svg>
                </div>
                <div className="poster__link-text">
                  <span className="poster__link-title">Explore the DSPM pipeline</span>
                  <span className="poster__link-sub">Interactive seven-stage walkthrough</span>
                </div>
                <span className="poster__link-arrow" aria-hidden="true">→</span>
              </a>

              <a
                href="https://doi.org/10.5281/zenodo.19438636"
                target="_blank"
                rel="noopener noreferrer"
                className="poster__link"
              >
                <div className="poster__link-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                  </svg>
                </div>
                <div className="poster__link-text">
                  <span className="poster__link-title">Read the paper</span>
                  <span className="poster__link-sub">doi.org/10.5281/zenodo.19438636</span>
                </div>
                <span className="poster__link-arrow" aria-hidden="true">↗</span>
              </a>

              <a
                href="https://github.com/zatchbell1311-wq"
                target="_blank"
                rel="noopener noreferrer"
                className="poster__link"
              >
                <div className="poster__link-icon" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
                  </svg>
                </div>
                <div className="poster__link-text">
                  <span className="poster__link-title">View the code</span>
                  <span className="poster__link-sub">github.com/zatchbell1311-wq</span>
                </div>
                <span className="poster__link-arrow" aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
