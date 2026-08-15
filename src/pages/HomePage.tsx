import { Link } from 'react-router-dom'

const features = [
  {
    title: 'Thoughtful coffee',
    text: 'Seasonal beans, carefully dialed in and served without the rush.',
  },
  {
    title: 'A neighborhood table',
    text: 'Breakfast, lunch and small plates built around ingredients we trust.',
  },
  {
    title: 'Room to settle in',
    text: 'A warm corner for slow mornings, working afternoons and familiar faces.',
  },
]

export function HomePage() {
  return (
    <>
      <section className="container hero">
        <div>
          <p className="eyebrow">Your everyday gathering place</p>
          <h1 className="display-title">Coffee with roots.</h1>
          <p className="lede">
            Cedar Cafe is a calm neighborhood kitchen for generous coffee,
            seasonal food and time well spent together.
          </p>
          <div className="hero-actions">
            <Link className="button button-primary" to="/menu">Explore the menu</Link>
            <Link className="button button-secondary" to="/contact">Find the cafe</Link>
          </div>
        </div>
        <div className="hero-art" aria-label="An abstract illustration inspired by coffee and cedar trees">
          <div className="hero-panel" aria-hidden="true" />
          <div className="hours-card">
            <strong>Open daily</strong>
            <span>Monday–Friday · 7:00–18:00</span>
            <span>Saturday–Sunday · 8:00–17:00</span>
          </div>
        </div>
      </section>

      <section className="feature-band">
        <div className="container feature-grid">
          {features.map((feature, index) => (
            <article className="feature-card" key={feature.title}>
              <span className="feature-number">0{index + 1}</span>
              <h2>{feature.title}</h2>
              <p>{feature.text}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  )
}
