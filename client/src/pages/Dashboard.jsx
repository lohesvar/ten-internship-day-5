import { useCallback, useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar'
import StatCard from '../components/StatCard'
import ContactTable from '../components/ContactTable'
import ContactForm from '../components/ContactForm'
import Modal from '../components/Modal'
import { contactApi, getErrorMessage } from '../services/api'

export default function Dashboard() {
  const [activeView, setActiveView] = useState('overview')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [contacts, setContacts] = useState([])
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, pages: 1 })
  const [search, setSearch] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [formOpen, setFormOpen] = useState(false)
  const [editing, setEditing] = useState(null)
  const [selected, setSelected] = useState(null)
  const [saving, setSaving] = useState(false)

  const loadContacts = useCallback(async (page = 1, query = '') => {
    setLoading(true)
    setError('')
    try {
      const response = await contactApi.list({ page, limit: pagination.limit, search: query })
      setContacts(response.data.data.contacts)
      setPagination(response.data.data.pagination)
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    } finally {
      setLoading(false)
    }
  }, [pagination.limit])

  useEffect(() => {
    const timer = window.setTimeout(() => loadContacts(1, search), 250)
    return () => window.clearTimeout(timer)
  }, [search, loadContacts])

  const openCreate = () => {
    setEditing(null)
    setFormOpen(true)
  }

  const openEdit = (contact) => {
    setEditing(contact)
    setSelected(null)
    setFormOpen(true)
  }

  const saveContact = async (values) => {
    setSaving(true)
    try {
      if (editing) {
        await contactApi.update(editing._id, values)
        setNotice('Contact updated.')
      } else {
        await contactApi.create(values)
        setNotice('Contact created.')
      }
      setFormOpen(false)
      setEditing(null)
      await loadContacts(1, search)
    } finally {
      setSaving(false)
    }
  }

  const deleteContact = async (contact) => {
    if (!window.confirm(`Delete ${contact.fullName}?`)) return
    try {
      await contactApi.remove(contact._id)
      setNotice('Contact deleted.')
      setSelected(null)
      await loadContacts(pagination.page, search)
    } catch (requestError) {
      setError(getErrorMessage(requestError))
    }
  }

  useEffect(() => {
    if (!notice) return
    const timer = window.setTimeout(() => setNotice(''), 3000)
    return () => window.clearTimeout(timer)
  }, [notice])

  const changePage = (page) => loadContacts(page, search)

  return (
    <div className="flex min-h-screen bg-slate-50">
      <Sidebar activeView={activeView} onViewChange={setActiveView} open={mobileOpen} onClose={() => setMobileOpen(false)} />
      <main className="min-w-0 flex-1">
        <header className="flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6 lg:px-8">
          <button type="button" onClick={() => setMobileOpen(true)} className="rounded-md border border-slate-200 px-3 py-2 text-sm lg:hidden">Menu</button>
          <h1 className="text-lg font-semibold text-slate-950">{activeView === 'overview' ? 'Overview' : 'Contacts'}</h1>
          <button type="button" onClick={openCreate} className="rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700 sm:px-4">Add contact</button>
        </header>

        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          {notice && <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">{notice}</div>}
          {error && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

          {activeView === 'overview' && (
            <section className="mb-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <StatCard label="Total contacts" value={pagination.total} detail="Contacts owned by your account" />
              <StatCard label="Current page" value={contacts.length} detail={`Page ${pagination.page} of ${pagination.pages}`} />
              <StatCard label="Search results" value={search ? contacts.length : pagination.total} detail={search ? `For "${search}"` : 'Across all contact records'} />
            </section>
          )}

          <section>
            <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-base font-semibold text-slate-950">Contact directory</h2>
                <p className="mt-1 text-sm text-slate-500">Manage contacts linked to your account.</p>
              </div>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search contacts..."
                className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 sm:w-72"
              />
            </div>

            <ContactTable
              contacts={contacts}
              loading={loading}
              onEdit={openEdit}
              onDelete={deleteContact}
              onSelect={setSelected}
            />

            {pagination.pages > 1 && (
              <div className="mt-4 flex items-center justify-between">
                <span className="text-sm text-slate-500">Page {pagination.page} of {pagination.pages}</span>
                <div className="flex gap-2">
                  <button type="button" disabled={pagination.page <= 1} onClick={() => changePage(pagination.page - 1)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:opacity-40">Previous</button>
                  <button type="button" disabled={pagination.page >= pagination.pages} onClick={() => changePage(pagination.page + 1)} className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm disabled:opacity-40">Next</button>
                </div>
              </div>
            )}
          </section>
        </div>
      </main>

      <Modal open={formOpen} title={editing ? 'Edit contact' : 'Add contact'} onClose={() => setFormOpen(false)}>
        <ContactForm key={editing?._id || 'new-contact'} contact={editing} onSubmit={saveContact} onCancel={() => setFormOpen(false)} busy={saving} />
      </Modal>

      <Modal open={Boolean(selected)} title="Contact details" onClose={() => setSelected(null)}>
        {selected && (
          <div className="space-y-4">
            <div>
              <div className="text-xl font-semibold text-slate-950">{selected.fullName}</div>
              <div className="mt-1 text-sm text-slate-500">{selected.jobTitle || 'No job title'}{selected.company ? ` at ${selected.company}` : ''}</div>
            </div>
            <dl className="grid gap-3 rounded-lg border border-slate-200 p-4 text-sm sm:grid-cols-2">
              <div><dt className="text-slate-500">Email</dt><dd className="mt-1 break-all text-slate-900">{selected.email || '—'}</dd></div>
              <div><dt className="text-slate-500">Phone</dt><dd className="mt-1 text-slate-900">{selected.phone || '—'}</dd></div>
            </dl>
            <div>
              <div className="text-sm font-medium text-slate-700">Notes</div>
              <p className="mt-2 whitespace-pre-wrap rounded-lg bg-slate-50 p-3 text-sm text-slate-600">{selected.notes || 'No notes'}</p>
            </div>
            <div className="flex justify-end gap-3 border-t border-slate-100 pt-4">
              <button type="button" onClick={() => deleteContact(selected)} className="rounded-lg border border-red-200 px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-50">Delete</button>
              <button type="button" onClick={() => openEdit(selected)} className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Edit contact</button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
