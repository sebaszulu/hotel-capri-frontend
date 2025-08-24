import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { CssBaseline } from '@mui/material';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './components/Common/NotificationSystem';
import Layout from './components/Layout/Layout';
import ProtectedRoute from './components/Common/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Reservas from './pages/Reservas';
import Habitaciones from './pages/Habitaciones';
import Clientes from './pages/Clientes';
import Servicios from './pages/Servicios';

// Páginas temporales (se pueden crear después)
const Pagos = () => <div>Página de Pagos - En desarrollo</div>;
const Settings = () => <div>Página de Configuración - En desarrollo</div>;

function App() {
  return (
    <NotificationProvider>
      <AuthProvider>
        <Router>
          <CssBaseline />
          <Routes>
            <Route path="/login" element={<Login />} />
            <Route
              path="/*"
              element={
                <ProtectedRoute>
                  <Layout>
                    <Routes>
                      <Route path="/" element={<Navigate to="/dashboard" replace />} />
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/reservas" element={<Reservas />} />
                      <Route path="/habitaciones" element={<Habitaciones />} />
                      <Route path="/clientes" element={<Clientes />} />
                      <Route path="/servicios" element={<Servicios />} />
                      <Route path="/pagos" element={<Pagos />} />
                      <Route path="/settings" element={<Settings />} />
                    </Routes>
                  </Layout>
                </ProtectedRoute>
              }
            />
          </Routes>
        </Router>
      </AuthProvider>
    </NotificationProvider>
  );
}

export default App;
