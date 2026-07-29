export default function JobCardSkeleton({ isPublic }) {
  return (
    <article className={`job-card skeleton ${isPublic ? "public" : ""}`}>
      <div className="job-detail">
        <div className="skeleton-image"></div>

        <div className="job-info">
          <section className="job-title">
            <div className="skeleton-title"></div>

            <div className="job-date">
              <span>
                <div className="skeleton-text short"></div>
              </span>

              <span>
                <div className="skeleton-text short"></div>
              </span>
            </div>
          </section>

          {isPublic && (
            <section className="short-info">
              <span></span>
              <span></span>
            </section>
          )}

          {!isPublic && (
            <section className="job-action">
              <div className="skeleton-button"></div>
              <div className="skeleton-button"></div>
            </section>
          )}
        </div>
      </div>
    </article>
  );
}