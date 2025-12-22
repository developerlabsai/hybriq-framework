import { createBrowserRouter } from 'react-router-dom'

// Pages
import { WelcomePage } from '@/pages/WelcomePage'

// New Project pages
import { ProductPage } from '@/pages/new/ProductPage'
import { DesignSystemPage } from '@/pages/new/DesignSystemPage'
import { SectionsPage } from '@/pages/new/SectionsPage'
import { SectionDetailPage } from '@/pages/new/SectionDetailPage'

// QA pages
import { AuditPage } from '@/pages/qa/AuditPage'
import { SecurityPage } from '@/pages/qa/SecurityPage'
import { TestsPage } from '@/pages/qa/TestsPage'
import { FixPage } from '@/pages/qa/FixPage'

// Existing Project pages
import { AnalysisPage } from '@/pages/existing/AnalysisPage'
import { MappingPage } from '@/pages/existing/MappingPage'

export const router = createBrowserRouter([
  // Welcome / Home
  {
    path: '/',
    element: <WelcomePage />,
  },

  // New Project Workflow
  {
    path: '/new/product',
    element: <ProductPage />,
  },
  {
    path: '/new/design-system',
    element: <DesignSystemPage />,
  },
  {
    path: '/new/sections',
    element: <SectionsPage />,
  },
  {
    path: '/new/sections/:sectionId',
    element: <SectionDetailPage />,
  },

  // QA Workflow
  {
    path: '/qa/audit',
    element: <AuditPage />,
  },
  {
    path: '/qa/security',
    element: <SecurityPage />,
  },
  {
    path: '/qa/tests',
    element: <TestsPage />,
  },
  {
    path: '/qa/fix',
    element: <FixPage />,
  },

  // Existing Project Workflow
  {
    path: '/existing/analyze',
    element: <AnalysisPage />,
  },
  {
    path: '/existing/sections',
    element: <MappingPage />,
  },
])
