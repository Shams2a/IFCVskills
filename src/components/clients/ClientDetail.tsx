import { useState } from 'react'
import { Plus, Trash2, X, Pencil, Check } from 'lucide-react'
import type { Client, ClientGroup, ClientParticipant, ParticipantRole } from '@/types'
import { saveClient } from '@/lib/storage'

interface Props {
  client: Client
  onUpdate: (client: Client) => void
}

export function ClientDetail({ client, onUpdate }: Props) {
  const [filterGroupId, setFilterGroupId] = useState<string | 'all'>('all')
  const [newGroupName, setNewGroupName] = useState('')
  const [showNewGroup, setShowNewGroup] = useState(false)
  const [showNewParticipant, setShowNewParticipant] = useState(false)
  const [editingClient, setEditingClient] = useState(false)
  const [clientName, setClientName] = useState(client.name)
  const [clientLogo, setClientLogo] = useState(client.logoUrl)
  const [clientColor, setClientColor] = useState(client.primaryColor)
  const [newParticipant, setNewParticipant] = useState({
    name: '',
    email: '',
    role: 'team_member' as ParticipantRole,
    groupId: '' as string,
  })

  const persist = (updated: Client) => {
    saveClient(updated)
    onUpdate(updated)
  }

  const saveClientInfo = () => {
    persist({ ...client, name: clientName, logoUrl: clientLogo, primaryColor: clientColor })
    setEditingClient(false)
  }

  const addGroup = () => {
    if (!newGroupName.trim()) return
    const group: ClientGroup = { id: `grp-${crypto.randomUUID().slice(0, 8)}`, name: newGroupName.trim() }
    persist({ ...client, groups: [...client.groups, group] })
    setNewGroupName('')
    setShowNewGroup(false)
  }

  const removeGroup = (groupId: string) => {
    persist({
      ...client,
      groups: client.groups.filter((g) => g.id !== groupId),
      participants: client.participants.map((p) =>
        p.groupId === groupId ? { ...p, groupId: undefined } : p
      ),
    })
  }

  const addParticipant = () => {
    if (!newParticipant.name || !newParticipant.email) return
    const participant: ClientParticipant = {
      id: `cp-${crypto.randomUUID().slice(0, 8)}`,
      name: newParticipant.name,
      email: newParticipant.email,
      role: newParticipant.role,
      groupId: newParticipant.groupId || undefined,
    }
    persist({ ...client, participants: [...client.participants, participant] })
    setNewParticipant({ name: '', email: '', role: 'team_member', groupId: '' })
    setShowNewParticipant(false)
  }

  const removeParticipant = (participantId: string) => {
    persist({ ...client, participants: client.participants.filter((p) => p.id !== participantId) })
  }

  const filteredParticipants = filterGroupId === 'all'
    ? client.participants
    : client.participants.filter((p) => p.groupId === filterGroupId)

  const getGroupName = (groupId?: string) =>
    client.groups.find((g) => g.id === groupId)?.name ?? '—'

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Client header */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        {editingClient ? (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-3">
              <input
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Nom du client"
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                value={clientLogo}
                onChange={(e) => setClientLogo(e.target.value)}
                placeholder="URL du logo"
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <div className="flex items-center gap-2">
                <input
                  type="color"
                  value={clientColor}
                  onChange={(e) => setClientColor(e.target.value)}
                  className="w-10 h-10 rounded border border-gray-300 cursor-pointer"
                />
                <span className="text-sm text-gray-500">{clientColor}</span>
              </div>
            </div>
            <div className="flex gap-2">
              <button onClick={saveClientInfo} className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                <Check size={14} /> Enregistrer
              </button>
              <button onClick={() => setEditingClient(false)} className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200">
                <X size={14} /> Annuler
              </button>
            </div>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={client.logoUrl} alt={client.name} className="h-10 object-contain" />
              <div>
                <h1 className="text-xl font-bold text-gray-900">{client.name}</h1>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: client.primaryColor }} />
                  <span className="text-sm text-gray-500">{client.primaryColor}</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setEditingClient(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100"
            >
              <Pencil size={14} /> Modifier
            </button>
          </div>
        )}
      </div>

      {/* Groups */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-900">Groupes ({client.groups.length})</h2>
          <button
            onClick={() => setShowNewGroup(true)}
            className="flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            <Plus size={16} /> Ajouter un groupe
          </button>
        </div>

        {showNewGroup && (
          <div className="flex items-center gap-2 mb-4 p-3 bg-blue-50 rounded-lg">
            <input
              value={newGroupName}
              onChange={(e) => setNewGroupName(e.target.value)}
              placeholder="Nom du groupe"
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              onKeyDown={(e) => e.key === 'Enter' && addGroup()}
              autoFocus
            />
            <button onClick={addGroup} className="px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
              Ajouter
            </button>
            <button onClick={() => { setShowNewGroup(false); setNewGroupName('') }} className="p-2 text-gray-400 hover:text-gray-600">
              <X size={16} />
            </button>
          </div>
        )}

        {client.groups.length === 0 ? (
          <p className="text-sm text-gray-500">Aucun groupe défini.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {client.groups.map((group) => {
              const count = client.participants.filter((p) => p.groupId === group.id).length
              return (
                <div
                  key={group.id}
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-gray-100 rounded-full text-sm"
                >
                  <span className="font-medium text-gray-700">{group.name}</span>
                  <span className="text-gray-400">({count})</span>
                  <button
                    onClick={() => removeGroup(group.id)}
                    className="text-gray-400 hover:text-red-500"
                  >
                    <X size={14} />
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Participants */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-semibold text-gray-900">Participants ({client.participants.length})</h2>
          <div className="flex items-center gap-3">
            {client.groups.length > 0 && (
              <select
                value={filterGroupId}
                onChange={(e) => setFilterGroupId(e.target.value)}
                className="px-3 py-1.5 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="all">Tous les groupes</option>
                {client.groups.map((g) => (
                  <option key={g.id} value={g.id}>{g.name}</option>
                ))}
              </select>
            )}
            <button
              onClick={() => setShowNewParticipant(true)}
              className="flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              <Plus size={16} /> Ajouter
            </button>
          </div>
        </div>

        <table className="w-full">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase">Nom</th>
              <th className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase">Email</th>
              <th className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase">Rôle</th>
              <th className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase">Groupe</th>
              <th className="text-right px-4 py-2 text-xs font-medium text-gray-500 uppercase">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {showNewParticipant && (
              <tr className="bg-blue-50">
                <td className="px-4 py-2">
                  <input
                    value={newParticipant.name}
                    onChange={(e) => setNewParticipant({ ...newParticipant, name: e.target.value })}
                    placeholder="Nom complet"
                    className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    autoFocus
                  />
                </td>
                <td className="px-4 py-2">
                  <input
                    value={newParticipant.email}
                    onChange={(e) => setNewParticipant({ ...newParticipant, email: e.target.value })}
                    placeholder="Email"
                    type="email"
                    className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </td>
                <td className="px-4 py-2">
                  <select
                    value={newParticipant.role}
                    onChange={(e) => setNewParticipant({ ...newParticipant, role: e.target.value as ParticipantRole })}
                    className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="manager">Manager</option>
                    <option value="team_member">Membre d'équipe</option>
                  </select>
                </td>
                <td className="px-4 py-2">
                  <select
                    value={newParticipant.groupId}
                    onChange={(e) => setNewParticipant({ ...newParticipant, groupId: e.target.value })}
                    className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  >
                    <option value="">Aucun groupe</option>
                    {client.groups.map((g) => (
                      <option key={g.id} value={g.id}>{g.name}</option>
                    ))}
                  </select>
                </td>
                <td className="px-4 py-2 text-right">
                  <div className="flex items-center justify-end gap-1">
                    <button onClick={addParticipant} className="p-1.5 text-green-600 hover:text-green-700 rounded hover:bg-green-50">
                      <Check size={16} />
                    </button>
                    <button onClick={() => setShowNewParticipant(false)} className="p-1.5 text-gray-400 hover:text-gray-600 rounded hover:bg-gray-100">
                      <X size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            )}
            {filteredParticipants.map((p) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-medium text-gray-900">{p.name}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{p.email}</td>
                <td className="px-4 py-3">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                    p.role === 'manager' ? 'bg-amber-100 text-amber-800' : 'bg-gray-100 text-gray-700'
                  }`}>
                    {p.role === 'manager' ? 'Manager' : 'Équipe'}
                  </span>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{getGroupName(p.groupId)}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => removeParticipant(p.id)}
                    className="p-1.5 text-gray-400 hover:text-red-500 rounded-lg hover:bg-red-50"
                  >
                    <Trash2 size={14} />
                  </button>
                </td>
              </tr>
            ))}
            {filteredParticipants.length === 0 && !showNewParticipant && (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-sm text-gray-500">
                  Aucun participant dans ce groupe.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
