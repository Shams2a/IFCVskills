import { useState } from 'react'
import { Plus, Trash2, X, Pencil, Check, ChevronDown, ChevronRight } from 'lucide-react'
import type { Sector, Competency, Question, InterpretationTier, TierColor } from '@/types'
import { saveSector } from '@/lib/storage'

const TIER_DEFAULTS: { color: TierColor; defaultLabel: string }[] = [
  { color: 'red', defaultLabel: 'Insuffisant' },
  { color: 'orange', defaultLabel: 'Irrégulier' },
  { color: 'green', defaultLabel: 'Structurant' },
  { color: 'blue', defaultLabel: 'Très fort' },
]

const TIER_STYLES: Record<TierColor, { bg: string; border: string; dot: string; text: string }> = {
  red: { bg: 'bg-red-50', border: 'border-red-200', dot: 'bg-red-500', text: 'text-red-700' },
  orange: { bg: 'bg-orange-50', border: 'border-orange-200', dot: 'bg-orange-500', text: 'text-orange-700' },
  green: { bg: 'bg-green-50', border: 'border-green-200', dot: 'bg-green-500', text: 'text-green-700' },
  blue: { bg: 'bg-blue-50', border: 'border-blue-200', dot: 'bg-blue-500', text: 'text-blue-700' },
}

function TierEditor({ tiers, onChange, maxScore }: {
  tiers: InterpretationTier[]
  onChange: (tiers: InterpretationTier[]) => void
  maxScore: number
}) {
  const ensureTiers = (): InterpretationTier[] => {
    if (tiers.length === 4) return tiers
    return TIER_DEFAULTS.map((d, i) => {
      const existing = tiers[i]
      return {
        min: existing?.min ?? 0,
        max: existing?.max ?? 0,
        label: existing?.label ?? d.defaultLabel,
        color: existing?.color ?? d.color,
        description: existing?.description ?? '',
        effect: existing?.effect ?? '',
      }
    })
  }

  const currentTiers = ensureTiers()

  const updateTier = (index: number, field: keyof InterpretationTier, value: string | number) => {
    const updated = currentTiers.map((t, i) =>
      i === index ? { ...t, [field]: value } : t
    )
    onChange(updated)
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Paliers d'interprétation</h4>
        <span className="text-xs text-gray-400">Score max : {maxScore}</span>
      </div>
      {currentTiers.map((tier, i) => {
        const style = TIER_STYLES[TIER_DEFAULTS[i].color]
        return (
          <div key={i} className={`rounded-lg border p-3 space-y-2 ${style.bg} ${style.border}`}>
            <div className="flex items-center gap-2">
              <div className={`w-2.5 h-2.5 rounded-full flex-shrink-0 ${style.dot}`} />
              <div className="flex items-center gap-2 flex-1">
                <input
                  type="number"
                  min={0}
                  max={maxScore}
                  value={tier.min}
                  onChange={(e) => updateTier(i, 'min', parseInt(e.target.value) || 0)}
                  className="w-16 px-2 py-1 border border-gray-300 rounded text-xs text-center focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="Min"
                />
                <span className="text-xs text-gray-400">à</span>
                <input
                  type="number"
                  min={0}
                  max={maxScore}
                  value={tier.max}
                  onChange={(e) => updateTier(i, 'max', parseInt(e.target.value) || 0)}
                  className="w-16 px-2 py-1 border border-gray-300 rounded text-xs text-center focus:outline-none focus:ring-1 focus:ring-blue-500"
                  placeholder="Max"
                />
                <span className="text-xs text-gray-400">—</span>
                <input
                  value={tier.label}
                  onChange={(e) => updateTier(i, 'label', e.target.value)}
                  className={`flex-1 px-2 py-1 border border-gray-300 rounded text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-blue-500 ${style.text}`}
                  placeholder="Label (ex: Bienveillance structurante)"
                />
              </div>
            </div>
            <input
              value={tier.description}
              onChange={(e) => updateTier(i, 'description', e.target.value)}
              className="w-full px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Description / diagnostic"
            />
            <input
              value={tier.effect}
              onChange={(e) => updateTier(i, 'effect', e.target.value)}
              className="w-full px-2 py-1 border border-gray-300 rounded text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
              placeholder="Effet probable sur l'équipe / vigilance"
            />
          </div>
        )
      })}
      {tiers.length === 0 && (
        <button
          onClick={() => onChange(TIER_DEFAULTS.map((d) => ({ min: 0, max: 0, label: d.defaultLabel, color: d.color, description: '', effect: '' })))}
          className="w-full py-2 text-xs font-medium text-blue-600 hover:text-blue-700 bg-white border border-dashed border-blue-300 rounded-lg hover:bg-blue-50"
        >
          + Initialiser les 4 paliers
        </button>
      )}
    </div>
  )
}

interface Props {
  sector: Sector
  onUpdate: (sector: Sector) => void
}

export function SectorDetail({ sector, onUpdate }: Props) {
  const [editingName, setEditingName] = useState(false)
  const [sectorName, setSectorName] = useState(sector.name)
  const [expandedComp, setExpandedComp] = useState<string | null>(null)
  const [showNewComp, setShowNewComp] = useState(false)
  const [newCompName, setNewCompName] = useState('')
  const [newCompDesc, setNewCompDesc] = useState('')
  const [editingCompId, setEditingCompId] = useState<string | null>(null)
  const [editCompName, setEditCompName] = useState('')
  const [editCompDesc, setEditCompDesc] = useState('')
  const [newQuestionLabel, setNewQuestionLabel] = useState('')

  const persist = (updated: Sector) => {
    saveSector(updated)
    onUpdate(updated)
  }

  const saveSectorName = () => {
    persist({ ...sector, name: sectorName })
    setEditingName(false)
  }

  const addCompetency = () => {
    if (!newCompName.trim()) return
    const comp: Competency = {
      id: `comp-${crypto.randomUUID().slice(0, 8)}`,
      name: newCompName.trim(),
      description: newCompDesc.trim(),
      questions: [],
    }
    persist({ ...sector, competencies: [...sector.competencies, comp] })
    setNewCompName('')
    setNewCompDesc('')
    setShowNewComp(false)
    setExpandedComp(comp.id)
  }

  const removeCompetency = (compId: string) => {
    persist({ ...sector, competencies: sector.competencies.filter((c) => c.id !== compId) })
    if (expandedComp === compId) setExpandedComp(null)
  }

  const startEditComp = (comp: Competency) => {
    setEditingCompId(comp.id)
    setEditCompName(comp.name)
    setEditCompDesc(comp.description)
  }

  const saveEditComp = () => {
    if (!editingCompId) return
    persist({
      ...sector,
      competencies: sector.competencies.map((c) =>
        c.id === editingCompId ? { ...c, name: editCompName, description: editCompDesc } : c
      ),
    })
    setEditingCompId(null)
  }

  const addQuestion = (compId: string) => {
    if (!newQuestionLabel.trim()) return
    const question: Question = {
      id: `q-${crypto.randomUUID().slice(0, 8)}`,
      label: newQuestionLabel.trim(),
    }
    persist({
      ...sector,
      competencies: sector.competencies.map((c) =>
        c.id === compId ? { ...c, questions: [...c.questions, question] } : c
      ),
    })
    setNewQuestionLabel('')
  }

  const removeQuestion = (compId: string, questionId: string) => {
    persist({
      ...sector,
      competencies: sector.competencies.map((c) =>
        c.id === compId ? { ...c, questions: c.questions.filter((q) => q.id !== questionId) } : c
      ),
    })
  }

  const updateCompTiers = (compId: string, tiers: InterpretationTier[]) => {
    persist({
      ...sector,
      competencies: sector.competencies.map((c) =>
        c.id === compId ? { ...c, interpretationTiers: tiers } : c
      ),
    })
  }

  const updateSectorTiers = (tiers: InterpretationTier[]) => {
    persist({ ...sector, interpretationTiers: tiers })
  }

  const totalMaxScore = sector.competencies.reduce((sum, c) => sum + c.questions.length * 4, 0)

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Sector header */}
      <div className="bg-white rounded-xl border border-gray-200 p-6">
        {editingName ? (
          <div className="flex items-center gap-3">
            <input
              value={sectorName}
              onChange={(e) => setSectorName(e.target.value)}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-lg font-bold focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
              onKeyDown={(e) => e.key === 'Enter' && saveSectorName()}
            />
            <button onClick={saveSectorName} className="p-2 text-green-600 hover:text-green-700 rounded-lg hover:bg-green-50">
              <Check size={18} />
            </button>
            <button onClick={() => setEditingName(false)} className="p-2 text-gray-400 hover:text-gray-600 rounded-lg hover:bg-gray-100">
              <X size={18} />
            </button>
          </div>
        ) : (
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-bold text-gray-900">{sector.name}</h1>
              <p className="text-sm text-gray-500 mt-1">
                {sector.competencies.length} compétence{sector.competencies.length > 1 ? 's' : ''} · {sector.competencies.reduce((sum, c) => sum + c.questions.length, 0)} questions
              </p>
            </div>
            <button
              onClick={() => setEditingName(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-sm font-medium text-gray-600 hover:text-gray-900 rounded-lg hover:bg-gray-100"
            >
              <Pencil size={14} /> Renommer
            </button>
          </div>
        )}
      </div>

      {/* Competencies accordion */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="font-semibold text-gray-900">Compétences</h2>
          <button
            onClick={() => setShowNewComp(true)}
            className="flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700"
          >
            <Plus size={16} /> Ajouter une compétence
          </button>
        </div>

        {showNewComp && (
          <div className="bg-blue-50 rounded-xl border border-blue-200 p-4 space-y-3">
            <input
              value={newCompName}
              onChange={(e) => setNewCompName(e.target.value)}
              placeholder="Nom de la compétence"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              autoFocus
            />
            <input
              value={newCompDesc}
              onChange={(e) => setNewCompDesc(e.target.value)}
              placeholder="Description (optionnel)"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div className="flex gap-2">
              <button onClick={addCompetency} className="px-3 py-1.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                Ajouter
              </button>
              <button onClick={() => { setShowNewComp(false); setNewCompName(''); setNewCompDesc('') }} className="px-3 py-1.5 text-sm font-medium text-gray-600 bg-gray-100 rounded-lg hover:bg-gray-200">
                Annuler
              </button>
            </div>
          </div>
        )}

        {sector.competencies.length === 0 && !showNewComp && (
          <div className="text-center py-8 bg-white rounded-xl border border-gray-200 text-sm text-gray-500">
            Aucune compétence. Ajoutez-en une pour commencer.
          </div>
        )}

        {sector.competencies.map((comp) => {
          const isExpanded = expandedComp === comp.id
          const isEditing = editingCompId === comp.id
          const compMaxScore = comp.questions.length * 4

          return (
            <div key={comp.id} className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              {/* Competency header */}
              <div className="flex items-center gap-3 px-4 py-3">
                <button
                  onClick={() => setExpandedComp(isExpanded ? null : comp.id)}
                  className="p-1 text-gray-400 hover:text-gray-600"
                >
                  {isExpanded ? <ChevronDown size={16} /> : <ChevronRight size={16} />}
                </button>

                {isEditing ? (
                  <div className="flex-1 space-y-2">
                    <input
                      value={editCompName}
                      onChange={(e) => setEditCompName(e.target.value)}
                      className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500"
                      autoFocus
                    />
                    <input
                      value={editCompDesc}
                      onChange={(e) => setEditCompDesc(e.target.value)}
                      className="w-full px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <div className="flex gap-1">
                      <button onClick={saveEditComp} className="p-1 text-green-600 hover:text-green-700"><Check size={14} /></button>
                      <button onClick={() => setEditingCompId(null)} className="p-1 text-gray-400 hover:text-gray-600"><X size={14} /></button>
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 cursor-pointer" onClick={() => setExpandedComp(isExpanded ? null : comp.id)}>
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm text-gray-900">{comp.name}</span>
                      <span className="text-xs text-gray-400">({comp.questions.length} question{comp.questions.length > 1 ? 's' : ''})</span>
                      {comp.interpretationTiers && comp.interpretationTiers.length > 0 && (
                        <span className="text-xs text-green-600 font-medium">Paliers configurés</span>
                      )}
                    </div>
                    {comp.description && (
                      <p className="text-xs text-gray-500 mt-0.5">{comp.description}</p>
                    )}
                  </div>
                )}

                {!isEditing && (
                  <div className="flex items-center gap-1">
                    <button onClick={() => startEditComp(comp)} className="p-1.5 text-gray-400 hover:text-gray-600 rounded hover:bg-gray-100">
                      <Pencil size={14} />
                    </button>
                    <button onClick={() => removeCompetency(comp.id)} className="p-1.5 text-gray-400 hover:text-red-500 rounded hover:bg-red-50">
                      <Trash2 size={14} />
                    </button>
                  </div>
                )}
              </div>

              {/* Expanded: Questions + Tiers */}
              {isExpanded && (
                <div className="border-t border-gray-100">
                  {/* Questions */}
                  <div className="bg-gray-50 px-4 py-3 space-y-2">
                    <h4 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Questions</h4>
                    {comp.questions.map((q, qi) => (
                      <div key={q.id} className="flex items-center gap-2 py-1.5">
                        <span className="text-xs text-gray-400 w-5 text-right flex-shrink-0">{qi + 1}.</span>
                        <span className="flex-1 text-sm text-gray-700">{q.label}</span>
                        <button
                          onClick={() => removeQuestion(comp.id, q.id)}
                          className="p-1 text-gray-400 hover:text-red-500 rounded hover:bg-red-50"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                    ))}
                    <div className="flex items-center gap-2 pt-2">
                      <input
                        value={newQuestionLabel}
                        onChange={(e) => setNewQuestionLabel(e.target.value)}
                        placeholder="Ajouter une question..."
                        className="flex-1 px-2 py-1.5 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                        onKeyDown={(e) => e.key === 'Enter' && addQuestion(comp.id)}
                      />
                      <button
                        onClick={() => addQuestion(comp.id)}
                        disabled={!newQuestionLabel.trim()}
                        className="px-2 py-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 disabled:text-gray-300"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  </div>

                  {/* Interpretation tiers */}
                  <div className="px-4 py-4 border-t border-gray-100 bg-white">
                    <TierEditor
                      tiers={comp.interpretationTiers ?? []}
                      onChange={(tiers) => updateCompTiers(comp.id, tiers)}
                      maxScore={compMaxScore}
                    />
                  </div>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Sector-level interpretation tiers (global dimension score) */}
      {sector.competencies.length > 0 && (
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <h2 className="font-semibold text-gray-900 mb-4">Paliers du score global</h2>
          <p className="text-xs text-gray-500 mb-4">
            Score total de la dimension = somme de tous les scores compétences. Ces paliers s'appliquent au score global du participant.
          </p>
          <TierEditor
            tiers={sector.interpretationTiers ?? []}
            onChange={updateSectorTiers}
            maxScore={totalMaxScore}
          />
        </div>
      )}
    </div>
  )
}
