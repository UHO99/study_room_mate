import { createBrowserRouter, redirect } from 'react-router'
import LoginPage from './pages/auth/LoginPage'
import SignupPage from './pages/auth/SignupPage'
import AdminLayout from './pages/admin/AdminLayout'
import AdminRoomsPage from './pages/admin/AdminRoomsPage'

export const router = createBrowserRouter([
  {
    path: '/',
    loader: () => redirect('/login'),
  },
  {
    path: '/login',
    Component: LoginPage,
  },
  {
    path: '/signup',
    Component: SignupPage,
  },
  {
    path: '/admin',
    Component: AdminLayout,
    children: [
      { index: true, loader: () => redirect('/admin/rooms') },
      { path: 'rooms', Component: AdminRoomsPage },
    ],
  },
])
