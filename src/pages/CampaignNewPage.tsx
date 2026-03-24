import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'
import { AdminLayout } from '@/components/layout/AdminLayout'
import { CampaignForm } from '@/components/campaigns/CampaignForm'
import { getClients, getSectors } from '@/lib/storage'

export function CampaignNewPage() {
  const clients = getClients()
  const sectors = getSectors()

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
          >
            <ArrowLeft size={20} />
          </Link>
          <h1 className="text-2xl font-bold text-gray-900">Nouvelle campagne</h1>
        </div>
        <CampaignForm clients={clients} sectors={sectors} />
      </div>
    </AdminLayout>
  )
}
