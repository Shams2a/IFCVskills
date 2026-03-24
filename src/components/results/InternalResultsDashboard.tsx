import type { Campaign, Competency, Client } from '@/types'
import { RadarChartView } from '@/components/ui/RadarChart'
import { getParticipantScores, getAggregatedScores } from '@/lib/scoring'

interface Props {
  campaign: Campaign
  competencies: Competency[]
  client: Client | undefined
}

const COLORS = ['#2563eb', '#059669', '#d97706', '#dc2626', '#7c3aed', '#0891b2']

export function InternalResultsDashboard({ campaign, competencies, client }: Props) {
  const submitted = campaign.participants.filter((p) => p.submitted)
  const aggregated = getAggregatedScores(submitted, competencies)
  const color = client?.primaryColor ?? '#2563eb'

  return (
    <div className="space-y-6 max-w-5xl">
      <div>
        <div className="flex items-center gap-2">
          <h1 className="text-2xl font-bold text-gray-900">Résultats — Vue Interne</h1>
          <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
            Confidentiel
          </span>
        </div>
        <p className="text-sm text-gray-500 mt-1">
          Résultats nominatifs complets • {submitted.length}/{campaign.participants.length} réponses
        </p>
      </div>

      {submitted.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-500">
          Aucun participant n'a encore répondu.
        </div>
      ) : (
        <>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Vue comparée</h2>
            <RadarChartView
              datasets={submitted.map((p, i) => ({
                label: p.name,
                data: getParticipantScores(p, competencies),
                color: COLORS[i % COLORS.length],
              }))}
            />
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Moyenne globale</h2>
            <RadarChartView
              datasets={[{ label: 'Moyenne', data: aggregated, color }]}
              height={300}
            />
          </div>

          <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-200">
              <h2 className="font-semibold text-gray-900">Détail par participant</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50">
                    <th className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase sticky left-0 bg-gray-50">
                      Participant
                    </th>
                    <th className="text-left px-4 py-2 text-xs font-medium text-gray-500 uppercase">
                      Rôle
                    </th>
                    {competencies.map((c) => (
                      <th key={c.id} className="text-center px-3 py-2 text-xs font-medium text-gray-500 uppercase whitespace-nowrap">
                        {c.name}
                      </th>
                    ))}
                    <th className="text-center px-4 py-2 text-xs font-medium text-gray-500 uppercase">
                      Total
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {submitted.map((p) => {
                    const scores = getParticipantScores(p, competencies)
                    const total = scores.reduce((a, s) => a + s.score, 0)
                    const totalMax = scores.reduce((a, s) => a + s.fullMark, 0)
                    return (
                      <tr key={p.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 text-sm font-medium text-gray-900 sticky left-0 bg-white">
                          {p.name}
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                            p.role === 'manager'
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-gray-100 text-gray-700'
                          }`}>
                            {p.role === 'manager' ? 'Manager' : 'Équipe'}
                          </span>
                        </td>
                        {scores.map((s) => {
                          const pct = s.fullMark > 0 ? s.score / s.fullMark : 0
                          return (
                            <td key={s.competency} className="px-3 py-3 text-center text-sm">
                              <span className={`inline-flex items-center justify-center min-w-[2.5rem] px-1.5 h-8 rounded-full text-xs font-medium ${
                                pct >= 0.8
                                  ? 'bg-green-100 text-green-800'
                                  : pct >= 0.6
                                    ? 'bg-yellow-100 text-yellow-800'
                                    : 'bg-red-100 text-red-800'
                              }`}>
                                {s.score}
                              </span>
                            </td>
                          )
                        })}
                        <td className="px-4 py-3 text-center text-sm font-semibold text-gray-900">
                          {total}/{totalMax}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
