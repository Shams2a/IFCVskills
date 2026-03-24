import { Link } from 'react-router-dom'
import { Eye, Users, FolderOpen } from 'lucide-react'
import type { Client } from '@/types'

interface Props {
  clients: Client[]
}

export function ClientList({ clients }: Props) {
  if (clients.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg">Aucun client</p>
        <p className="text-sm mt-1">Créez votre premier client pour commencer.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Client</th>
            <th className="text-center px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Groupes</th>
            <th className="text-center px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Participants</th>
            <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {clients.map((client) => (
            <tr key={client.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-3 h-3 rounded-full flex-shrink-0"
                    style={{ backgroundColor: client.primaryColor }}
                  />
                  <div>
                    <div className="font-medium text-gray-900 text-sm">{client.name}</div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 text-center">
                <div className="inline-flex items-center gap-1.5 text-sm text-gray-600">
                  <FolderOpen size={14} className="text-gray-400" />
                  {client.groups.length}
                </div>
              </td>
              <td className="px-6 py-4 text-center">
                <div className="inline-flex items-center gap-1.5 text-sm text-gray-600">
                  <Users size={14} className="text-gray-400" />
                  {client.participants.length}
                </div>
              </td>
              <td className="px-6 py-4 text-right">
                <Link
                  to={`/clients/${client.id}`}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100"
                >
                  <Eye size={16} />
                  Gérer
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
