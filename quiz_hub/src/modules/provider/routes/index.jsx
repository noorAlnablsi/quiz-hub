import { ProtectedRoute } from '../../../app/routes/ProtectedRoute'
import { ProviderLayout } from '../layouts/ProviderLayout'
import { ProviderDashboardPage } from '../pages/ProviderDashboardPage'
import { ROLES } from '../../../features/auth'

export const ProviderRoutes = [
  {
    element: <ProtectedRoute allowedRoles={[ROLES.PROVIDER]} />,
    children: [
      {
        element: <ProviderLayout />,
        children: [
          {
            path: '/provider',
            element: <ProviderDashboardPage />,
          },
        ],
      },
    ],
  },
]
