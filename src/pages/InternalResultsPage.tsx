import { useParams, Navigate, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { AdminLayout } from '@/components/layout/AdminLayout'
import { InternalResultsDashboard } from '@/components/results/InternalResultsDashboard'
import { getCampaign, getClients, getSectors } from '@/lib/storage'

export function InternalResultsPage() {
  const { id } = useParams<{ id: string }>()
  const campaign = id ? getCampaign(id) : undefined
  const clients = getClients()
  const sectors = getSectors()

  if (!campaign) return <Navigate to="/" replace />

  const client = clients.find((c) => c.id === campaign.clientId)
  const sector = sectors.find((s) => s.id === campaign.sectorId)
  const competencies = sector?.competencies ?? []

  return (
    <AdminLayout>
      <div className="space-y-6">
        <Link
          to={`/campaigns/${campaign.id}`}
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700"
        >
          <ArrowLeft size={16} />
          Retour à la campagne
        </Link>
        <InternalResultsDashboard campaign={campaign} competencies={competencies} client={client} />
      </div>
    </AdminLayout>
  )
}
