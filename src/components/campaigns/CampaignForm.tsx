import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { Users } from 'lucide-react'
import type { Client, Sector, Campaign, EvaluationType, Participant } from '@/types'
import { saveCampaign } from '@/lib/storage'

interface Props {
  clients: Client[]
  sectors: Sector[]
}

export function CampaignForm({ clients, sectors }: Props) {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [clientId, setClientId] = useState(clients[0]?.id ?? '')
  const [sectorId, setSectorId] = useState(sectors[0]?.id ?? '')
  const [evaluationType, setEvaluationType] = useState<EvaluationType>('360')
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [filterGroupId, setFilterGroupId] = useState<string | 'all'>('all')

  const selectedClient = useMemo(() => clients.find((c) => c.id === clientId), [clients, clientId])
  const clientParticipants = selectedClient?.participants ?? []
  const clientGroups = selectedClient?.groups ?? []

  const filteredParticipants = filterGroupId === 'all'
    ? clientParticipants
    : clientParticipants.filter((p) => p.groupId === filterGroupId)

  const toggleParticipant = (id: string) => {
    const next = new Set(selectedIds)
    if (next.has(id)) next.delete(id)
    else next.add(id)
    setSelectedIds(next)
  }

  const toggleGroup = (groupId: string) => {
    const groupMembers = clientParticipants.filter((p) => p.groupId === groupId)
    const allSelected = groupMembers.every((p) => selectedIds.has(p.id))
    const next = new Set(selectedIds)
    groupMembers.forEach((p) => {
      if (allSelected) next.delete(p.id)
      else next.add(p.id)
    })
    setSelectedIds(next)
  }

  const toggleAll = () => {
    if (selectedIds.size === clientParticipants.length) {
      setSelectedIds(new Set())
    } else {
      setSelectedIds(new Set(clientParticipants.map((p) => p.id)))
    }
  }

  const handleClientChange = (newClientId: string) => {
    setClientId(newClientId)
    setSelectedIds(new Set())
    setFilterGroupId('all')
  }

  const getGroupName = (groupId?: string) =>
    clientGroups.find((g) => g.id === groupId)?.name ?? '—'

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedIds.size === 0) return

    const campaign: Campaign = {
      id: `camp-${crypto.randomUUID().slice(0, 8)}`,
      name,
      clientId,
      sectorId,
      evaluationType,
      createdAt: new Date().toISOString(),
      participants: clientParticipants
        .filter((p) => selectedIds.has(p.id))
        .map((p): Participant => ({
          id: `p-${crypto.randomUUID().slice(0, 8)}`,
          name: p.name,
          email: p.email,
          role: p.role,
          token: crypto.randomUUID(),
          submitted: false,
          responses: [],
        })),
    }

    saveCampaign(campaign)
    navigate(`/campaigns/${campaign.id}`)
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8 max-w-2xl">
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">Informations générales</h2>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nom de la campagne
          </label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ex : Évaluation Q1 2025 — Client"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Client</label>
            <select
              value={clientId}
              onChange={(e) => handleClientChange(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {clients.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Secteur</label>
            <select
              value={sectorId}
              onChange={(e) => setSectorId(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {sectors.map((s) => (
                <option key={s.id} value={s.id}>{s.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Type d'évaluation
          </label>
          <div className="flex gap-4">
            {[
              { value: '360' as const, label: '360°', desc: "L'équipe évalue le manager et inversement" },
              { value: 'self' as const, label: 'Auto-évaluation', desc: 'Le manager évalue ses propres compétences' },
            ].map((opt) => (
              <label
                key={opt.value}
                className={`flex-1 flex flex-col p-4 rounded-lg border-2 cursor-pointer transition-colors ${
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
      </div>

      {/* Participant selection from client roster */}
      <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-900">
            Participants
            {selectedIds.size > 0 && (
              <span className="ml-2 text-sm font-normal text-blue-600">
                ({selectedIds.size} sélectionné{selectedIds.size > 1 ? 's' : ''})
              </span>
            )}
          </h2>
          <div className="flex items-center gap-3">
            {clientGroups.length > 0 && (
              <select
                value={filterGroupId}
                onChange={(e) => setFilterGroupId(e.target.value)}
                className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Tous les groupes</option>
                {clientGroups.map((g) => (
                  <option key={g.id} value={g.id}>{g.name}</option>
                ))}
              </select>
            )}
          </div>
        </div>

        {clientParticipants.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Users size={24} className="mx-auto mb-2 text-gray-300" />
            <p className="text-sm">Ce client n'a pas encore de participants.</p>
            <p className="text-xs mt-1">Ajoutez-les d'abord dans la fiche client.</p>
          </div>
        ) : (
          <>
            {/* Group quick-select buttons */}
            {clientGroups.length > 0 && (
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={toggleAll}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    selectedIds.size === clientParticipants.length
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Tout sélectionner
                </button>
                {clientGroups.map((group) => {
                  const members = clientParticipants.filter((p) => p.groupId === group.id)
                  const allSelected = members.length > 0 && members.every((p) => selectedIds.has(p.id))
                  return (
                    <button
                      key={group.id}
                      type="button"
                      onClick={() => toggleGroup(group.id)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${
                        allSelected
                          ? 'bg-blue-100 text-blue-800'
                          : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                    >
                      {group.name} ({members.length})
                    </button>
                  )
                })}
              </div>
            )}

            {/* Participant checkboxes */}
            <div className="space-y-1">
              {filteredParticipants.map((p) => (
                <label
                  key={p.id}
                  className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedIds.has(p.id) ? 'bg-blue-50' : 'hover:bg-gray-50'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={selectedIds.has(p.id)}
                    onChange={() => toggleParticipant(p.id)}
                    className="w-4 h-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                  />
                  <div className="flex-1 flex items-center justify-between">
                    <div>
                      <span className="text-sm font-medium text-gray-900">{p.name}</span>
                      <span className="text-sm text-gray-500 ml-2">{p.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                        p.role === 'manager' ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-700'
                      }`}>
                        {p.role === 'manager' ? 'Manager' : 'Équipe'}
                      </span>
                      {p.groupId && (
                        <span className="text-xs text-gray-400">{getGroupName(p.groupId)}</span>
                      )}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </>
        )}
      </div>

      <button
        type="submit"
        disabled={selectedIds.size === 0}
        className="w-full py-3 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
      >
        Créer la campagne ({selectedIds.size} participant{selectedIds.size > 1 ? 's' : ''})
      </button>
    </form>
  )
}
