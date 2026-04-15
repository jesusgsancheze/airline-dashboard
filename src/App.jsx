import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Layout from './components/Layout';
import LoginPage from './pages/LoginPage';
import AdminHome from './pages/admin/AdminHome';
import AirlinesList from './pages/admin/AirlinesList';
import AirlineBills from './pages/admin/AirlineBills';
import AllBills from './pages/admin/AllBills';
import AirlineHome from './pages/airline/AirlineHome';
import AirlineBillsPage from './pages/airline/AirlineBillsPage';
import MyInfo from './pages/airline/MyInfo';

function AppRoutes() {
  const { user } = useAuth();

  if (!user) {
    return <LoginPage />;
  }

  return (
    <Routes>
      {user.role === 'admin' ? (
        <Route element={<Layout />}>
          <Route path="/admin" element={<AdminHome />} />
          <Route path="/admin/aerolineas" element={<AirlinesList />} />
          <Route path="/admin/aerolineas/:airlineId/facturas" element={<AirlineBills />} />
          <Route path="/admin/facturas" element={<AllBills />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      ) : (
        <Route element={<Layout />}>
          <Route path="/airline" element={<AirlineHome />} />
          <Route path="/airline/facturas" element={<AirlineBillsPage />} />
          <Route path="/airline/mi-info" element={<MyInfo />} />
          <Route path="*" element={<Navigate to="/airline" replace />} />
        </Route>
      )}
    </Routes>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AppRoutes />
      </AuthProvider>
    </BrowserRouter>
  );
}
