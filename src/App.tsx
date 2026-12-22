import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { HomePage } from './pages/HomePage.tsx'
import { ScrollToTop } from './components/ScrollToTop.tsx'
import { CustomCursor } from './components/CustomCursor.tsx'
import { LanguageProvider } from './i18n/LanguageContext.tsx'

const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage.tsx').then((module) => ({ default: module.ProjectDetailPage })),
)

function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollToTop />
        <CustomCursor />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:projectId" element={<Suspense fallback={null}><ProjectDetailPage /></Suspense>} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </LanguageProvider>
  )
}

export default App
