import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import AuthPage from './pages/AuthPage.jsx'
import CustomerDashboard from './pages/CustomerDashboard.jsx'
import RiderDashboard from './pages/RiderDashboard.jsx'

const CreateOSBadge = () => (
  <>
    <style>{`
      #createos-badge {
        position: fixed;
        bottom: 12px;
        right: 12px;
        z-index: 9999;
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 6px 10px;
        background: rgba(255,255,255,0.92);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(0,0,0,0.08);
        border-radius: 999px;
        box-shadow: 0 1px 4px rgba(0,0,0,0.10);
        font-size: 11px;
        font-weight: 500;
        color: #374151;
        text-decoration: none;
        font-family: system-ui, sans-serif;
      }
      #createos-badge:hover { box-shadow: 0 2px 8px rgba(0,0,0,0.15); }
      #createos-badge img { width: 14px; height: 14px; }
    `}</style>
    <a id="createos-badge" href="https://createos.sh/app" target="_blank" rel="noopener noreferrer">
      <img src="https://nodeops.network/SymbolBlack.svg" alt="" />
      Built with CreateOS
    </a>
  </>
)

// Auth guard: checks token + role
const ProtectedRoute = ({ children, requiredRole }) => {
  const token = localStorage.getItem('token')
  const userRaw = localStorage.getItem('user')

  if (!token || !userRaw) {
    return <Navigate to="/" replace />
  }

  try {
    const user = JSON.parse(userRaw)
    if (requiredRole && user.role !== requiredRole) {
      // Redirect to the correct dashboard
      return <Navigate to={user.role === 'customer' ? '/customer' : '/rider'} replace />
    }
    return children
  } catch {
    return <Navigate to="/" replace />
  }
}

// Redirect logged-in users away from auth page
const AuthGuard = ({ children }) => {
  const token = localStorage.getItem('token')
  const userRaw = localStorage.getItem('user')

  if (token && userRaw) {
    try {
      const user = JSON.parse(userRaw)
      return <Navigate to={user.role === 'customer' ? '/customer' : '/rider'} replace />
    } catch {
      // corrupt storage, clear and proceed
      localStorage.removeItem('token')
      localStorage.removeItem('user')
    }
  }

  return children
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/"
          element={
            <AuthGuard>
              <AuthPage />
            </AuthGuard>
          }
        />
        <Route
          path="/customer"
          element={
            <ProtectedRoute requiredRole="customer">
              <CustomerDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/rider"
          element={
            <ProtectedRoute requiredRole="rider">
              <RiderDashboard />
            </ProtectedRoute>
          }
        />
        {/* Catch-all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <CreateOSBadge />
    </BrowserRouter>
  )
}
