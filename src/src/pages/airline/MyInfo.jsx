import { useAuth } from '../../context/AuthContext';
import { airlines } from '../../data';
import { MapPin, Globe, Phone, Mail, Calendar, CheckCircle } from 'lucide-react';

export default function MyInfo() {
  const { user } = useAuth();
  const airline = airlines.find((a) => a.id === user?.airlineId);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Mi Información</h1>
        <p className="text-slate-500 mt-1">Datos de tu aerolínea registrados en el sistema</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        {/* Header with logo */}
        <div className="bg-gradient-to-r from-[#154b98] to-[#1a5ab5] px-8 py-8">
          <div className="flex items-center gap-6">
            <div className="w-20 h-20 rounded-2xl bg-white flex items-center justify-center overflow-hidden shadow-lg">
              <img
                src={airline?.logo}
                alt={airline?.name}
                className="w-14 h-14 object-contain"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.parentElement.innerHTML = `<span class="text-2xl font-bold text-slate-400">${airline?.name?.charAt(0)}</span>`;
                }}
              />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{airline?.name}</h2>
              <span className="inline-flex items-center gap-1.5 mt-2 px-3 py-1 bg-[#fcde11]/20 text-[#fcde11] text-sm rounded-full font-medium">
                <CheckCircle className="w-4 h-4" />
                {airline?.status}
              </span>
            </div>
          </div>
        </div>

        {/* Info grid */}
        <div className="p-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <InfoField
              icon={<Globe className="w-5 h-5 text-[#154b98]" />}
              label="Código IATA"
              value="AA"
            />
            <InfoField
              icon={<MapPin className="w-5 h-5 text-[#154b98]" />}
              label="Sede principal"
              value="Fort Worth, Texas, EE.UU."
            />
            <InfoField
              icon={<Phone className="w-5 h-5 text-[#154b98]" />}
              label="Teléfono de contacto"
              value="+1 (800) 433-7300"
            />
            <InfoField
              icon={<Mail className="w-5 h-5 text-[#154b98]" />}
              label="Correo electrónico"
              value="ops@aa.com"
            />
            <InfoField
              icon={<Calendar className="w-5 h-5 text-[#154b98]" />}
              label="Fecha de registro"
              value="15 de enero de 2024"
            />
            <InfoField
              icon={<Globe className="w-5 h-5 text-[#154b98]" />}
              label="Sitio web"
              value="www.aa.com"
            />
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200">
            <h3 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-3">Descripción</h3>
            <p className="text-slate-600 leading-relaxed">{airline?.description}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function InfoField({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3 p-4 rounded-xl bg-[#154b98]/5 border border-[#154b98]/10">
      <div className="mt-0.5">{icon}</div>
      <div>
        <p className="text-xs text-slate-500 uppercase tracking-wider mb-0.5">{label}</p>
        <p className="text-sm font-medium text-slate-800">{value}</p>
      </div>
    </div>
  );
}
