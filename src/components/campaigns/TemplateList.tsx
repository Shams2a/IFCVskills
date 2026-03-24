import { Pencil, Trash2, Send } from 'lucide-react'
import type { CampaignTemplate, Sector } from '@/types'

interface Props {
  templates: CampaignTemplate[]
  sectors: Sector[]
  onEdit: (template: CampaignTemplate) => void
  onDelete: (id: string) => void
  onAssign: (template: CampaignTemplate) => void
}

export function TemplateList({ templates, sectors, onEdit, onDelete, onAssign }: Props) {
  const getSectorName = (id: string) => sectors.find((s) => s.id === id)?.name ?? '—'

  if (templates.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg">Aucun modèle de campagne</p>
        <p className="text-sm mt-1">Créez votre premier modèle pour commencer.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Modèle</th>
            <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Secteur</th>
            <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
            <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {templates.map((t) => (
            <tr key={t.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4">
                <div className="font-medium text-gray-900 text-sm">{t.name}</div>
                <div className="text-xs text-gray-500 mt-0.5">
                  {new Date(t.createdAt).toLocaleDateString('fr-FR')}
                </div>
              </td>
              <td className="px-6 py-4 text-sm text-gray-700">
                {getSectorName(t.sectorId)}
              </td>
              <td className="px-6 py-4">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                  t.evaluationType === '360'
                    ? 'bg-purple-100 text-purple-800'
                    : 'bg-blue-100 text-blue-800'
                }`}>
                  {t.evaluationType === '360' ? '360°' : 'Auto-évaluation'}
                </span>
              </td>
              <td className="px-6 py-4 text-right">
                <div className="flex items-center justify-end gap-1">
                  <button
                    onClick={() => onAssign(t)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 rounded-lg hover:bg-blue-50"
                    title="Assigner à un client"
                  >
                    <Send size={14} />
                    Assigner
                  </button>
                  <button
                    onClick={() => onEdit(t)}
                    className="p-1.5 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100"
                    title="Modifier"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => onDelete(t.id)}
                    className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50"
                    title="Supprimer"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
