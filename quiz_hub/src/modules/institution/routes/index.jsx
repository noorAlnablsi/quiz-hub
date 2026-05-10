import { ProtectedRoute } from '../../../app/routes/ProtectedRoute'
import { InstitutionLayout } from '../layouts/InstitutionLayout'
import { InstitutionDashboardPage } from '../pages/InstitutionDashboardPage'
import { ROLES } from '../../../features/auth'

export const InstitutionRoutes = [
  {
    element: <ProtectedRoute allowedRoles={[ROLES.INSTITUTION]} />,
    children: [
      {
        element: <InstitutionLayout />,
        children: [
          {
            path: '/institution',
            element: <InstitutionDashboardPage />,
          },
        ],
      },
    ],
  },
]
