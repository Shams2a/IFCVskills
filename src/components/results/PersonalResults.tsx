import type { Participant, Competency, Sector } from '@/types'
import { RadarChartView } from '@/components/ui/RadarChart'
import { getParticipantScores, getGlobalScore, getInterpretation } from '@/lib/scoring'

const TIER_COLORS = {
  red: { bg: 'bg-red-50', border: 'border-red-200', text: 'text-red-800', dot: 'bg-red-500' },
  orange: { bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-800', dot: 'bg-orange-500' },
  green: { bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-800', dot: 'bg-green-500' },
  blue: { bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-800', dot: 'bg-blue-500' },
}

interface Props {
  participant: Participant
  competencies: Competency[]
  primaryColor: string
  sector?: Sector
}

export function PersonalResults({ participant, competencies, primaryColor, sector }: Props) {
  const scores = getParticipantScores(participant, competencies)
  const global = getGlobalScore(participant, competencies)
  const globalTier = getInterpretation(global.score, sector?.interpretationTiers)

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold text-gray-900">Vos résultats</h1>
        <p className="text-gray-600 mt-1">
          Merci pour votre participation, {participant.name}.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <RadarChartView
          datasets={[
            { label: 'Mon évaluation', data: scores, color: primaryColor },
          ]}
        />
      </div>

      {/* Global score */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="font-semibold text-gray-900 mb-3">Score global</h2>
        <div className="flex items-center gap-4">
          <div className="text-3xl font-bold text-gray-900">{global.score}</div>
          <div className="text-sm text-gray-500">/ {global.fullMark}</div>
          <div className="flex-1 h-3 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full transition-all"
              style={{
                width: `${global.fullMark > 0 ? (global.score / global.fullMark) * 100 : 0}%`,
                backgroundColor: primaryColor,
              }}
            />
          </div>
        </div>
        {globalTier && (
          <div className={`mt-4 p-4 rounded-lg border ${TIER_COLORS[globalTier.color].bg} ${TIER_COLORS[globalTier.color].border}`}>
            <div className="flex items-center gap-2 mb-1">
              <div className={`w-2.5 h-2.5 rounded-full ${TIER_COLORS[globalTier.color].dot}`} />
              <span className={`text-sm font-semibold ${TIER_COLORS[globalTier.color].text}`}>{globalTier.label}</span>
            </div>
            <p className="text-sm text-gray-700">{globalTier.description}</p>
            <p className="text-xs text-gray-500 mt-1">{globalTier.effect}</p>
          </div>
        )}
      </div>

      {/* Detail per competency */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Détail par compétence</h2>
        <div className="space-y-4">
          {scores.map((s, i) => {
            const comp = competencies[i]
            const tier = getInterpretation(s.score, comp?.interpretationTiers)
            return (
              <div key={s.competency}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm text-gray-700">{s.competency}</span>
                  <div className="flex items-center gap-3">
                    <div className="w-32 h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${s.fullMark > 0 ? (s.score / s.fullMark) * 100 : 0}%`,
                          backgroundColor: primaryColor,
                        }}
                      />
                    </div>
                    <span className="text-sm font-medium text-gray-900 w-14 text-right">
                      {s.score}/{s.fullMark}
                    </span>
                  </div>
                </div>
                {tier && (
                  <div className="flex items-center gap-1.5 mt-1">
                    <div className={`w-2 h-2 rounded-full ${TIER_COLORS[tier.color].dot}`} />
                    <span className={`text-xs font-medium ${TIER_COLORS[tier.color].text}`}>{tier.label}</span>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
