import type { Campaign, CampaignTemplate } from '@/types'
import { initStorage, getCampaigns, saveCampaign, getTemplates, saveTemplate } from '@/lib/storage'

const demoTemplates: CampaignTemplate[] = [
  {
    id: 'tpl-1',
    name: 'Évaluation 360° Retail',
    sectorId: 'sector-retail',
    evaluationType: '360',
    createdAt: '2025-01-01T10:00:00Z',
  },
  {
    id: 'tpl-2',
    name: 'Auto-évaluation Retail',
    sectorId: 'sector-retail',
    evaluationType: 'self',
    createdAt: '2025-01-10T10:00:00Z',
  },
  {
    id: 'tpl-3',
    name: 'Évaluation 360° Restauration',
    sectorId: 'sector-restauration',
    evaluationType: '360',
    createdAt: '2025-02-01T10:00:00Z',
  },
]

// Scores are SUM-based on 0-4 scale (3 questions per competency = max 12)
const demoCampaigns: Campaign[] = [
  {
    id: 'camp-1',
    name: 'Évaluation Q1 2025 — Maison Lumière',
    clientId: 'client-1',
    sectorId: 'sector-retail',
    evaluationType: '360',
    templateId: 'tpl-1',
    createdAt: '2025-01-15T10:00:00Z',
    participants: [
      {
        id: 'p-1',
        name: 'Sophie Martin',
        email: 'sophie.martin@maisonlumiere.fr',
        role: 'manager',
        token: 'a1b2c3d4-e5f6-7890-abcd-ef1234567890',
        submitted: true,
        responses: [
          { competencyId: 'comp-1', score: 9, questionScores: [{ questionId: 'q-1-1', score: 3 }, { questionId: 'q-1-2', score: 3 }, { questionId: 'q-1-3', score: 3 }] },
          { competencyId: 'comp-2', score: 7, questionScores: [{ questionId: 'q-2-1', score: 2 }, { questionId: 'q-2-2', score: 3 }, { questionId: 'q-2-3', score: 2 }] },
          { competencyId: 'comp-3', score: 11, questionScores: [{ questionId: 'q-3-1', score: 3 }, { questionId: 'q-3-2', score: 3 }, { questionId: 'q-3-3', score: 2 }, { questionId: 'q-3-4', score: 3 }] },
          { competencyId: 'comp-4', score: 9, questionScores: [{ questionId: 'q-4-1', score: 3 }, { questionId: 'q-4-2', score: 3 }, { questionId: 'q-4-3', score: 3 }] },
          { competencyId: 'comp-5', score: 7, questionScores: [{ questionId: 'q-5-1', score: 2 }, { questionId: 'q-5-2', score: 3 }, { questionId: 'q-5-3', score: 2 }] },
          { competencyId: 'comp-6', score: 9, questionScores: [{ questionId: 'q-6-1', score: 3 }, { questionId: 'q-6-2', score: 3 }, { questionId: 'q-6-3', score: 3 }] },
          { competencyId: 'comp-7', score: 7, questionScores: [{ questionId: 'q-7-1', score: 2 }, { questionId: 'q-7-2', score: 3 }, { questionId: 'q-7-3', score: 2 }] },
          { competencyId: 'comp-8', score: 8, questionScores: [{ questionId: 'q-8-1', score: 3 }, { questionId: 'q-8-2', score: 2 }, { questionId: 'q-8-3', score: 3 }] },
        ],
      },
      {
        id: 'p-2',
        name: 'Lucas Dupont',
        email: 'lucas.dupont@maisonlumiere.fr',
        role: 'team_member',
        token: 'b2c3d4e5-f6a7-8901-bcde-f12345678901',
        submitted: true,
        responses: [
          { competencyId: 'comp-1', score: 11, questionScores: [{ questionId: 'q-1-1', score: 4 }, { questionId: 'q-1-2', score: 3 }, { questionId: 'q-1-3', score: 4 }] },
          { competencyId: 'comp-2', score: 9, questionScores: [{ questionId: 'q-2-1', score: 3 }, { questionId: 'q-2-2', score: 3 }, { questionId: 'q-2-3', score: 3 }] },
          { competencyId: 'comp-3', score: 10, questionScores: [{ questionId: 'q-3-1', score: 3 }, { questionId: 'q-3-2', score: 2 }, { questionId: 'q-3-3', score: 3 }, { questionId: 'q-3-4', score: 2 }] },
          { competencyId: 'comp-4', score: 11, questionScores: [{ questionId: 'q-4-1', score: 4 }, { questionId: 'q-4-2', score: 4 }, { questionId: 'q-4-3', score: 3 }] },
          { competencyId: 'comp-5', score: 7, questionScores: [{ questionId: 'q-5-1', score: 2 }, { questionId: 'q-5-2', score: 3 }, { questionId: 'q-5-3', score: 2 }] },
          { competencyId: 'comp-6', score: 10, questionScores: [{ questionId: 'q-6-1', score: 4 }, { questionId: 'q-6-2', score: 3 }, { questionId: 'q-6-3', score: 3 }] },
          { competencyId: 'comp-7', score: 8, questionScores: [{ questionId: 'q-7-1', score: 3 }, { questionId: 'q-7-2', score: 3 }, { questionId: 'q-7-3', score: 2 }] },
          { competencyId: 'comp-8', score: 6, questionScores: [{ questionId: 'q-8-1', score: 2 }, { questionId: 'q-8-2', score: 2 }, { questionId: 'q-8-3', score: 2 }] },
        ],
      },
      {
        id: 'p-3',
        name: 'Emma Bernard',
        email: 'emma.bernard@maisonlumiere.fr',
        role: 'team_member',
        token: 'c3d4e5f6-a7b8-9012-cdef-123456789012',
        submitted: true,
        responses: [
          { competencyId: 'comp-1', score: 9, questionScores: [{ questionId: 'q-1-1', score: 3 }, { questionId: 'q-1-2', score: 3 }, { questionId: 'q-1-3', score: 3 }] },
          { competencyId: 'comp-2', score: 6, questionScores: [{ questionId: 'q-2-1', score: 2 }, { questionId: 'q-2-2', score: 2 }, { questionId: 'q-2-3', score: 2 }] },
          { competencyId: 'comp-3', score: 13, questionScores: [{ questionId: 'q-3-1', score: 4 }, { questionId: 'q-3-2', score: 3 }, { questionId: 'q-3-3', score: 3 }, { questionId: 'q-3-4', score: 3 }] },
          { competencyId: 'comp-4', score: 9, questionScores: [{ questionId: 'q-4-1', score: 3 }, { questionId: 'q-4-2', score: 3 }, { questionId: 'q-4-3', score: 3 }] },
          { competencyId: 'comp-5', score: 9, questionScores: [{ questionId: 'q-5-1', score: 3 }, { questionId: 'q-5-2', score: 3 }, { questionId: 'q-5-3', score: 3 }] },
          { competencyId: 'comp-6', score: 8, questionScores: [{ questionId: 'q-6-1', score: 3 }, { questionId: 'q-6-2', score: 2 }, { questionId: 'q-6-3', score: 3 }] },
          { competencyId: 'comp-7', score: 7, questionScores: [{ questionId: 'q-7-1', score: 2 }, { questionId: 'q-7-2', score: 3 }, { questionId: 'q-7-3', score: 2 }] },
          { competencyId: 'comp-8', score: 10, questionScores: [{ questionId: 'q-8-1', score: 4 }, { questionId: 'q-8-2', score: 3 }, { questionId: 'q-8-3', score: 3 }] },
        ],
      },
      {
        id: 'p-4',
        name: 'Thomas Petit',
        email: 'thomas.petit@maisonlumiere.fr',
        role: 'team_member',
        token: 'd4e5f6a7-b8c9-0123-defa-234567890123',
        submitted: false,
        responses: [],
      },
    ],
  },
  {
    id: 'camp-2',
    name: 'Évaluation Managers — TechRetail',
    clientId: 'client-2',
    sectorId: 'sector-retail',
    evaluationType: 'self',
    templateId: 'tpl-2',
    createdAt: '2025-02-20T14:00:00Z',
    participants: [
      {
        id: 'p-5',
        name: 'Julie Moreau',
        email: 'julie.moreau@techretail.com',
        role: 'manager',
        token: 'e5f6a7b8-c9d0-1234-efab-345678901234',
        submitted: false,
        responses: [],
      },
      {
        id: 'p-6',
        name: 'Marc Leroy',
        email: 'marc.leroy@techretail.com',
        role: 'manager',
        token: 'f6a7b8c9-d0e1-2345-fabc-456789012345',
        submitted: true,
        responses: [
          { competencyId: 'comp-1', score: 7, questionScores: [{ questionId: 'q-1-1', score: 2 }, { questionId: 'q-1-2', score: 3 }, { questionId: 'q-1-3', score: 2 }] },
          { competencyId: 'comp-2', score: 9, questionScores: [{ questionId: 'q-2-1', score: 3 }, { questionId: 'q-2-2', score: 3 }, { questionId: 'q-2-3', score: 3 }] },
          { competencyId: 'comp-3', score: 10, questionScores: [{ questionId: 'q-3-1', score: 3 }, { questionId: 'q-3-2', score: 2 }, { questionId: 'q-3-3', score: 3 }, { questionId: 'q-3-4', score: 2 }] },
          { competencyId: 'comp-4', score: 7, questionScores: [{ questionId: 'q-4-1', score: 2 }, { questionId: 'q-4-2', score: 3 }, { questionId: 'q-4-3', score: 2 }] },
          { competencyId: 'comp-5', score: 11, questionScores: [{ questionId: 'q-5-1', score: 4 }, { questionId: 'q-5-2', score: 4 }, { questionId: 'q-5-3', score: 3 }] },
          { competencyId: 'comp-6', score: 6, questionScores: [{ questionId: 'q-6-1', score: 2 }, { questionId: 'q-6-2', score: 2 }, { questionId: 'q-6-3', score: 2 }] },
          { competencyId: 'comp-7', score: 8, questionScores: [{ questionId: 'q-7-1', score: 3 }, { questionId: 'q-7-2', score: 3 }, { questionId: 'q-7-3', score: 2 }] },
          { competencyId: 'comp-8', score: 8, questionScores: [{ questionId: 'q-8-1', score: 3 }, { questionId: 'q-8-2', score: 2 }, { questionId: 'q-8-3', score: 3 }] },
        ],
      },
    ],
  },
]

export function seedData() {
  initStorage()

  // Seed templates
  if (getTemplates().length === 0) {
    demoTemplates.forEach(saveTemplate)
  }

  // Always re-seed campaigns to update to new scoring format
  const existing = getCampaigns()
  const needsReseed = existing.length === 0 || (
    existing.some((c) => c.participants.some((p) =>
      p.submitted && p.responses.length > 0 && !p.responses[0].questionScores
    ))
  )
  if (needsReseed) {
    localStorage.setItem('ifcv-campaigns', '[]')
    demoCampaigns.forEach(saveCampaign)
  }
}
