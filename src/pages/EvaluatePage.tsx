import { useParams, Navigate } from 'react-router-dom'
import { ParticipantLayout } from '@/components/layout/ParticipantLayout'
import { QuestionnairePage } from '@/components/questionnaire/QuestionnairePage'
import { getParticipantByToken, getClients, getSectors } from '@/lib/storage'

export function EvaluatePage() {
  const { token } = useParams<{ token: string }>()
  const result = token ? getParticipantByToken(token) : undefined
  const clients = getClients()
  const sectors = getSectors()

  if (!result) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900">Lien invalide</h1>
          <p className="text-gray-600 mt-2">Ce lien d'évaluation n'est pas valide ou a expiré.</p>
        </div>
      </div>
    )
  }

  const { campaign, participant } = result

  if (participant.submitted) {
    return <Navigate to={`/evaluate/${token}/results`} replace />
  }

  const client = clients.find((c) => c.id === campaign.clientId)
  const sector = sectors.find((s) => s.id === campaign.sectorId)
  const competencies = sector?.competencies ?? []

  if (!client) return null

  return (
    <ParticipantLayout client={client}>
      <QuestionnairePage
        campaign={campaign}
        participant={participant}
        competencies={competencies}
      />
    </ParticipantLayout>
  )
}
