import { AnimatePresence, motion } from 'framer-motion'
import { Route, Routes, useLocation } from 'react-router-dom'
import HomePage from './pages/HomePage'
import ProviderPage from './pages/ProviderPage'
import StreamPage from './pages/StreamPage'
import TechnologyPage from './pages/TechnologyPage'
import ArticlePage from './pages/ArticlePage'
import BookmarksPage from './pages/BookmarksPage'
import AppShell from './layouts/AppShell'

function PageTransition({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

function App() {
  const location = useLocation()

  return (
    <AppShell>
      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
          <Route path="/provider/:provider" element={<PageTransition><ProviderPage /></PageTransition>} />
          <Route path="/provider/:provider/stream/:stream" element={<PageTransition><StreamPage /></PageTransition>} />
          <Route path="/technology/:stream" element={<PageTransition><TechnologyPage /></PageTransition>} />
          <Route path="/article/:id" element={<PageTransition><ArticlePage /></PageTransition>} />
          <Route path="/bookmarks" element={<PageTransition><BookmarksPage /></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </AppShell>
  )
}

export default App
