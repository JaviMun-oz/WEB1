import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { phoneCountries } from '../data/phoneCountries.js'
import { useCreateContact } from '../hooks/useContacts.js'
import { registrationSchema } from '../schemas/registrationSchema.js'

const defaultValues = {
  fullName: '',
  email: '',
  phone: '',
  phoneCountry: 'ES',
  organization: '',
}

function RegistrationForm() {
  const createContactMutation = useCreateContact()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    defaultValues,
    resolver: zodResolver(registrationSchema),
  })

  async function onSubmit(formData) {
    try {
      await createContactMutation.mutateAsync(formData)
      reset(defaultValues)
    } catch {
      // The mutation error is rendered below.
    }
  }

  function handleReset() {
    reset(defaultValues)
    createContactMutation.reset()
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

      <form className="registration-form" onSubmit={handleSubmit(onSubmit)} onReset={handleReset} noValidate>
        <div className="form-field">
          <label htmlFor="fullName">Full name</label>
          <input
            id="fullName"
            type="text"
            autoComplete="name"
            placeholder="e.g. Alex Morgan"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'fullName-error' : undefined}
            {...register('fullName')}
          />
          {errors.fullName && <p className="field-error" id="fullName-error" role="alert">{errors.fullName.message}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="email">Email address</label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="alex@example.com"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email')}
          />
          {errors.email && <p className="field-error" id="email-error" role="alert">{errors.email.message}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="phone">Phone number <span>(optional if email is provided)</span></label>
          <div className="phone-input-row">
            <select
              id="phoneCountry"
              className="country-select"
              aria-label="Phone country and calling code"
              aria-invalid={Boolean(errors.phoneCountry)}
              aria-describedby={errors.phoneCountry ? 'phoneCountry-error' : undefined}
              {...register('phoneCountry')}
            >
              {phoneCountries.map(({ countryCode, name, callingCode }) => (
                <option key={countryCode} value={countryCode}>{name} (+{callingCode})</option>
              ))}
            </select>
            <input
              id="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              placeholder="612 345 678"
              aria-invalid={Boolean(errors.phone)}
              aria-describedby={errors.phone ? 'phone-error' : undefined}
              {...register('phone')}
            />
          </div>
          {errors.phoneCountry && <p className="field-error" id="phoneCountry-error" role="alert">{errors.phoneCountry.message}</p>}
          {errors.phone && <p className="field-error" id="phone-error" role="alert">{errors.phone.message}</p>}
        </div>

        <div className="form-field">
          <label htmlFor="organization">Organization <span>(optional)</span></label>
          <input
            id="organization"
            type="text"
            autoComplete="organization"
            placeholder="Company or group"
            aria-invalid={Boolean(errors.organization)}
            aria-describedby={errors.organization ? 'organization-error' : undefined}
            {...register('organization')}
          />
          {errors.organization && <p className="field-error" id="organization-error" role="alert">{errors.organization.message}</p>}
        </div>

        <div className="form-actions">
          <button className="primary-button" type="submit" disabled={createContactMutation.isPending || isSubmitting}>
            {createContactMutation.isPending || isSubmitting ? 'Saving...' : 'Add contact'}
            {!createContactMutation.isPending && !isSubmitting && <span aria-hidden="true">&#8599;</span>}
          </button>
          <button className="reset-button" type="reset" disabled={createContactMutation.isPending || isSubmitting}>Reset</button>
        </div>
      </form>

      {createContactMutation.isError && (
        <div className="submission-error" role="alert">
          <p>{createContactMutation.error.message}</p>
          <button className="retry-button" type="button" onClick={handleSubmit(onSubmit)} disabled={isSubmitting}>
            {isSubmitting ? 'Retrying...' : 'Retry save'}
          </button>
        </div>
      )}
      {createContactMutation.isSuccess && <p className="submission-status" role="status">Contact saved successfully.</p>}
    </section>
  )
}

export default RegistrationForm
