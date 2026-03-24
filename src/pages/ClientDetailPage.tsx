import { useState } from 'react'
import { useParams, Navigate, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { AdminLayout } from '@/components/layout/AdminLayout'
import { ClientDetail } from '@/components/clients/ClientDetail'
import { getClient } from '@/lib/storage'
import type { Client } from '@/types'

export function ClientDetailPage() {
  const { id } = useParams<{ id: string }>()
  const [client, setClient] = useState<Client | undefined>(() => id ? getClient(id) : undefined)

  if (!client) return <Navigate to="/clients" replace />

  return (
    <AdminLayout>
      <div className="space-y-6">
        <Link
          to="/clients"
          className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-gray-700"
        >
          <ArrowLeft size={16} />
          Retour aux clients
        </Link>
        <ClientDetail client={client} onUpdate={setClient} />
      </div>
    </AdminLayout>
  )
}
