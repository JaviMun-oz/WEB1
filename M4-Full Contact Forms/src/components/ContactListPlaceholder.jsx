const previewContacts = [
  { initials: 'AM', name: 'Alex Morgan', detail: 'alex@example.com', color: 'peach' },
  { initials: 'JL', name: 'Jamie Lee', detail: 'jamie@example.com', color: 'lavender' },
  { initials: 'SR', name: 'Sam Rivera', detail: 'sam@example.com', color: 'mint' },
]

function ContactListPlaceholder() {
  return (
    <section className="panel list-panel" aria-labelledby="list-title">
      <div className="panel-heading list-heading">
        <div><p className="eyebrow">YOUR PEOPLE</p><h2 id="list-title">Contacts <span className="count">03</span></h2></div>
        <button className="search-button" type="button" aria-label="Search contacts" disabled>&#8981;</button>
      </div>
      <p className="panel-hint">Your saved contacts will appear here.</p>
      <ul className="contact-preview">
        {previewContacts.map((contact) => (
          <li key={contact.name}>
            <span className={`contact-avatar ${contact.color}`}>{contact.initials}</span>
            <span className="contact-copy"><strong>{contact.name}</strong><span>{contact.detail}</span></span>
            <span className="contact-arrow" aria-hidden="true">&#8599;</span>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default ContactListPlaceholder
