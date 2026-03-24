import { Link } from 'react-router-dom'
import { Eye, BarChart3 } from 'lucide-react'
import type { Campaign, Client } from '@/types'

interface Props {
  campaigns: Campaign[]
  clients: Client[]
}

export function CampaignList({ campaigns, clients }: Props) {
  const getClient = (id: string) => clients.find((c) => c.id === id)

  if (campaigns.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg">Aucune campagne</p>
        <p className="text-sm mt-1">Créez votre première campagne pour commencer.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
              Campagne
            </th>
            <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
              Client
            </th>
            <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
              Type
            </th>
            <th className="text-center px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
              Participants
            </th>
            <th className="text-center px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
              Progression
            </th>
            <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {campaigns.map((campaign) => {
            const client = getClient(campaign.clientId)
            const submitted = campaign.participants.filter((p) => p.submitted).length
            const total = campaign.participants.length
            const pct = total > 0 ? Math.round((submitted / total) * 100) : 0

            return (
              <tr key={campaign.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <Link to={`/campaigns/${campaign.id}`} className="font-medium text-gray-900 text-sm hover:text-blue-600 transition-colors">
                    {campaign.name}
                  </Link>
                  <div className="text-xs text-gray-500 mt-0.5">
                    {new Date(campaign.createdAt).toLocaleDateString('fr-FR')}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: client?.primaryColor }}
                    />
                    <span className="text-sm text-gray-700">{client?.name}</span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    campaign.evaluationType === '360'
                      ? 'bg-purple-100 text-purple-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}>
                    {campaign.evaluationType === '360' ? '360°' : 'Auto-évaluation'}
                  </span>
                </td>
                <td className="px-6 py-4 text-center text-sm text-gray-700">
                  {total}
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-green-500 rounded-full transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">{submitted}/{total}</span>
                  </div>
                </td>
                <td className="px-6 py-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      to={`/campaigns/${campaign.id}`}
                      className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                      title="Voir détail"
                    >
                      <Eye size={16} />
                    </Link>
                    <Link
                      to={`/campaigns/${campaign.id}/results`}
                      className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                      title="Résultats"
                    >
                      <BarChart3 size={16} />
                    </Link>
                  </div>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
