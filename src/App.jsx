import React, { Suspense } from 'react'
import { BrowserRouter, Routes, Route, Outlet } from 'react-router-dom'
import { GoogleOAuthProvider } from '@react-oauth/google'
import Header from './screens/Header'
import Footer from './screens/Footer'
import lazyPage from './components/lazyPage'
import { GOOGLE_CLIENT_ID } from './constants'
import LoginPage from './screens/LoginPage'
import SignupPage from './screens/SignupPage'
import ForgotPasswordPage from './screens/ForgotPasswordPage'
import BankAccountDetails from './screens/DisclaimerPages/BankAccountDetails'
import RegisteredResearchAnalyst from './screens/DisclaimerPages/RegisteredResearchAnalyst'
import CodeOfConduct from './screens/DisclaimerPages/CodeOfConduct'
import ComplaintsData from './screens/DisclaimerPages/ComplaintsData'
import EscalationMatrix from './screens/DisclaimerPages/EscalationMatrix'
import GeneralDisclaimer from './screens/DisclaimerPages/GeneralDisclaimer'
import GrievanceRedressal from './screens/DisclaimerPages/GrievanceRedressal'
import InvestorCharter from './screens/DisclaimerPages/InvestorCharter'
import PrivacyPolicy from './screens/DisclaimerPages/PrivacyPolicy'
import StandardDisclosures from './screens/DisclaimerPages/StandardDisclosures'
import TermsOfUse from './screens/DisclaimerPages/TermsOfUse'
import Refund from './screens/DisclaimerPages/Refund'
import MITC from './screens/DisclaimerPages/MITC'
import PANVerification from './screens/PANVerification'
import './App.css'

// Each page's code loads only when needed (see components/lazyPage.jsx).
const HomeContent = lazyPage(() => import('./screens/HomeContent'))
const CoursesPage = lazyPage(() => import('./screens/CoursesPage'))
const KnowYourRAPage = lazyPage(() => import('./screens/KnowYourRAPage'))
const BlogPage = lazyPage(() => import('./screens/BlogPage'))
const BlogArticlePage = lazyPage(() => import('./screens/BlogArticlePage'))
const QuizPage = lazyPage(() => import('./screens/QuizPage'))
const CheckoutPage = lazyPage(() => import('./screens/CheckoutPage'))
const LoginPage = lazyPage(() => import('./screens/LoginPage'))
const SignupPage = lazyPage(() => import('./screens/SignupPage'))
const ForgotPasswordPage = lazyPage(() => import('./screens/ForgotPasswordPage'))
const PANVerification = lazyPage(() => import('./screens/PANVerification'))
const BankAccountDetails = lazyPage(() => import('./screens/DisclaimerPages/BankAccountDetails'))
const RegisteredResearchAnalyst = lazyPage(() => import('./screens/DisclaimerPages/RegisteredResearchAnalyst'))
const CodeOfConduct = lazyPage(() => import('./screens/DisclaimerPages/CodeOfConduct'))
const ComplaintsData = lazyPage(() => import('./screens/DisclaimerPages/ComplaintsData'))
const EscalationMatrix = lazyPage(() => import('./screens/DisclaimerPages/EscalationMatrix'))
const GeneralDisclaimer = lazyPage(() => import('./screens/DisclaimerPages/GeneralDisclaimer'))
const GrievanceRedressal = lazyPage(() => import('./screens/DisclaimerPages/GrievanceRedressal'))
const InvestorCharter = lazyPage(() => import('./screens/DisclaimerPages/InvestorCharter'))
const PrivacyPolicy = lazyPage(() => import('./screens/DisclaimerPages/PrivacyPolicy'))
const StandardDisclosures = lazyPage(() => import('./screens/DisclaimerPages/StandardDisclosures'))
const TermsOfUse = lazyPage(() => import('./screens/DisclaimerPages/TermsOfUse'))
const Refund = lazyPage(() => import('./screens/DisclaimerPages/Refund'))
const MITC = lazyPage(() => import('./screens/DisclaimerPages/MITC'))
const ToolsHub = lazyPage(() => import('./screens/tools/ToolsHub'))
const SipCalculator = lazyPage(() => import('./screens/tools/SipCalculator'))
const PositionSizeCalculator = lazyPage(() => import('./screens/tools/PositionSizeCalculator'))
const CagrCalculator = lazyPage(() => import('./screens/tools/CagrCalculator'))

const PAGES = {
  '/': HomeContent, '/know-your-ra': KnowYourRAPage, '/courses': CoursesPage, '/blog': BlogPage, '/quiz': QuizPage, '/checkout': CheckoutPage,
  '/auth': LoginPage, '/signup': SignupPage, '/forgot-password': ForgotPasswordPage, '/pan-verification': PANVerification,
  '/bank-account-details': BankAccountDetails, '/registered-research-analyst': RegisteredResearchAnalyst,
  '/code-of-conduct': CodeOfConduct, '/complaints-data': ComplaintsData, '/escalation-matrix': EscalationMatrix,
  '/general-disclaimer': GeneralDisclaimer, '/grievance-redressal': GrievanceRedressal, '/investor-charter': InvestorCharter,
  '/privacy-policy': PrivacyPolicy, '/standard-disclosures': StandardDisclosures, '/terms-of-use': TermsOfUse,
  '/refund': Refund, '/mitc': MITC, '/tools': ToolsHub,
  '/tools/sip-calculator': SipCalculator, '/tools/position-size-calculator': PositionSizeCalculator,
  '/tools/cagr-calculator': CagrCalculator,
}

/** Load the code for the page at `pathname` (main.jsx waits for this before showing the page). */
// eslint-disable-next-line react-refresh/only-export-components
export function preloadPage(pathname) {
  const path = pathname.replace(/\/+$/, '') || '/'
  const page = PAGES[path] || (path.startsWith('/blog/') ? BlogArticlePage : path.startsWith('/quiz/') ? QuizPage : null)
  return page ? page.preload() : Promise.resolve()
}

/** Load every page's code (in the background after the first page shows, and before pre-rendering). */
// eslint-disable-next-line react-refresh/only-export-components
export function preloadAllPages() {
  return Promise.all([...new Set([...Object.values(PAGES), BlogArticlePage])].map((p) => p.preload()))
}

// Google sign-in loads Google's script, so it is only set up on the pages that use it.
const withGoogle = (el) => <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>{el}</GoogleOAuthProvider>

function RootLayout() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Suspense fallback={<div style={{ minHeight: '70vh' }} />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
    </div>
  )
}


import { ToastProvider, useToast } from './components/ToastContext';
import { AuthProvider } from './components/AuthContext';
import ScrollToTop from './components/ScrollToTop';
import SeoManager from './components/SeoManager';

// All pages. Exported so the build step (src/entry-server.jsx) can pre-render them for search engines.
export function AppRoutes() {
  return (
    <Routes>
      <Route element={<RootLayout />}>
        <Route path="/" element={<HomeContent />} />
        <Route path="/know-your-ra" element={<KnowYourRAPage />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/tools" element={<ToolsHub />} />
        <Route path="/tools/sip-calculator" element={<SipCalculator />} />
        <Route path="/tools/position-size-calculator" element={<PositionSizeCalculator />} />
        <Route path="/tools/cagr-calculator" element={<CagrCalculator />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog/:id" element={<BlogArticlePage />} />
        <Route path="/quiz" element={<QuizPage />} />
        <Route path="/quiz/:quizId" element={<QuizPage />} />
        <Route path="/auth" element={withGoogle(<LoginPage />)} />
        <Route path="/signup" element={withGoogle(<SignupPage />)} />
        <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        <Route path="/bank-account-details" element={<BankAccountDetails />} />
        <Route path="/registered-research-analyst" element={<RegisteredResearchAnalyst />} />
        <Route path="/code-of-conduct" element={<CodeOfConduct />} />
        <Route path="/complaints-data" element={<ComplaintsData />} />
        <Route path="/escalation-matrix" element={<EscalationMatrix />} />
        <Route path="/general-disclaimer" element={<GeneralDisclaimer />} />
        <Route path="/grievance-redressal" element={<GrievanceRedressal />} />
        <Route path="/investor-charter" element={<InvestorCharter />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/standard-disclosures" element={<StandardDisclosures />} />
        <Route path="/terms-of-use" element={<TermsOfUse />} />
        <Route path="/refund" element={<Refund />} />
        <Route path="/mitc" element={<MITC />} />
        <Route path="/pan-verification" element={<PANVerification />} />
        <Route path="/checkout" element={<CheckoutPage />} />
      </Route>
    </Routes>
  );
}

function AppContent() {
  const { showToast } = useToast();

  React.useEffect(() => {
    // Notifications are set up after the page has finished loading, so they never slow it down.
    let cancelled = false
    const start = () => {
      if (cancelled) return
      // Older iPhones have no Notification API; touching it there would crash the whole site.
      if (typeof Notification !== 'undefined' && Notification.permission !== 'granted') {
        Notification.requestPermission();
      }
      import('./firebase').then(({ requestForToken, onMessageListener }) => {
        if (cancelled) return
        requestForToken();
        onMessageListener()
          .then((payload) => {
            showToast(`${payload.notification.title}: ${payload.notification.body}`);
          })
          .catch((err) => console.log('failed: ', err));
      })
    }
    const idle = window.requestIdleCallback || ((fn) => setTimeout(fn, 1500))
    const kick = () => idle(start)
    if (document.readyState === 'complete') kick()
    else window.addEventListener('load', kick, { once: true })
    // Fetch the other pages' code quietly so moving around the site stays instant
    idle(() => preloadAllPages())
    return () => { cancelled = true; window.removeEventListener('load', kick) }
  }, [showToast]);

  return (
    <BrowserRouter>
      <ScrollToTop />
      <SeoManager />
      <AppRoutes />
    </BrowserRouter>
  );
}

function App() {
  return (
    <ToastProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ToastProvider>
  );
}

export default App
