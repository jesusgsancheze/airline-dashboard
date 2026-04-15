import { useAuth } from '../context/AuthContext';
import { Plane, Shield, Building2 } from 'lucide-react';

export default function LoginPage() {
  const { loginAsAdmin, loginAsAirline } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 flex items-center justify-center p-4">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-72 h-72 bg-indigo-500 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500 rounded-full blur-3xl" />
      </div>

      <div className="relative w-full max-w-lg">
        {/* Brand */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-600 shadow-xl shadow-indigo-600/40 mb-4">
            <Plane className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">AeroPago</h1>
          <p className="text-slate-400 text-lg">Sistema de Gestión de Aerolíneas</p>
        </div>

        {/* Login options */}
        <div className="bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 p-8 shadow-2xl">
          <h2 className="text-center text-white text-lg font-semibold mb-6">
            Seleccione su tipo de acceso
          </h2>

          <div className="space-y-4">
            {/* Admin Login */}
            <button
              onClick={loginAsAdmin}
              className="w-full group flex items-center gap-5 p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-indigo-600/20 hover:border-indigo-500/50 transition-all duration-300 cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl bg-indigo-600/20 flex items-center justify-center group-hover:bg-indigo-600/30 transition-colors">
                <Shield className="w-7 h-7 text-indigo-400" />
              </div>
              <div className="text-left">
                <p className="text-white font-semibold text-lg">Administrador</p>
                <p className="text-slate-400 text-sm">Gestión completa del sistema</p>
              </div>
            </button>

            {/* Airline Login */}
            <button
              onClick={loginAsAirline}
              className="w-full group flex items-center gap-5 p-5 rounded-2xl bg-white/5 border border-white/10 hover:bg-emerald-600/20 hover:border-emerald-500/50 transition-all duration-300 cursor-pointer"
            >
              <div className="w-14 h-14 rounded-xl bg-emerald-600/20 flex items-center justify-center group-hover:bg-emerald-600/30 transition-colors">
                <Building2 className="w-7 h-7 text-emerald-400" />
              </div>
              <div className="text-left">
                <p className="text-white font-semibold text-lg">Aerolínea</p>
                <p className="text-slate-400 text-sm">Acceso como American Airlines</p>
              </div>
            </button>
          </div>
        </div>

        <p className="text-center text-slate-500 text-sm mt-8">
          © 2026 AeroPago — Sistema de Gestión Aeroportuaria
        </p>
      </div>
    </div>
  );
}
