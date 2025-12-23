import { createBrowserRouter } from 'react-router-dom'
import { lazy, Suspense } from 'react'
import { Loader2 } from 'lucide-react'

// Loading fallback component
function PageLoader() {
  return (
    <div className="flex items-center justify-center h-screen">
      <Loader2 className="w-8 h-8 animate-spin text-stone-400" />
    </div>
  )
}

// Helper to wrap lazy components with Suspense
function withSuspense(Component: React.LazyExoticComponent<React.ComponentType>) {
  return (
    <Suspense fallback={<PageLoader />}>
      <Component />
    </Suspense>
  )
}

// Welcome page (not lazy - it's the landing page)
import { WelcomePage } from '@/pages/WelcomePage'

// Lazy load all other pages for code splitting
const ProductPage = lazy(() => import('@/pages/new/ProductPage').then(m => ({ default: m.ProductPage })))
const DesignSystemPage = lazy(() => import('@/pages/new/DesignSystemPage').then(m => ({ default: m.DesignSystemPage })))
const SectionsPage = lazy(() => import('@/pages/new/SectionsPage').then(m => ({ default: m.SectionsPage })))
const SectionDetailPage = lazy(() => import('@/pages/new/SectionDetailPage').then(m => ({ default: m.SectionDetailPage })))
const ScreenDesignPage = lazy(() => import('@/pages/new/ScreenDesignPage').then(m => ({ default: m.ScreenDesignPage })))
const ScreenDesignFullscreen = lazy(() => import('@/pages/new/ScreenDesignPage').then(m => ({ default: m.ScreenDesignFullscreen })))
const ExportPage = lazy(() => import('@/pages/new/ExportPage').then(m => ({ default: m.ExportPage })))

const AuditPage = lazy(() => import('@/pages/qa/AuditPage').then(m => ({ default: m.AuditPage })))
const SecurityPage = lazy(() => import('@/pages/qa/SecurityPage').then(m => ({ default: m.SecurityPage })))
const TestsPage = lazy(() => import('@/pages/qa/TestsPage').then(m => ({ default: m.TestsPage })))
const FixPage = lazy(() => import('@/pages/qa/FixPage').then(m => ({ default: m.FixPage })))
const FeedbackPage = lazy(() => import('@/pages/qa/FeedbackPage').then(m => ({ default: m.FeedbackPage })))

const AnalysisPage = lazy(() => import('@/pages/existing/AnalysisPage').then(m => ({ default: m.AnalysisPage })))
const MappingPage = lazy(() => import('@/pages/existing/MappingPage').then(m => ({ default: m.MappingPage })))
const SpecsPage = lazy(() => import('@/pages/existing/SpecsPage').then(m => ({ default: m.SpecsPage })))
const GapsPage = lazy(() => import('@/pages/existing/GapsPage').then(m => ({ default: m.GapsPage })))
const RemediatePage = lazy(() => import('@/pages/existing/RemediatePage').then(m => ({ default: m.RemediatePage })))
const ValidatePage = lazy(() => import('@/pages/existing/ValidatePage').then(m => ({ default: m.ValidatePage })))

export const router = createBrowserRouter([
  // Welcome / Home
  {
    path: '/',
    element: <WelcomePage />,
  },

  // New Project Workflow
  {
    path: '/new/product',
    element: withSuspense(ProductPage),
  },
  {
    path: '/new/design-system',
    element: withSuspense(DesignSystemPage),
  },
  {
    path: '/new/sections',
    element: withSuspense(SectionsPage),
  },
  {
    path: '/new/sections/:sectionId',
    element: withSuspense(SectionDetailPage),
  },
  {
    path: '/new/sections/:sectionId/screen-designs/:screenDesignName',
    element: withSuspense(ScreenDesignPage),
  },
  {
    path: '/new/sections/:sectionId/screen-designs/:screenDesignName/fullscreen',
    element: withSuspense(ScreenDesignFullscreen),
  },
  {
    path: '/new/export',
    element: withSuspense(ExportPage),
  },

  // QA Workflow
  {
    path: '/qa/audit',
    element: withSuspense(AuditPage),
  },
  {
    path: '/qa/security',
    element: withSuspense(SecurityPage),
  },
  {
    path: '/qa/tests',
    element: withSuspense(TestsPage),
  },
  {
    path: '/qa/fix',
    element: withSuspense(FixPage),
  },
  {
    path: '/qa/feedback',
    element: withSuspense(FeedbackPage),
  },

  // Existing Project Workflow
  {
    path: '/existing/analyze',
    element: withSuspense(AnalysisPage),
  },
  {
    path: '/existing/sections',
    element: withSuspense(MappingPage),
  },
  {
    path: '/existing/specs',
    element: withSuspense(SpecsPage),
  },
  {
    path: '/existing/gaps',
    element: withSuspense(GapsPage),
  },
  {
    path: '/existing/remediate',
    element: withSuspense(RemediatePage),
  },
  {
    path: '/existing/validate',
    element: withSuspense(ValidatePage),
  },
])
