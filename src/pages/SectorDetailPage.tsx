import { useState } from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { AdminLayout } from '@/components/layout/AdminLayout'
import { SectorDetail } from '@/components/referentiels/SectorDetail'
import { getSector } from '@/lib/storage'
import type { Sector } from '@/types'

export function SectorDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [sector, setSector] = useState<Sector | undefined>(() => id ? getSector(id) : undefined)

  if (!sector) return <Navigate to="/referentiels" replace />

  return (
    <AdminLayout>
      <div className="space-y-6">
        <Link
          to="/referentiels"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700"
        >
          <ArrowLeft size={16} />
          Retour aux référentiels
        </Link>
        <SectorDetail sector={sector} onUpdate={setSector} />
      </div>
    </AdminLayout>
  )
}
