import { useState } from 'react'
import { PlusCircle } from 'lucide-react'
import { AdminLayout } from '@/components/layout/AdminLayout'
import { SectorList } from '@/components/referentiels/SectorList'
import { SectorFormModal } from '@/components/referentiels/SectorFormModal'
import { getSectors } from '@/lib/storage'

export function ReferentielsPage() {
  const [sectors, setSectors] = useState(getSectors)
  const [showForm, setShowForm] = useState(false)

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Référentiels</h1>
            <p className="text-sm text-gray-500 mt-1">
              {sectors.length} secteur{sectors.length > 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <PlusCircle size={16} />
            Nouveau secteur
          </button>
        </div>
        <SectorList sectors={sectors} />
      </div>
      {showForm && (
        <SectorFormModal
          onClose={() => setShowForm(false)}
          onCreated={() => { setShowForm(false); setSectors(getSectors()) }}
        />
      )}
    </AdminLayout>
  )
}
