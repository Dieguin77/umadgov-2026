import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { AuthProvider } from '@/context/AuthContext'
import ProtectedRoute from '@/components/auth/ProtectedRoute'
import MainLayout from '@/layouts/MainLayout'
import HomePage from '@/pages/HomePage'
import AdminPage from '@/pages/AdminPage'
import LoginPage from '@/pages/LoginPage'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#2a2340',
              color: '#fff',
              borderRadius: '12px',
              padding: '14px 18px',
              fontSize: '14px',
              fontFamily: 'Outfit, sans-serif',
              fontWeight: 500,
            },
            success: {
              iconTheme: { primary: '#F45F27', secondary: '#2a2340' },
            },
            error: {
              iconTheme: { primary: '#ef4444', secondary: '#fff' },
            },
          }}
        />

        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<HomePage />} />
          </Route>

          <Route path="/login" element={<LoginPage />} />

          <Route
            path="/admin"
            element={
              <ProtectedRoute>
                <AdminPage />
              </ProtectedRoute>
            }
          />

          {/* Endereços antigos (/pedido, /consulta, /enviar-comprovante) e
              qualquer outro voltam para a página inicial. */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}
