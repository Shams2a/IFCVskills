import { AdminLayout } from '@/components/layout/AdminLayout'
import { CampaignList } from '@/components/campaigns/CampaignList'
import { getCampaigns, getClients } from '@/lib/storage'

export function ActiveCampaignsPage() {
  const campaigns = getCampaigns()
  const clients = getClients()

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Campagnes en cours</h1>
          <p className="text-sm text-gray-500 mt-1">
            {campaigns.length} campagne{campaigns.length > 1 ? 's' : ''} assignée{campaigns.length > 1 ? 's' : ''}
          </p>
        </div>
        <CampaignList campaigns={campaigns} clients={clients} />
      </div>
    </AdminLayout>
  )
}
