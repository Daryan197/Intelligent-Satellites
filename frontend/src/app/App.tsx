import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import DashboardLayout from '../components/layout/DashboardLayout'
import Overview from '../features/overview/Overview'
import WildfireMonitoring from '../features/wildfire-monitoring/WildfireMonitoring'
import FaultSimulator from '../features/fault-simulator/FaultSimulator'
import ProtectionComparison from '../features/protection-comparison/ProtectionComparison'
import ExperimentHistory from '../features/experiment-history/ExperimentHistory'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="/monitoring" element={<WildfireMonitoring />} />
          <Route path="/simulator" element={<FaultSimulator />} />
          <Route path="/protection" element={<ProtectionComparison />} />
          <Route path="/experiments" element={<ExperimentHistory />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
