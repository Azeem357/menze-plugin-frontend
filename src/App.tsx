import { HashRouter, Routes, Route, useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'
// @ts-expect-error -- Layout is a JavaScript component without a TypeScript declaration.
import Layout from './components/layout/Layout'
// @ts-expect-error -- this page is JavaScript and does not provide a TypeScript declaration.
import DashboardPage from './pages/DashboardPage'
// @ts-expect-error -- this page is JavaScript and does not provide a TypeScript declaration.
import AnalyticsPage from './pages/AnalyticsPage'
// @ts-expect-error -- this page is JavaScript and does not provide a TypeScript declaration.
import SuggestionsPage from './pages/SuggestionsPage'
// @ts-expect-error -- this page is JavaScript and does not provide a TypeScript declaration.
import FinancialMetricsPage from './pages/Financialpage'
// @ts-expect-error -- this page is JavaScript and does not provide a TypeScript declaration.
import PredictionsPage from './pages/PredictionsPage'
// @ts-expect-error -- this page is JavaScript and does not provide a TypeScript declaration.
import CampaignsPage from './pages/CampaignsPage'
// @ts-expect-error -- MobileNav is a JavaScript component without a TypeScript declaration.
import MobileNav from './components/layout/MobileNav'


type NavItem = { href?: string; path?: string }

const AppRoutes = () => {
  const navigate = useNavigate()
  // Page menus and tabs call this instead of loading a new file,
  // so links also work inside the Edge extension.
  const goTo = (item: NavItem) => navigate(item.href || item.path || '/')

  return (
    <>
      <MobileNav />

      <Layout>
        <Routes>
          <Route path="/" element={<DashboardPage onNavigate={goTo} />} />
          <Route
            path="/analytics"
            element={<AnalyticsPage onNavigate={goTo} />}
          />
          <Route
            path="/financial"
            element={<FinancialMetricsPage showTopbar={false} onNavigate={goTo} />}
          />
          <Route
            path="/financials"
            element={<FinancialMetricsPage showTopbar={false} onNavigate={goTo} />}
          />
          <Route
            path="/predictions"
            element={<PredictionsPage showTopbar={false} onNavigate={goTo} />}
          />
          <Route
            path="/suggestions"
            element={<SuggestionsPage />}
          />
          <Route
            path="/campaigns"
            element={<CampaignsPage />}
          />
          
         
        </Routes>
      </Layout>

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        theme="light"
      />
    </>
  )
}

const App = () => {
  return (
    <HashRouter>
      <AppRoutes />
    </HashRouter>
  )
}

export default App