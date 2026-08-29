import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" role="contentinfo">
      <div className="container">
        <div className="footer__main">
          {/* Brand */}
          <div className="footer__brand">
            <h2 className="footer__title">Dynamic Semantic Patch Memory</h2>
            <div className="footer__author">
              <span className="footer__author-name">Dhruv Dubey</span>
              <span className="footer__author-role">Independent AI Researcher</span>
            </div>
          </div>

          {/* Links */}
          <div className="footer__links">
            <div className="footer__link-group">
              <span className="footer__link-group-label">Paper</span>
              <a
                href="https://doi.org/10.5281/zenodo.19438636"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__link"
              >
                doi.org/10.5281/zenodo.19438636
              </a>
            </div>

            <div className="footer__link-group">
              <span className="footer__link-group-label">GitHub</span>
              <a
                href="https://github.com/zatchbell1311-wq"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__link"
              >
                github.com/zatchbell1311-wq
              </a>
            </div>

            <div className="footer__link-group">
              <span className="footer__link-group-label">NPM Package</span>
              <span className="footer__link footer__link--muted">
                Coming September 6, 2026
              </span>
            </div>

            <div className="footer__link-group">
              <span className="footer__link-group-label">Feedback</span>
              <a
                href="https://oqko4akpzh2.typeform.com/to/Ky20h3hQ"
                target="_blank"
                rel="noopener noreferrer"
                className="footer__link footer__link--review"
              >
                Leave a review ↗
              </a>
            </div>
          </div>

          {/* Nav */}
          <nav className="footer__nav" aria-label="Page sections">
            <a href="#problem" className="footer__nav-link">Problem</a>
            <a href="#core-idea" className="footer__nav-link">Core Idea</a>
            <a href="#pipeline" className="footer__nav-link">Pipeline</a>
            <a href="#demo" className="footer__nav-link">Demo</a>
            <a href="#results" className="footer__nav-link">Results</a>
            <a href="#baselines" className="footer__nav-link">Baselines</a>
            <a href="#resources" className="footer__nav-link">Paper</a>
            <a href="#walkthrough" className="footer__nav-link">Walkthrough</a>
          </nav>
        </div>

        <div className="footer__bottom">
          <p className="footer__copy">
            © {year} Dhruv Dubey. Research presented independently.
          </p>
          <p className="footer__disclaimer">
            Results are from synthetic technical dialogue experiments.
            All claims are scoped to the published preprint.
          </p>
          <a
            href="https://oqko4akpzh2.typeform.com/to/Ky20h3hQ"
            target="_blank"
            rel="noopener noreferrer"
            className="footer__review-link"
          >
            Share feedback on this research →
          </a>
        </div>
      </div>
    </footer>
  );
}
