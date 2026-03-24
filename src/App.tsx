import { Routes, Route, Navigate } from 'react-router-dom'
import { HomePage } from './pages/HomePage'
import { CampaignDetailPage } from './pages/CampaignDetailPage'
import { ActiveCampaignsPage } from './pages/ActiveCampaignsPage'
import { ClientResultsPage } from './pages/ClientResultsPage'
import { InternalResultsPage } from './pages/InternalResultsPage'
import { EvaluatePage } from './pages/EvaluatePage'
import { EvaluateResultsPage } from './pages/EvaluateResultsPage'
import { ClientsPage } from './pages/ClientsPage'
import { ClientDetailPage } from './pages/ClientDetailPage'
import { ReferentielsPage } from './pages/ReferentielsPage'
import { SectorDetailPage } from './pages/SectorDetailPage'

export function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/clients" element={<ClientsPage />} />
      <Route path="/clients/:id" element={<ClientDetailPage />} />
      <Route path="/referentiels" element={<ReferentielsPage />} />
      <Route path="/referentiels/:id" element={<SectorDetailPage />} />
      <Route path="/campaigns/active" element={<ActiveCampaignsPage />} />
      <Route path="/campaigns/:id" element={<CampaignDetailPage />} />
      <Route path="/campaigns/:id/results" element={<ClientResultsPage />} />
      <Route path="/campaigns/:id/results/internal" element={<InternalResultsPage />} />
      <Route path="/evaluate/:token" element={<EvaluatePage />} />
      <Route path="/evaluate/:token/results" element={<EvaluateResultsPage />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
