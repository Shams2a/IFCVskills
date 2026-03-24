import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Copy, Check, ExternalLink, BarChart3, Shield } from 'lucide-react'
import type { Campaign, Client, Sector } from '@/types'

interface Props {
  campaign: Campaign
  client: Client | undefined
  sector: Sector | undefined
}

export function CampaignDetail({ campaign, client, sector }: Props) {
  const [copiedToken, setCopiedToken] = useState<string | null>(null)

  const copyLink = (token: string) => {
    const url = `${window.location.origin}/evaluate/${token}`
    navigator.clipboard.writeText(url)
    setCopiedToken(token)
    setTimeout(() => setCopiedToken(null), 2000)
  }

  const submitted = campaign.participants.filter((p) => p.submitted).length
  const total = campaign.participants.length

  return (
    <div className="space-y-6 max-w-4xl">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{campaign.name}</h1>
          <div className="flex items-center gap-3 mt-2">
            {client && (
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: client.primaryColor }}
                />
                <span className="text-sm text-gray-600">{client.name}</span>
              </div>
            )}
            <span className="text-gray-300">|</span>
            <span className="text-sm text-gray-600">{sector?.name}</span>
            <span className="text-gray-300">|</span>
            <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
              campaign.evaluationType === '360'
                ? 'bg-purple-100 text-purple-800'
                : 'bg-blue-100 text-blue-800'
            }`}>
              {campaign.evaluationType === '360' ? '360°' : 'Auto-évaluation'}
            </span>
          </div>
        </div>
        <div className="flex gap-2">
          <Link
            to={`/campaigns/${campaign.id}/results`}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <BarChart3 size={16} />
            Résultats client
          </Link>
          <Link
            to={`/campaigns/${campaign.id}/results/internal`}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            <Shield size={16} />
            Vue interne
          </Link>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-4">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-900">
            Participants ({submitted}/{total} complétés)
          </h2>
          <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-green-500 rounded-full transition-all"
              style={{ width: `${total > 0 ? (submitted / total) * 100 : 0}%` }}
            />
          </div>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase">Nom</th>
              <th className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase">Rôle</th>
              <th className="text-center px-4 py-2 text-xs font-medium text-gray-500 uppercase">Statut</th>
              <th className="text-right px-4 py-2 text-xs font-medium text-gray-500 uppercase">Lien</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {campaign.participants.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-medium text-gray-900">{p.name}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{p.email}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                    p.role === 'manager'
                      ? 'bg-amber-100 text-amber-800'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {p.role === 'manager' ? 'Manager' : 'Équipe'}
                  </span>
                </td>
                <td className="px-4 py-3 text-center">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${
                    p.submitted
                      ? 'bg-green-100 text-green-800'
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {p.submitted ? 'Complété' : 'En attente'}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => copyLink(p.token)}
                      className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                      title="Copier le lien"
                    >
                      {copiedToken === p.token ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
                    </button>
                    <Link
                      to={`/evaluate/${p.token}`}
                      className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                      title="Ouvrir le questionnaire"
                    >
                      <ExternalLink size={16} />
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
