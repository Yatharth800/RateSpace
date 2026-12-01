import { createBrowserRouter } from 'react-router-dom'
import { HomePage } from '../features/health/HomePage.jsx'
import { NotFoundPage } from '../features/health/NotFoundPage.jsx'

export const router = createBrowserRouter([
  { path: '/', element: <HomePage /> },
  { path: '*', element: <NotFoundPage /> },
])
