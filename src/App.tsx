import { useEffect } from 'react'
import { Routes, Route, BrowserRouter, useNavigate } from 'react-router'
import HomePage from './Features/Home/HomePage'
import RepoPage from './Features/Repo/RepoPage'
import SubatomicPage from './Features/Subatomic/SubatomicPage'
import GushiPage from './Features/Gushi/GushiPage'
import JinsbPage from './Features/Jinsb/JinsbPage'
import PackageDepictionPage from './Features/Packages/PackageDepictionPage'
import VersionsPage from './Features/Packages/VersionsPage'
import PrivacyPolicyPage from './Features/Privacy/PrivacyPolicyPage'
import NotFoundPage from './Features/NotFound/NotFoundPage'
import ScrollToTop from './Components/ScrollToTop'

function LegacyHashRedirect() {
  const navigate = useNavigate()

  useEffect(() => {
    const hash = window.location.hash
    if (hash.startsWith('#/')) {
      navigate(hash.slice(1), { replace: true })
    }
  }, [navigate])

  return null
}

function App() {
  return (
    <BrowserRouter>
      <LegacyHashRedirect />
      <ScrollToTop />
      <Routes>
        <Route index element={<HomePage />} />
        <Route path='/repo' element={<RepoPage />} />
        <Route path='/gushi' element={<GushiPage />} />
        <Route path='/subatomic' element={<SubatomicPage />} />
        <Route path='/jinsb' element={<JinsbPage />} />
        <Route path='/depiction/:id' element={<PackageDepictionPage />} />
        <Route path='/versions/:id' element={<VersionsPage />} />
        <Route path='/privacy' element={<PrivacyPolicyPage />} />
        <Route path='*' element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
