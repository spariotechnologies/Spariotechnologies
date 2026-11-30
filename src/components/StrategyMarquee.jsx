const copies = ['first', 'second'];

export default function StrategyMarquee() {
  return <section className="strategy-marquee" aria-label="Our strategy">
    <p className="screen-reader-only">Our strategy is simple. But Hard to copy.</p>
    <div className="strategy-marquee-viewport" aria-hidden="true">
      <div className="strategy-marquee-track">
        {copies.map((copy) => <p className="strategy-marquee-item" key={copy}>
          <span>Our strategy is simple.</span>
          <strong>But Hard to copy.</strong>
        </p>)}
      </div>
    </div>
  </section>;
}
