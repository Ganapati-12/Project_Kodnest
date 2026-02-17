import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import Toast from './components/Toast'
import LandingPage from './pages/LandingPage'
import DashboardPage from './pages/DashboardPage'
import SettingsPage from './pages/SettingsPage'
import SavedPage from './pages/SavedPage'
import DigestPage from './pages/DigestPage'
import ProofPage from './pages/ProofPage'
import TestChecklistPage from './pages/TestChecklistPage'
import ShipPage from './pages/ShipPage'
import FinalProofPage from './pages/FinalProofPage'

function App() {
  return (
    <BrowserRouter>
      <div className="kn-page">
        <Toast />
        <Navigation />
        <main className="kn-main-content">
          <Routes>
            <Route path="/" element={<LandingPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
            <Route path="/settings" element={<SettingsPage />} />
            <Route path="/saved" element={<SavedPage />} />
            <Route path="/digest" element={<DigestPage />} />
            <Route path="/proof" element={<ProofPage />} />
            <Route path="/jt/07-test" element={<TestChecklistPage />} />
            <Route path="/jt/08-ship" element={<ShipPage />} />
            <Route path="/jt/proof" element={<FinalProofPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
