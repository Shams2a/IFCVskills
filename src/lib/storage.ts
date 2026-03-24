import type { Campaign, CampaignTemplate, Client, Sector, Response, Participant } from '@/types'
import { defaultClients } from '@/data/clients'
import { defaultSectors } from '@/data/sectors'

const KEYS = {
  clients: 'ifcv-clients',
  sectors: 'ifcv-sectors',
  campaigns: 'ifcv-campaigns',
  templates: 'ifcv-templates',
} as const

function read<T>(key: string, fallback: T): T {
  const raw = localStorage.getItem(key)
  if (!raw) return fallback
  return JSON.parse(raw) as T
}

function write<T>(key: string, data: T) {
  localStorage.setItem(key, JSON.stringify(data))
}

export function getClients(): Client[] {
  return read(KEYS.clients, defaultClients)
}

export function getClient(id: string): Client | undefined {
  return getClients().find((c) => c.id === id)
}

export function saveClient(client: Client) {
  const clients = getClients()
  const idx = clients.findIndex((c) => c.id === client.id)
  if (idx >= 0) {
    clients[idx] = client
  } else {
    clients.push(client)
  }
  write(KEYS.clients, clients)
}

export function getSectors(): Sector[] {
  return read(KEYS.sectors, defaultSectors)
}

export function getSector(id: string): Sector | undefined {
  return getSectors().find((s) => s.id === id)
}

export function saveSector(sector: Sector) {
  const sectors = getSectors()
  const idx = sectors.findIndex((s) => s.id === sector.id)
  if (idx >= 0) {
    sectors[idx] = sector
  } else {
    sectors.push(sector)
  }
  write(KEYS.sectors, sectors)
}

export function deleteSector(id: string): boolean {
  const campaigns = getCampaigns()
  if (campaigns.some((c) => c.sectorId === id)) return false
  const sectors = getSectors().filter((s) => s.id !== id)
  write(KEYS.sectors, sectors)
  return true
}

export function getTemplates(): CampaignTemplate[] {
  return read<CampaignTemplate[]>(KEYS.templates, [])
}

export function getTemplate(id: string): CampaignTemplate | undefined {
  return getTemplates().find((t) => t.id === id)
}

export function saveTemplate(template: CampaignTemplate) {
  const templates = getTemplates()
  const idx = templates.findIndex((t) => t.id === template.id)
  if (idx >= 0) {
    templates[idx] = template
  } else {
    templates.push(template)
  }
  write(KEYS.templates, templates)
}

export function deleteTemplate(id: string) {
  const templates = getTemplates().filter((t) => t.id !== id)
  write(KEYS.templates, templates)
}

export function getCampaigns(): Campaign[] {
  return read<Campaign[]>(KEYS.campaigns, [])
}

export function getCampaign(id: string): Campaign | undefined {
  return getCampaigns().find((c) => c.id === id)
}

export function saveCampaign(campaign: Campaign) {
  const campaigns = getCampaigns()
  const idx = campaigns.findIndex((c) => c.id === campaign.id)
  if (idx >= 0) {
    campaigns[idx] = campaign
  } else {
    campaigns.push(campaign)
  }
  write(KEYS.campaigns, campaigns)
}

export function getParticipantByToken(
  token: string
): { campaign: Campaign; participant: Participant } | undefined {
  for (const campaign of getCampaigns()) {
    const participant = campaign.participants.find((p) => p.token === token)
    if (participant) return { campaign, participant }
  }
  return undefined
}

export function submitResponses(token: string, responses: Response[]) {
  const campaigns = getCampaigns()
  for (const campaign of campaigns) {
    const participant = campaign.participants.find((p) => p.token === token)
    if (participant) {
      participant.responses = responses
      participant.submitted = true
      write(KEYS.campaigns, campaigns)
      return
    }
  }
}

export function initStorage() {
  // Migrate: if existing clients lack groups/participants fields, re-seed
  const existing = localStorage.getItem(KEYS.clients)
  if (!existing) {
    write(KEYS.clients, defaultClients)
  } else {
    const parsed = JSON.parse(existing) as Record<string, unknown>[]
    if (parsed.length > 0 && !('groups' in parsed[0])) {
      write(KEYS.clients, defaultClients)
    }
  }
  // Migrate: if existing sectors lack questions on competencies, re-seed
  const existingSectors = localStorage.getItem(KEYS.sectors)
  if (!existingSectors) {
    write(KEYS.sectors, defaultSectors)
  } else {
    const parsedSectors = JSON.parse(existingSectors) as Record<string, unknown>[]
    const firstComp = (parsedSectors[0] as { competencies?: Record<string, unknown>[] })?.competencies?.[0]
    if (firstComp && !('questions' in firstComp)) {
      write(KEYS.sectors, defaultSectors)
    }
  }
}
