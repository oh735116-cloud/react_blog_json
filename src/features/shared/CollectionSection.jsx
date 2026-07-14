/**
 * @param {{
 *   children: import("react").ReactNode,
 *   count: number,
 *   countLabel: string,
 *   id: string,
 *   title: string
 * }} props
 */
export function CollectionSection({ children, count, countLabel, id, title }) {
  return (
    <section className="feed-section" id={id} aria-labelledby={`${id}-title`}>
      <div className="feed-heading">
        <div>
          <p className="section-kicker">FETCH RESULT</p>
          <h2 id={`${id}-title`}>{title}</h2>
        </div>
        <div className="feed-status">
          <p className="feed-count" aria-live="polite">
            <strong>{count}</strong>{countLabel}
          </p>
        </div>
      </div>

      {children}
    </section>
  );
}
