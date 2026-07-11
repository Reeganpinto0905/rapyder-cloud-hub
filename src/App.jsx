import { AnimatePresence, motion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ProviderPage from './pages/ProviderPage'
import StreamPage from './pages/StreamPage'
import TechnologyPage from './pages/TechnologyPage'
import ArticlePage from './pages/ArticlePage'
import BookmarksPage from './pages/BookmarksPage'
import AppShell from './layouts/AppShell'

function App() {
  const location = useLocation()

  return (
    <AppShell>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/provider/:provider" element={<ProviderPage />} />
          <Route path="/provider/:provider/stream/:stream" element={<StreamPage />} />
          <Route path="/technology/:stream" element={<TechnologyPage />} />
          <Route path="/article/:id" element={<ArticlePage />} />
          <Route path="/bookmarks" element={<BookmarksPage />} />
        </Routes>
      </AnimatePresence>
    </AppShell>
  )
}

export default App
