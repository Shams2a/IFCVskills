import type { Campaign, Competency, Client } from '@/types'
import { RadarChartView } from '@/components/ui/RadarChart'
import { getAggregatedScores, get360Breakdown } from '@/lib/scoring'

interface Props {
  campaign: Campaign
  competencies: Competency[]
  client: Client | undefined
}

export function ClientResultsDashboard({ campaign, competencies, client }: Props) {
  const submitted = campaign.participants.filter((p) => p.submitted)
  const color = client?.primaryColor ?? '#2563eb'

  const is360 = campaign.evaluationType === '360'
  const breakdown = is360 ? get360Breakdown(campaign, competencies) : null
  const aggregated = getAggregatedScores(submitted, competencies)

  const datasets = is360 && breakdown
    ? [
        { label: 'Auto-évaluation (manager)', data: breakdown.selfScores, color },
        { label: "Moyenne de l'équipe", data: breakdown.teamAverage, color: '#f59e0b' },
      ]
    : [{ label: 'Moyenne globale', data: aggregated, color }]

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Résultats — Vue Client</h1>
        <p className="text-sm text-gray-500 mt-1">
          Résultats anonymisés • {submitted.length} participant{submitted.length > 1 ? 's' : ''} sur {campaign.participants.length}
        </p>
      </div>

      {submitted.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center text-gray-500">
          Aucun participant n'a encore répondu.
        </div>
      ) : (
        <>
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Radar des compétences</h2>
            <RadarChartView datasets={datasets} />
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="font-semibold text-gray-900 mb-4">Scores moyens</h2>
            <div className="space-y-3">
              {aggregated.map((s) => (
                <div key={s.competency} className="flex items-center justify-between">
                  <span className="text-sm text-gray-700">{s.competency}</span>
                  <div className="flex items-center gap-3">
                    <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${s.fullMark > 0 ? (s.score / s.fullMark) * 100 : 0}%`,
                          backgroundColor: color,
                        }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-14 text-right">
                      {s.score}/{s.fullMark}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
