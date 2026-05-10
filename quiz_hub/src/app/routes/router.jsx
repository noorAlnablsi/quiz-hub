import { createBrowserRouter } from 'react-router-dom'
import { AuthLayout } from '../../layouts/AuthLayout'
import { MainLayout } from '../../layouts/MainLayout'
import { LoginPage } from '../../features/auth/components/LoginPage'
import { RegisterPage } from '../../features/auth/components/RegisterPage'
import { InstitutionRegisterPage } from '../../features/auth/components/institutionRegistration/InstitutionRegisterPage'
import { PublicRoutes } from '../../modules/public/routes'
import { StudentRoutes } from '../../modules/student/routes'
import { ProviderRoutes } from '../../modules/provider/routes'
import { InstitutionRoutes } from '../../modules/institution/routes'
import { AdminRoutes } from '../../modules/admin/routes'
import { NotFoundPage, UnauthorizedPage } from './RouteFallbackPages'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      ...PublicRoutes,
      ...StudentRoutes,
      ...ProviderRoutes,
      ...InstitutionRoutes,
      ...AdminRoutes,
      { path: 'unauthorized', element: <UnauthorizedPage /> },
    ],
  },
  {
    path: '/',
    element: <AuthLayout />,
    children: [
      { path: 'login', element: <LoginPage /> },
      { path: 'register', element: <RegisterPage /> },
      { path: 'register/institution', element: <InstitutionRegisterPage /> },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
])
