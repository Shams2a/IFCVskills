import type { Client } from '@/types'

export const defaultClients: Client[] = [
  {
    id: 'client-1',
    name: 'Maison Lumière',
    logoUrl: 'https://placehold.co/200x60/1e40af/ffffff?text=Maison+Lumi%C3%A8re',
    primaryColor: '#1e40af',
    groups: [
      { id: 'grp-1a', name: 'Équipe Vente Paris' },
      { id: 'grp-1b', name: 'Équipe Logistique' },
    ],
    participants: [
      { id: 'cp-1', name: 'Sophie Martin', email: 'sophie.martin@maisonlumiere.fr', role: 'manager', groupId: 'grp-1a' },
      { id: 'cp-2', name: 'Lucas Dupont', email: 'lucas.dupont@maisonlumiere.fr', role: 'team_member', groupId: 'grp-1a' },
      { id: 'cp-3', name: 'Emma Bernard', email: 'emma.bernard@maisonlumiere.fr', role: 'team_member', groupId: 'grp-1a' },
      { id: 'cp-4', name: 'Thomas Petit', email: 'thomas.petit@maisonlumiere.fr', role: 'team_member', groupId: 'grp-1a' },
      { id: 'cp-5', name: 'Claire Dubois', email: 'claire.dubois@maisonlumiere.fr', role: 'manager', groupId: 'grp-1b' },
      { id: 'cp-6', name: 'Antoine Roux', email: 'antoine.roux@maisonlumiere.fr', role: 'team_member', groupId: 'grp-1b' },
    ],
  },
  {
    id: 'client-2',
    name: 'TechRetail',
    logoUrl: 'https://placehold.co/200x60/059669/ffffff?text=TechRetail',
    primaryColor: '#059669',
    groups: [
      { id: 'grp-2a', name: 'Direction Régionale' },
    ],
    participants: [
      { id: 'cp-7', name: 'Julie Moreau', email: 'julie.moreau@techretail.com', role: 'manager', groupId: 'grp-2a' },
      { id: 'cp-8', name: 'Marc Leroy', email: 'marc.leroy@techretail.com', role: 'manager', groupId: 'grp-2a' },
      { id: 'cp-9', name: 'Léa Fontaine', email: 'lea.fontaine@techretail.com', role: 'team_member', groupId: 'grp-2a' },
    ],
  },
  {
    id: 'client-3',
    name: 'Boutique Éclat',
    logoUrl: 'https://placehold.co/200x60/9333ea/ffffff?text=Boutique+%C3%89clat',
    primaryColor: '#9333ea',
    groups: [],
    participants: [],
  },
]
