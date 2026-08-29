import './ReviewBanner.css';

const REVIEW_URL = 'https://oqko4akpzh2.typeform.com/to/Ky20h3hQ';

export default function ReviewBanner() {
  return (
    <section className="review-banner" aria-labelledby="review-heading">
      <div className="container">
        <div className="review-banner__inner">
          {/* Icon */}
          <div className="review-banner__icon" aria-hidden="true">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>

          {/* Text */}
          <div className="review-banner__text">
            <h2 className="review-banner__heading" id="review-heading">
              Share your feedback on DSPM
            </h2>
            <p className="review-banner__sub">
              Read the paper, explored the pipeline, or attended the poster session?
              Your thoughts help improve this research.
            </p>
          </div>

          {/* CTA */}
          <a
            href={REVIEW_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--primary review-banner__btn"
            aria-label="Open DSPM feedback form (opens in new tab)"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            Leave a Review
          </a>
        </div>
      </div>
    </section>
  );
}
