export function ContactPage() {
  return (
    <div className="container">
      <header className="page-header">
        <p className="eyebrow">Come say hello</p>
        <h1 className="page-title">There is a seat waiting.</h1>
        <p className="lede">Drop by for coffee, ask about a group table, or send us a note.</p>
      </header>

      <section className="content-section contact-grid">
        <div className="contact-details">
          <div className="contact-card">
            <strong>Visit</strong>
            <span>14 Cedar Lane<br />Riverside District</span>
          </div>
          <div className="contact-card">
            <strong>Call</strong>
            <span>+1 (555) 014-2233</span>
          </div>
          <div className="contact-card">
            <strong>Hours</strong>
            <span>Weekdays · 7:00–18:00<br />Weekends · 8:00–17:00</span>
          </div>
        </div>

        <form className="contact-form" aria-describedby="contact-form-note">
          <div className="form-field">
            <label htmlFor="name">Name</label>
            <input id="name" name="name" type="text" autoComplete="name" />
          </div>
          <div className="form-field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" autoComplete="email" />
          </div>
          <div className="form-field form-field-full">
            <label htmlFor="message">Message</label>
            <textarea id="message" name="message" />
          </div>
          <p className="form-note" id="contact-form-note">
            Online messages are not available yet. Please call the cafe while we finish this service.
          </p>
          <button className="button button-primary" type="submit" disabled>
            Send message
          </button>
        </form>
      </section>
    </div>
  )
}
