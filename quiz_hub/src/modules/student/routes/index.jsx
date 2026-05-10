import { ProtectedRoute } from '../../../app/routes/ProtectedRoute'
import { StudentLayout } from '../layouts/StudentLayout'
import { StudentDashboardPage } from '../pages/StudentDashboardPage'
import { ROLES } from '../../../features/auth'

export const StudentRoutes = [
  {
    element: <ProtectedRoute allowedRoles={[ROLES.STUDENT]} />,
    children: [
      {
        element: <StudentLayout />,
        children: [
          {
            path: '/student',
            element: <StudentDashboardPage />,
          },
        ],
      },
    ],
  },
]
