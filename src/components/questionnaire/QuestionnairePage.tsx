import { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Competency, Participant, Campaign, Response, Question } from '@/types'
import { LikertScale } from '@/components/ui/LikertScale'
import { submitResponses } from '@/lib/storage'

interface Props {
  campaign: Campaign
  participant: Participant
  competencies: Competency[]
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

export function QuestionnairePage({ campaign, participant, competencies }: Props) {
  const navigate = useNavigate()
  const [currentIndex, setCurrentIndex] = useState(0)
  const [scores, setScores] = useState<Record<string, number>>({})

  // Shuffle questions within each competency once on mount
  const shuffledQuestions = useMemo(
    () => new Map<string, Question[]>(
      competencies.map((c) => [c.id, shuffle(c.questions)])
    ),
    [competencies]
  )

  const totalQuestions = useMemo(
    () => competencies.reduce((sum, c) => sum + Math.max(c.questions.length, 1), 0),
    [competencies]
  )
  const answeredQuestions = Object.keys(scores).length
  const progress = totalQuestions > 0 ? answeredQuestions / totalQuestions : 0

  const current = competencies[currentIndex]
  const currentQuestions = current ? (shuffledQuestions.get(current.id) ?? current.questions) : []

  const isCompetencyComplete = (c: Competency) =>
    c.questions.length > 0
      ? c.questions.every((q) => scores[q.id] !== undefined)
      : scores[c.id] !== undefined

  const isComplete = competencies.every(isCompetencyComplete)

  const evaluatingManager = participant.role === 'team_member'
  const managerName = campaign.participants.find((p) => p.role === 'manager')?.name

  const handleScore = (questionId: string, score: number) => {
    setScores({ ...scores, [questionId]: score })
  }

  const handleSubmit = () => {
    const responses: Response[] = competencies.map((c) => {
      if (c.questions.length > 0) {
        const questionScores = c.questions.map((q) => ({
          questionId: q.id,
          score: scores[q.id] ?? 0,
        }))
        // Sum of question scores (not average)
        const sum = questionScores.reduce((a, b) => a + b.score, 0)
        return {
          competencyId: c.id,
          score: sum,
          questionScores,
        }
      }
      return { competencyId: c.id, score: scores[c.id] ?? 0 }
    })
    submitResponses(participant.token, responses)
    navigate(`/evaluate/${participant.token}/results`)
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Évaluation managériale</h1>
        <p className="text-gray-600 mt-1">
          {participant.role === 'manager'
            ? 'Auto-évaluation de vos compétences managériales'
            : `Évaluation de ${managerName ?? 'votre manager'}`}
        </p>
        {evaluatingManager && (
          <p className="text-sm text-gray-500 mt-1">
            Vos réponses resteront anonymes dans la vue client.
          </p>
        )}
      </div>

      {/* Progress bar */}
      <div>
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>{answeredQuestions} / {totalQuestions} questions répondues</span>
          <span>{Math.round(progress * 100)}%</span>
        </div>
        <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-300"
            style={{
              width: `${progress * 100}%`,
              backgroundColor: 'var(--brand-primary, #2563eb)',
            }}
          />
        </div>
      </div>

      {/* Competency navigation pills */}
      <div className="flex flex-wrap gap-2">
        {competencies.map((c, i) => {
          const answered = isCompetencyComplete(c)
          const active = i === currentIndex
          return (
            <button
              key={c.id}
              onClick={() => setCurrentIndex(i)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                active
                  ? 'text-white shadow-sm'
                  : answered
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              style={active ? { backgroundColor: 'var(--brand-primary, #2563eb)' } : undefined}
            >
              {c.name}
            </button>
          )
        })}
      </div>

      {/* Current competency with shuffled sub-questions */}
      {current && (
        <div className="bg-white rounded-xl border border-gray-200 p-8 space-y-6">
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-900">{current.name}</h2>
            <p className="text-sm text-gray-500 mt-2 max-w-md mx-auto">
              {current.description}
            </p>
          </div>

          {currentQuestions.length > 0 ? (
            <div className="space-y-6 pt-4">
              {currentQuestions.map((q, qi) => (
                <div key={q.id} className="space-y-3">
                  <p className="text-sm font-medium text-gray-700">
                    {qi + 1}. {q.label}
                  </p>
                  <LikertScale
                    value={scores[q.id] ?? null}
                    onChange={(score) => handleScore(q.id, score)}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="pt-4">
              <LikertScale
                value={scores[current.id] ?? null}
                onChange={(score) => handleScore(current.id, score)}
              />
            </div>
          )}
        </div>
      )}

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => setCurrentIndex(Math.max(0, currentIndex - 1))}
          disabled={currentIndex === 0}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Précédent
        </button>

        {currentIndex < competencies.length - 1 ? (
          <button
            type="button"
            onClick={() => setCurrentIndex(currentIndex + 1)}
            className="px-4 py-2 text-sm font-medium text-white rounded-lg"
            style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
          >
            Suivant
          </button>
        ) : (
          <button
            type="button"
            onClick={handleSubmit}
            disabled={!isComplete}
            className="px-6 py-2 text-sm font-medium text-white rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ backgroundColor: 'var(--brand-primary, #2563eb)' }}
          >
            Soumettre
          </button>
        )}
      </div>
    </div>
  )
}
