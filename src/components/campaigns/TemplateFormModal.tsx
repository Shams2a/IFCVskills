import { useState } from 'react'
import { X } from 'lucide-react'
import type { CampaignTemplate, Sector, EvaluationType } from '@/types'
import { saveTemplate } from '@/lib/storage'

interface Props {
  sectors: Sector[]
  template?: CampaignTemplate
  onClose: () => void
  onSaved: () => void
}

export function TemplateFormModal({ sectors, template, onClose, onSaved }: Props) {
  const isEdit = !!template
  const [name, setName] = useState(template?.name ?? '')
  const [sectorId, setSectorId] = useState(template?.sectorId ?? sectors[0]?.id ?? '')
  const [evaluationType, setEvaluationType] = useState<EvaluationType>(template?.evaluationType ?? '360')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const t: CampaignTemplate = {
      id: template?.id ?? `tpl-${crypto.randomUUID().slice(0, 8)}`,
      name,
      sectorId,
      evaluationType,
      createdAt: template?.createdAt ?? new Date().toISOString(),
    }
    saveTemplate(t)
    onSaved()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900">
            {isEdit ? 'Modifier le modèle' : 'Nouveau modèle de campagne'}
          </h2>
          <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
            <X size={20} />
          </button>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom du modèle</label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Ex : Évaluation proximité managériale"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Secteur / Référentiel</label>
            <select
              value={sectorId}
              onChange={(e) => setSectorId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              {sectors.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Type d'évaluation</label>
            <div className="flex gap-4">
              {[
                { value: '360' as const, label: '360°', desc: "L'équipe évalue le manager et inversement" },
                { value: 'self' as const, label: 'Auto-évaluation', desc: 'Le manager évalue ses propres compétences' },
              ].map((opt) => (
                <label
                  key={opt.value}
                  className={`flex-1 flex flex-col p-3 rounded-lg border-2 cursor-pointer transition-colors ${
                    evaluationType === opt.value
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="evaluationType"
                    value={opt.value}
                    checked={evaluationType === opt.value}
                    onChange={(e) => setEvaluationType(e.target.value as EvaluationType)}
                    className="sr-only"
                  />
                  <span className="font-medium text-sm text-gray-900">{opt.label}</span>
                  <span className="text-xs text-gray-500 mt-1">{opt.desc}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex gap-2 pt-2">
            <button type="submit" className="flex-1 py-2 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 text-sm">
              {isEdit ? 'Enregistrer' : 'Créer le modèle'}
            </button>
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200">
              Annuler
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
