const menuSections = [
  {
    title: 'Coffee',
    description: 'Our espresso and filter coffees rotate with the seasons.',
    items: [
      ['Espresso', 'dark chocolate · citrus', '$3.50'],
      ['Cedar Flat White', 'double espresso · silky milk', '$5.00'],
      ['Cardamom Latte', 'espresso · cardamom · local honey', '$5.75'],
      ['Seasonal Filter', 'ask us what is brewing today', '$4.50'],
    ],
  },
  {
    title: 'Kitchen',
    description: 'Simple plates made fresh throughout the day.',
    items: [
      ['Labneh Toast', 'sourdough · labneh · za’atar · tomato', '$9.50'],
      ['Market Grain Bowl', 'freekeh · greens · tahini · pickles', '$13.00'],
      ['Halloumi Brioche', 'halloumi · cucumber · chili jam', '$12.50'],
      ['Olive Oil Cake', 'citrus · pistachio · yogurt cream', '$7.00'],
    ],
  },
]

export function MenuPage() {
  return (
    <div className="container">
      <header className="page-header">
        <p className="eyebrow">From the counter</p>
        <h1 className="page-title">A small menu, made with care.</h1>
        <p className="lede">Familiar flavors, seasonal produce and coffee selected for clarity and balance.</p>
      </header>

      <div className="content-section">
        {menuSections.map((section) => (
          <section className="menu-section" key={section.title}>
            <div className="menu-section-header">
              <h2 className="section-title">{section.title}</h2>
              <p>{section.description}</p>
            </div>
            <div className="menu-grid">
              {section.items.map(([name, detail, price]) => (
                <article className="menu-card" key={name}>
                  <div className="menu-item">
                    <div>
                      <h3>{name}</h3>
                      <p>{detail}</p>
                    </div>
                    <span className="menu-price">{price}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
