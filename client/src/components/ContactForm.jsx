import { useState } from 'react'

const emptyContact = {
  firstName: '',
  lastName: '',
  email: '',
  phone: '',
  company: '',
  jobTitle: '',
  notes: '',
}

export default function ContactForm({ contact, onSubmit, onCancel, busy }) {
  const [values, setValues] = useState(() => contact ? {
    firstName: contact.firstName || '',
    lastName: contact.lastName || '',
    email: contact.email || '',
    phone: contact.phone || '',
    company: contact.company || '',
    jobTitle: contact.jobTitle || '',
    notes: contact.notes || '',
  } : emptyContact)
  const [error, setError] = useState('')

  const update = (event) => setValues((current) => ({ ...current, [event.target.name]: event.target.value }))

  const submit = async (event) => {
    event.preventDefault()
    setError('')
    if (!values.firstName.trim() || !values.lastName.trim()) {
      setError('First name and last name are required.')
      return
    }
    try {
      await onSubmit(values)
    } catch (requestError) {
      setError(requestError.response?.data?.message || 'Unable to save contact.')
    }
  }

  const fieldClass = 'mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100'

  return (
    <form onSubmit={submit} className="space-y-4">
      {error && <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</div>}
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-medium text-slate-700">First name *
          <input name="firstName" value={values.firstName} onChange={update} className={fieldClass} required />
        </label>
        <label className="text-sm font-medium text-slate-700">Last name *
          <input name="lastName" value={values.lastName} onChange={update} className={fieldClass} required />
        </label>
        <label className="text-sm font-medium text-slate-700">Email
          <input name="email" type="email" value={values.email} onChange={update} className={fieldClass} />
        </label>
        <label className="text-sm font-medium text-slate-700">Phone
          <input name="phone" value={values.phone} onChange={update} className={fieldClass} />
        </label>
        <label className="text-sm font-medium text-slate-700">Company
          <input name="company" value={values.company} onChange={update} className={fieldClass} />
        </label>
        <label className="text-sm font-medium text-slate-700">Job title
          <input name="jobTitle" value={values.jobTitle} onChange={update} className={fieldClass} />
        </label>
      </div>
      <label className="block text-sm font-medium text-slate-700">Notes
        <textarea name="notes" value={values.notes} onChange={update} rows="4" className={fieldClass} />
      </label>
      <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
        <button type="button" onClick={onCancel} className="rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50">Cancel</button>
        <button type="submit" disabled={busy} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-60">
          {busy ? 'Saving...' : contact ? 'Save changes' : 'Add contact'}
        </button>
      </div>
    </form>
  )
}
