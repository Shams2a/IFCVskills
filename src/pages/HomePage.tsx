import { useState } from 'react'
import { PlusCircle } from 'lucide-react'
import { AdminLayout } from '@/components/layout/AdminLayout'
import { TemplateList } from '@/components/campaigns/TemplateList'
import { TemplateFormModal } from '@/components/campaigns/TemplateFormModal'
import { AssignTemplateModal } from '@/components/campaigns/AssignTemplateModal'
import { getTemplates, getSectors, deleteTemplate } from '@/lib/storage'
import type { CampaignTemplate } from '@/types'

export function HomePage() {
  const [templates, setTemplates] = useState(getTemplates)
  const sectors = getSectors()
  const [showForm, setShowForm] = useState(false)
  const [editingTemplate, setEditingTemplate] = useState<CampaignTemplate | undefined>()
  const [assigningTemplate, setAssigningTemplate] = useState<CampaignTemplate | undefined>()

  const refresh = () => setTemplates(getTemplates())

  const handleDelete = (id: string) => {
    deleteTemplate(id)
    refresh()
  }

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Modèles de campagne</h1>
            <p className="text-sm text-gray-500 mt-1">
              {templates.length} modèle{templates.length > 1 ? 's' : ''}
            </p>
          </div>
          <button
            onClick={() => { setEditingTemplate(undefined); setShowForm(true) }}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-lg hover:bg-blue-700 transition-colors"
          >
            <PlusCircle size={16} />
            Nouveau modèle
          </button>
        </div>
        <TemplateList
          templates={templates}
          sectors={sectors}
          onEdit={(t) => { setEditingTemplate(t); setShowForm(true) }}
          onDelete={handleDelete}
          onAssign={setAssigningTemplate}
        />
      </div>

      {showForm && (
        <TemplateFormModal
          sectors={sectors}
          template={editingTemplate}
          onClose={() => setShowForm(false)}
          onSaved={() => { setShowForm(false); refresh() }}
        />
      )}

      {assigningTemplate && (
        <AssignTemplateModal
          template={assigningTemplate}
          onClose={() => setAssigningTemplate(undefined)}
        />
      )}
    </AdminLayout>
  )
}
