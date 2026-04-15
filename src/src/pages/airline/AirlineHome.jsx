import { useAuth } from '../../context/AuthContext';
import { airlines, americanAirlinesBills } from '../../data';
import { Receipt, TrendingUp, Clock } from 'lucide-react';

export default function AirlineHome() {
  const { user } = useAuth();
  const airline = airlines.find((a) => a.id === user?.airlineId);

  const totalPagado = americanAirlinesBills
    .filter((b) => b.status === 'Pagada')
    .reduce((sum, b) => sum + b.monto, 0);
  const totalPendiente = americanAirlinesBills
    .filter((b) => b.status === 'Pendiente')
    .reduce((sum, b) => sum + b.monto, 0);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">
          Bienvenido, {airline?.name}
        </h1>
        <p className="text-slate-500 mt-1">Panel de gestión de tu aerolínea</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#154b98]/10 flex items-center justify-center">
              <Receipt className="w-6 h-6 text-[#154b98]" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total facturas</p>
              <p className="text-2xl font-bold text-slate-800">{americanAirlinesBills.length}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#154b98]/10 flex items-center justify-center">
              <TrendingUp className="w-6 h-6 text-[#154b98]" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Total pagado</p>
              <p className="text-2xl font-bold text-slate-800">
                ${totalPagado.toLocaleString('es-VE', { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#fcde11]/20 flex items-center justify-center">
              <Clock className="w-6 h-6 text-[#b89e00]" />
            </div>
            <div>
              <p className="text-sm text-slate-500">Pendiente por pagar</p>
              <p className="text-2xl font-bold text-slate-800">
                ${totalPendiente.toLocaleString('es-VE', { minimumFractionDigits: 2 })}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
