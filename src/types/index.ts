export interface ClientGroup {
  id: string
  name: string
}

export interface ClientParticipant {
  id: string
  name: string
  email: string
  role: ParticipantRole
  groupId?: string
}

export interface Client {
  id: string
  name: string
  logoUrl: string
  primaryColor: string
  groups: ClientGroup[]
  participants: ClientParticipant[]
}

export interface Question {
  id: string
  label: string
}

export type TierColor = 'red' | 'orange' | 'green' | 'blue'

export interface InterpretationTier {
  min: number
  max: number
  label: string
  color: TierColor
  description: string
  effect: string
}

export interface Competency {
  id: string
  name: string
  description: string
  questions: Question[]
  interpretationTiers?: InterpretationTier[]
}

export interface QuestionResponse {
  questionId: string
  score: number
}

export interface Sector {
  id: string
  name: string
  competencies: Competency[]
  interpretationTiers?: InterpretationTier[]
}

export type EvaluationType = 'self' | '360'
export type ParticipantRole = 'manager' | 'team_member'

export interface Participant {
  id: string
  name: string
  email: string
  role: ParticipantRole
  token: string
  submitted: boolean
  responses: Response[]
}

export interface Response {
  competencyId: string
  score: number
  comment?: string
  questionScores?: QuestionResponse[]
}

export interface CampaignTemplate {
  id: string
  name: string
  sectorId: string
  evaluationType: EvaluationType
  createdAt: string
}

export interface Campaign {
  id: string
  name: string
  clientId: string
  sectorId: string
  evaluationType: EvaluationType
  participants: Participant[]
  createdAt: string
  templateId?: string
}
