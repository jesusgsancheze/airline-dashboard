import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  Plane,
  Receipt,
  Info,
  LogOut,
} from 'lucide-react';
import inacLogo from '../assets/inac.png';

export default function Sidebar() {
  const { user, logout } = useAuth();
  const isAdmin = user?.role === 'admin';

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-[#253b7e] text-white shadow-lg shadow-[#253b7e]/30'
        : 'text-slate-300 hover:bg-white/10 hover:text-white'
    }`;

  return (
    <aside className="w-64 bg-[#1a2d5e] min-h-screen flex flex-col fixed left-0 top-0 bottom-0 z-30">
      {/* Brand */}
      <div className="px-6 py-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center overflow-hidden">
            <img src={inacLogo} alt="INAC" className="w-8 h-8 object-contain" />
          </div>
          <div>
            <h1 className="text-white font-bold text-lg leading-tight">INAC</h1>
            <p className="text-slate-400 text-xs">Sistema de Gestión</p>
          </div>
        </div>
      </div>

      {/* User info */}
      <div className="px-6 py-4 border-b border-white/10">
        <p className="text-xs text-slate-500 uppercase tracking-wider mb-1">Sesión activa</p>
        <p className="text-sm text-white font-medium">{user?.name}</p>
        <span className="inline-block mt-1 px-2 py-0.5 bg-[#253b7e]/30 text-[#fcde11] text-xs rounded-full font-medium">
          {isAdmin ? 'Administrador' : 'Aerolínea'}
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-4 py-6 space-y-1.5">
        <p className="px-4 text-xs text-slate-500 uppercase tracking-wider mb-3">Menú principal</p>

        {isAdmin ? (
          <>
            <NavLink to="/admin" end className={linkClass}>
              <LayoutDashboard className="w-4 h-4" />
              Inicio
            </NavLink>
            <NavLink to="/admin/aerolineas" className={linkClass}>
              <Plane className="w-4 h-4" />
              Aerolíneas
            </NavLink>
            <NavLink to="/admin/facturas" className={linkClass}>
              <Receipt className="w-4 h-4" />
              Facturas
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/airline" end className={linkClass}>
              <LayoutDashboard className="w-4 h-4" />
              Inicio
            </NavLink>
            <NavLink to="/airline/facturas" className={linkClass}>
              <Receipt className="w-4 h-4" />
              Mis Facturas
            </NavLink>
            <NavLink to="/airline/mi-info" className={linkClass}>
              <Info className="w-4 h-4" />
              Mi Información
            </NavLink>
          </>
        )}
      </nav>

      {/* Logout */}
      <div className="px-4 pb-6">
        <button
          onClick={logout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-[#c12941] hover:bg-[#c12941]/10 hover:text-[#e03a55] transition-all duration-200 w-full cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          Cerrar Sesión
        </button>
      </div>
    </aside>
  );
}
