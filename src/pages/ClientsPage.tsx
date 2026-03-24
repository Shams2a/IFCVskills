import { useState } from 'react'
import { PlusCircle } from 'lucide-react'
import { AdminLayout } from '@/components/layout/AdminLayout'
import { ClientList } from '@/components/clients/ClientList'
import { ClientFormModal } from '@/components/clients/ClientFormModal'
import { getClients } from '@/lib/storage'

export function ClientsPage() {
  const [clients, setClients] = useState(getClients)
  const [showForm, setShowForm] = useState(false)

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Clients</h1>
            <p className="text-sm text-gray-500 mt-1">
              {clients.length} client{clients.length > 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <PlusCircle size={16} />
            Nouveau client
          </button>
        </div>
        <ClientList clients={clients} />
      </div>
      {showForm && (
        <ClientFormModal
          onClose={() => setShowForm(false)}
          onCreated={() => { setShowForm(false); setClients(getClients()) }}
        />
      )}
    </AdminLayout>
  )
}
