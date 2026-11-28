import { useState } from 'react'
import { useForm } from 'react-hook-form'

const defaultValues = {
  fullName: '',
  email: '',
  phone: '',
  organization: '',
}

function RegistrationForm() {
  const [submittedContact, setSubmittedContact] = useState(null)
  const { register, handleSubmit, reset } = useForm({ defaultValues })

  function onSubmit(formData) {
    setSubmittedContact(formData)
  }

  function handleReset() {
    reset(defaultValues)
    setSubmittedContact(null)
  }

  return (
    <section className="panel form-panel" aria-labelledby="form-title">
      <div className="panel-heading">
        <div>
          <p className="eyebrow">A NEW CONNECTION</p>
          <h2 id="form-title">Add a contact</h2>
        </div>
        <span className="heading-icon" aria-hidden="true">+</span>
      </div>

      <form className="registration-form" onSubmit={handleSubmit(onSubmit)} onReset={handleReset}>
        <div className="form-field">
          <label htmlFor="fullName">Full name</label>
          <input id="fullName" type="text" autoComplete="name" placeholder="e.g. Alex Morgan" {...register('fullName')} />
        </div>
        <div className="form-field">
          <label htmlFor="email">Email address</label>
          <input id="email" type="email" autoComplete="email" placeholder="alex@example.com" {...register('email')} />
        </div>
        <div className="form-field">
          <label htmlFor="phone">Phone number</label>
          <input id="phone" type="tel" autoComplete="tel" placeholder="+34 600 000 000" {...register('phone')} />
        </div>
        <div className="form-field">
          <label htmlFor="organization">Organization <span>(optional)</span></label>
          <input id="organization" type="text" autoComplete="organization" placeholder="Company or group" {...register('organization')} />
        </div>
        <div className="form-actions">
          <button className="primary-button" type="submit">Add contact <span aria-hidden="true">&#8599;</span></button>
          <button className="reset-button" type="reset">Reset</button>
        </div>
      </form>

      {submittedContact && (
        <p className="submission-status" role="status">
          Contact details collected: <strong>{submittedContact.fullName || 'Unnamed contact'}</strong>
          {submittedContact.email && <> · {submittedContact.email}</>}
        </p>
      )}
    </section>
  )
}

export default RegistrationForm
