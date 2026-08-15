const values = [
  ['Source with care', 'We favor seasonal ingredients and long-term relationships with growers and roasters.'],
  ['Keep it welcoming', 'Good hospitality should feel generous, attentive and easy for everyone.'],
  ['Stay curious', 'Our menu changes because there is always another ingredient, process or story to explore.'],
  ['Waste less', 'We plan carefully, repurpose thoughtfully and choose durable materials wherever we can.'],
]

export function AboutPage() {
  return (
    <div className="container">
      <header className="page-header">
        <p className="eyebrow">Our story</p>
        <h1 className="page-title">Rooted here, open to everyone.</h1>
      </header>

      <section className="content-section story-grid">
        <div className="story-art" role="img" aria-label="An abstract landscape in cedar green and warm terracotta" />
        <div className="story-copy">
          <h2 className="section-title">A cafe shaped by the neighborhood.</h2>
          <p>
            Cedar began with a simple idea: make a place where excellent coffee
            and everyday food feel relaxed rather than precious. Our room is
            designed for quick morning hellos, long conversations and everything
            between.
          </p>
          <p>
            We borrow from the generous tables we grew up around—seasonal plates,
            strong coffee and the belief that there is always room for one more.
          </p>
          <div className="values-grid">
            {values.map(([title, text]) => (
              <article className="value-card" key={title}>
                <h2>{title}</h2>
                <p>{text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
