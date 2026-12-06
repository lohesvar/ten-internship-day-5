export default function ContactTable({ contacts, loading, onEdit, onDelete, onSelect }) {
  if (loading) {
    return <div className="rounded-xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-500">Loading contacts...</div>
  }
  if (!contacts.length) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
        <div className="text-sm font-medium text-slate-900">No contacts found</div>
        <div className="mt-1 text-sm text-slate-500">Add a contact or adjust your search.</div>
      </div>
    )
  }
  return (
    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left">
          <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-3">Contact</th>
              <th className="px-5 py-3">Company</th>
              <th className="px-5 py-3">Phone</th>
              <th className="px-5 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {contacts.map((contact) => (
              <tr key={contact._id} className="hover:bg-slate-50">
                <td className="px-5 py-4">
                  <button type="button" onClick={() => onSelect(contact)} className="text-left">
                    <div className="text-sm font-semibold text-slate-900">{contact.fullName}</div>
                    <div className="mt-0.5 text-xs text-slate-500">{contact.email || 'No email'}</div>
                  </button>
                </td>
                <td className="px-5 py-4">
                  <div className="text-sm text-slate-700">{contact.company || '—'}</div>
                  <div className="mt-0.5 text-xs text-slate-500">{contact.jobTitle || ''}</div>
                </td>
                <td className="px-5 py-4 text-sm text-slate-600">{contact.phone || '—'}</td>
                <td className="px-5 py-4 text-right">
                  <button type="button" onClick={() => onEdit(contact)} className="mr-3 text-sm font-medium text-blue-600 hover:text-blue-800">Edit</button>
                  <button type="button" onClick={() => onDelete(contact)} className="text-sm font-medium text-red-600 hover:text-red-800">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
