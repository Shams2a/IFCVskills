import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { X, Users } from 'lucide-react'
import type { CampaignTemplate, Campaign, Participant } from '@/types'
import { saveCampaign, getClients } from '@/lib/storage'

interface Props {
  template: CampaignTemplate
  onClose: () => void
}

export function AssignTemplateModal({ template, onClose }: Props) {
  const navigate = useNavigate()
  const clients = getClients()
  const [clientId, setClientId] = useState(clients[0]?.id ?? '')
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

  const handleSubmit = () => {
    if (selectedIds.size === 0) return

    const campaign: Campaign = {
      id: `camp-${crypto.randomUUID().slice(0, 8)}`,
      name: `${template.name} — ${selectedClient?.name ?? ''}`,
      clientId,
      sectorId: template.sectorId,
      evaluationType: template.evaluationType,
      templateId: template.id,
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
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">Assigner le modèle</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              {template.name} • {template.evaluationType === '360' ? '360°' : 'Auto-évaluation'}
            </p>
          </div>
          <button onClick={onClose} className="p-1 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
            <X size={20} />
          </button>
        </div>

        {/* Client selection */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-1">Client</label>
          <select
            value={clientId}
            onChange={(e) => handleClientChange(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {clients.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </div>

        {/* Participant selection */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-semibold text-gray-900">
              Participants
              {selectedIds.size > 0 && (
                <span className="ml-2 font-normal text-blue-600">
                  ({selectedIds.size} sélectionné{selectedIds.size > 1 ? 's' : ''})
                </span>
              )}
            </h3>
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

          {clientParticipants.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <Users size={24} className="mx-auto mb-2 text-gray-300" />
              <p className="text-sm">Ce client n'a pas encore de participants.</p>
            </div>
          ) : (
            <>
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

              <div className="space-y-1 max-h-64 overflow-y-auto">
                {filteredParticipants.map((p) => (
                  <label
                    key={p.id}
                    className={`flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition-colors ${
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

        <div className="flex gap-2 mt-6">
          <button
            onClick={handleSubmit}
            disabled={selectedIds.size === 0}
            className="flex-1 py-2.5 px-4 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Créer la campagne ({selectedIds.size} participant{selectedIds.size > 1 ? 's' : ''})
          </button>
          <button onClick={onClose} className="px-4 py-2.5 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200">
            Annuler
          </button>
        </div>
      </div>
    </div>
  )
}
