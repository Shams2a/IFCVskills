import type { Client } from '@/types'

interface Props {
  client: Client
  children: React.ReactNode
}

export function ParticipantLayout({ client, children }: Props) {
  return (
    <div
      className="min-h-screen bg-gray-50"
      style={{ '--brand-primary': client.primaryColor } as React.CSSProperties}
    >
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="max-w-2xl mx-auto flex items-center gap-4">
          <img
            src={client.logoUrl}
            alt={client.name}
            className="h-10 object-contain"
          />
          <div className="h-6 w-px bg-gray-200" />
          <span className="text-sm text-gray-500">Évaluation Managériale</span>
        </div>
      </header>
      <main className="max-w-2xl mx-auto py-8 px-4">{children}</main>
    </div>
  )
}
