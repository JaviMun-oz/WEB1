import { useContacts } from '../hooks/useContacts.js'

function RegistrationList() {
  const { data: contacts = [], isPending, isError, error, refetch, isFetching } = useContacts()

  return (
    <section className="panel list-panel" aria-labelledby="list-title">
      <div className="panel-heading list-heading">
        <div>
          <p className="eyebrow">YOUR PEOPLE</p>
          <h2 id="list-title">Contacts <span className="count">{String(contacts.length).padStart(2, '0')}</span></h2>
        </div>
        <span className="search-button" aria-hidden="true">&#8981;</span>
      </div>

      {isPending && <p className="panel-hint" role="status">Loading contacts...</p>}

      {isError && (
        <div className="query-error" role="alert">
          <p>{error.message}</p>
          <button type="button" className="retry-button" onClick={() => refetch()} disabled={isFetching}>
            {isFetching ? 'Retrying...' : 'Try again'}
          </button>
        </div>
      )}

      {!isPending && !isError && contacts.length === 0 && (
        <p className="panel-hint">No contacts yet. Add your first contact using the form.</p>
      )}

      {contacts.length > 0 && (
        <ul className="contact-preview">
          {contacts.map((contact) => (
            <li key={contact.id}>
              <span className="contact-avatar mint" aria-hidden="true">
                {(contact.fullName || 'Unnamed contact').split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase()}
              </span>
              <span className="contact-copy">
                <strong>{contact.fullName || 'Unnamed contact'}</strong>
                <span>{contact.email || contact.phone || 'No contact detail'}</span>
                {contact.organization && <span>{contact.organization}</span>}
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}

export default RegistrationList
