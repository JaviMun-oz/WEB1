function ContactFormPlaceholder() {
  return (
    <section className="panel form-panel" aria-labelledby="form-title">
      <div className="panel-heading">
        <div><p className="eyebrow">A NEW CONNECTION</p><h2 id="form-title">Add a contact</h2></div>
        <span className="heading-icon" aria-hidden="true">＋</span>
      </div>
      <div className="placeholder-fields" aria-hidden="true">
        <span className="field-line wide" /><span className="field-line" /><span className="field-line" />
      </div>
      <p className="panel-hint">The contact form will live here.</p>
      <button className="primary-button" type="button" disabled>Add contact <span aria-hidden="true">↗</span></button>
    </section>
  )
}

export default ContactFormPlaceholder
