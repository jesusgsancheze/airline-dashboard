import { useParams, useNavigate } from 'react-router-dom';
import { airlines, americanAirlinesBills } from '../../data';
import BillsTable from '../../components/BillsTable';
import { ArrowLeft } from 'lucide-react';

export default function AirlineBills() {
  const { airlineId } = useParams();
  const navigate = useNavigate();
  const airline = airlines.find((a) => a.id === Number(airlineId));

  // Only American Airlines has detailed bills in this demo
  const bills = Number(airlineId) === 1 ? americanAirlinesBills : [];

  return (
    <div>
      <button
        onClick={() => navigate('/admin/aerolineas')}
        className="flex items-center gap-2 text-slate-500 hover:text-slate-700 text-sm mb-6 transition-colors cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        Volver a Aerolíneas
      </button>

      <div className="mb-8">
        <div className="flex items-center gap-4 mb-2">
          <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden border border-slate-200">
            <img
              src={airline?.logo}
              alt={airline?.name}
              className="w-9 h-9 object-contain"
              onError={(e) => {
                e.target.style.display = 'none';
                e.target.parentElement.innerHTML = `<span class="text-lg font-bold text-slate-400">${airline?.name?.charAt(0) || '?'}</span>`;
              }}
            />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-800">
              Facturas — {airline?.name || 'Aerolínea'}
            </h1>
            <p className="text-slate-500 mt-1">Historial de facturación</p>
          </div>
        </div>
      </div>

      {bills.length > 0 ? (
        <BillsTable bills={bills} />
      ) : (
        <div className="bg-white rounded-2xl p-12 shadow-sm border border-slate-200 text-center">
          <p className="text-slate-500">No hay facturas registradas para esta aerolínea en el demo.</p>
        </div>
      )}
    </div>
  );
}
