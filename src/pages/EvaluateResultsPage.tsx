import { useParams } from 'react-router-dom'
import { ParticipantLayout } from '@/components/layout/ParticipantLayout'
import { PersonalResults } from '@/components/results/PersonalResults'
import { getParticipantByToken, getClients, getSectors } from '@/lib/storage'

export function EvaluateResultsPage() {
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
  const client = clients.find((c) => c.id === campaign.clientId)
  const sector = sectors.find((s) => s.id === campaign.sectorId)
  const competencies = sector?.competencies ?? []

  if (!client) return null

  return (
    <ParticipantLayout client={client}>
      <PersonalResults
        participant={participant}
        competencies={competencies}
        primaryColor={client.primaryColor}
        sector={sector}
      />
    </ParticipantLayout>
  )
}
