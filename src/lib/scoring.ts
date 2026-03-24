import type { Participant, Competency, Campaign, Response, InterpretationTier } from '@/types'

export interface ScorePoint {
  competency: string
  score: number
  fullMark: number
}

function getFullMark(c: Competency): number {
  return c.questions.length > 0 ? c.questions.length * 4 : 4
}

function resolveScore(response: Response | undefined, _competency?: Competency): number {
  if (!response) return 0
  if (response.questionScores && response.questionScores.length > 0) {
    // Sum of all question scores (0-4 each)
    return response.questionScores.reduce((a, b) => a + b.score, 0)
  }
  // Legacy fallback: direct score
  return response.score ?? 0
}

export function getParticipantScores(
  participant: Participant,
  competencies: Competency[]
): ScorePoint[] {
  return competencies.map((c) => {
    const response = participant.responses.find((r) => r.competencyId === c.id)
    return {
      competency: c.name,
      score: Math.round(resolveScore(response, c) * 10) / 10,
      fullMark: getFullMark(c),
    }
  })
}

export function getAggregatedScores(
  participants: Participant[],
  competencies: Competency[]
): ScorePoint[] {
  const submitted = participants.filter((p) => p.submitted)
  if (submitted.length === 0) {
    return competencies.map((c) => ({ competency: c.name, score: 0, fullMark: getFullMark(c) }))
  }

  return competencies.map((c) => {
    const scores = submitted
      .map((p) => resolveScore(p.responses.find((r) => r.competencyId === c.id), c))
      .filter((s) => s > 0)

    const avg = scores.length > 0 ? scores.reduce((a, b) => a + b, 0) / scores.length : 0

    return {
      competency: c.name,
      score: Math.round(avg * 10) / 10,
      fullMark: getFullMark(c),
    }
  })
}

export function get360Breakdown(
  campaign: Campaign,
  competencies: Competency[]
): { selfScores: ScorePoint[]; teamAverage: ScorePoint[] } {
  const manager = campaign.participants.find((p) => p.role === 'manager')
  const teamMembers = campaign.participants.filter((p) => p.role === 'team_member')

  const selfScores = manager && manager.submitted
    ? getParticipantScores(manager, competencies)
    : competencies.map((c) => ({ competency: c.name, score: 0, fullMark: getFullMark(c) }))

  const teamAverage = getAggregatedScores(teamMembers, competencies)

  return { selfScores, teamAverage }
}

export function getGlobalScore(
  participant: Participant,
  competencies: Competency[]
): { score: number; fullMark: number } {
  const scores = getParticipantScores(participant, competencies)
  return {
    score: Math.round(scores.reduce((a, s) => a + s.score, 0) * 10) / 10,
    fullMark: scores.reduce((a, s) => a + s.fullMark, 0),
  }
}

export function getInterpretation(
  score: number,
  tiers?: InterpretationTier[]
): InterpretationTier | undefined {
  if (!tiers || tiers.length === 0) return undefined
  return tiers.find((t) => score >= t.min && score <= t.max)
}
