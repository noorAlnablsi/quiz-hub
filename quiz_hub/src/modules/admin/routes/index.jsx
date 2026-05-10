import { ProtectedRoute } from '../../../app/routes/ProtectedRoute'
import { AdminLayout } from '../layouts/AdminLayout'
import { AdminDashboardPage } from '../pages/AdminDashboardPage'
import { ROLES } from '../../../features/auth'

export const AdminRoutes = [
  {
    element: <ProtectedRoute allowedRoles={[ROLES.ADMIN]} />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          {
            path: '/admin',
            element: <AdminDashboardPage />,
          },
        ],
      },
    ],
  },
]
