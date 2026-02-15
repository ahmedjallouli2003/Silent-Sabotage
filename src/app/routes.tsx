import { createBrowserRouter, Navigate } from 'react-router';
import { Login } from './pages/Login';
import { AdminDashboard } from './pages/AdminDashboard';
import { MaintenanceDashboard } from './pages/MaintenanceDashboard';
import { ProtectedRoute } from './components/ProtectedRoute';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Navigate to="/login" replace />,
  },
  {
    path: '/login',
    element: <Login />,
  },
  {
    path: '/admin',
    element: (
      <ProtectedRoute allowedRoles={['admin']}>
        <AdminDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: '/maintenance',
    element: (
      <ProtectedRoute allowedRoles={['maintenance']}>
        <MaintenanceDashboard />
      </ProtectedRoute>
    ),
  },
  {
    path: '*',
    element: <Navigate to="/login" replace />,
  },
]);