import { Link } from 'react-router-dom'
import { Eye } from 'lucide-react'
import type { Sector } from '@/types'

interface Props {
  sectors: Sector[]
}

export function SectorList({ sectors }: Props) {
  if (sectors.length === 0) {
    return (
      <div className="text-center py-12 text-gray-500">
        <p className="text-lg">Aucun référentiel</p>
        <p className="text-sm mt-1">Créez votre premier secteur pour commencer.</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
      <table className="w-full">
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50">
            <th className="text-left px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Secteur</th>
            <th className="text-center px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Compétences</th>
            <th className="text-center px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Questions</th>
            <th className="text-right px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {sectors.map((sector) => {
            const totalQuestions = sector.competencies.reduce((sum, c) => sum + c.questions.length, 0)
            return (
              <tr key={sector.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4">
                  <div className="font-medium text-gray-900 text-sm">{sector.name}</div>
                </td>
                <td className="px-6 py-4 text-center text-sm text-gray-600">
                  {sector.competencies.length}
                </td>
                <td className="px-6 py-4 text-center text-sm text-gray-600">
                  {totalQuestions}
                </td>
                <td className="px-6 py-4 text-right">
                  <Link
                    to={`/referentiels/${sector.id}`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100"
                  >
                    <Eye size={16} />
                    Gérer
                  </Link>
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
