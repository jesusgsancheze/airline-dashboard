import { useNavigate } from 'react-router-dom';
import { airlines } from '../../data';
import { CheckCircle, XCircle, Receipt } from 'lucide-react';

export default function AirlinesList() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Aerolíneas</h1>
        <p className="text-slate-500 mt-1">Listado de aerolíneas registradas en el sistema</p>
      </div>

      <div className="grid gap-4">
        {airlines.map((airline) => (
          <div
            key={airline.id}
            className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-5">
              {/* Logo */}
              <div className="w-16 h-16 rounded-xl bg-slate-100 flex items-center justify-center overflow-hidden flex-shrink-0 border border-slate-200">
                <img
                  src={airline.logo}
                  alt={airline.name}
                  className="w-12 h-12 object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = `<span class="text-xl font-bold text-slate-400">${airline.name.charAt(0)}</span>`;
                  }}
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-1">
                  <h3 className="text-lg font-semibold text-slate-800">{airline.name}</h3>
                  {airline.status === 'Aprobada' ? (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#154b98]/10 text-[#154b98] border border-[#154b98]/20">
                      <CheckCircle className="w-3 h-3" />
                      Aprobada
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium bg-[#c12941]/10 text-[#c12941] border border-[#c12941]/20">
                      <XCircle className="w-3 h-3" />
                      No aprobada
                    </span>
                  )}
                </div>
                <p className="text-sm text-slate-500 line-clamp-1">{airline.description}</p>
              </div>

              {/* Bills button */}
              <button
                onClick={() => navigate(`/admin/aerolineas/${airline.id}/facturas`)}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#154b98] text-white text-sm font-medium rounded-xl hover:bg-[#1a5ab5] transition-colors shadow-sm flex-shrink-0 cursor-pointer"
              >
                <Receipt className="w-4 h-4" />
                Facturas
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
