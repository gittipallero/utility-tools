import { Routes, Route, Navigate } from 'react-router-dom'
import { Layout } from './components/Layout/Layout'
import { tabRegistry, getDefaultTab } from './config/tabs'

/**
 * Root App component.
 * Sets up routing for all utility tabs with Layout wrapper.
 */
function App() {
  const defaultTab = getDefaultTab()

  return (
    <Routes>
      {/* Layout wrapper with TabBar */}
      <Route path="/" element={<Layout tabs={tabRegistry.tabs} />}>
        {/* Root URL redirects to default tab (FR-012) */}
        <Route index element={<Navigate to={defaultTab.path} replace />} />

        {/* Utility routes - dynamically generated from registry */}
        {tabRegistry.tabs.map((tab) => (
          <Route key={tab.id} path={tab.path} element={<tab.component />} />
        ))}

        {/* 404 fallback - redirect to default tab */}
        <Route path="*" element={<Navigate to={defaultTab.path} replace />} />
      </Route>
    </Routes>
  )
}

export default App

