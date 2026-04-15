import { CheckCircle, Clock, CreditCard } from 'lucide-react';

export default function BillsTable({ bills, showAirline = false, showPayButton = false, onPay }) {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-[#154b98]/5 border-b border-slate-200">
              <th className="text-left px-6 py-4 text-xs font-semibold text-[#154b98] uppercase tracking-wider">ID</th>
              {showAirline && (
                <th className="text-left px-6 py-4 text-xs font-semibold text-[#154b98] uppercase tracking-wider">Aerolínea</th>
              )}
              <th className="text-left px-6 py-4 text-xs font-semibold text-[#154b98] uppercase tracking-wider">Concepto</th>
              <th className="text-left px-6 py-4 text-xs font-semibold text-[#154b98] uppercase tracking-wider">Mes</th>
              <th className="text-right px-6 py-4 text-xs font-semibold text-[#154b98] uppercase tracking-wider">Monto</th>
              <th className="text-center px-6 py-4 text-xs font-semibold text-[#154b98] uppercase tracking-wider">Estado</th>
              {showPayButton && (
                <th className="text-center px-6 py-4 text-xs font-semibold text-[#154b98] uppercase tracking-wider">Acción</th>
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {bills.map((bill) => (
              <tr key={bill.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 text-sm font-mono text-slate-600">{bill.id}</td>
                {showAirline && (
                  <td className="px-6 py-4 text-sm font-medium text-slate-700">{bill.airlineName}</td>
                )}
                <td className="px-6 py-4 text-sm text-slate-600">{bill.concepto}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{bill.mes}</td>
                <td className="px-6 py-4 text-sm font-semibold text-slate-800 text-right">
                  ${bill.monto.toLocaleString('es-VE', { minimumFractionDigits: 2 })}
                </td>
                <td className="px-6 py-4 text-center">
                  {bill.status === 'Pagada' ? (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#154b98]/10 text-[#154b98] border border-[#154b98]/20">
                      <CheckCircle className="w-3.5 h-3.5" />
                      Pagada
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#fcde11]/20 text-[#8a7200] border border-[#fcde11]/40">
                      <Clock className="w-3.5 h-3.5" />
                      Pendiente
                    </span>
                  )}
                </td>
                {showPayButton && (
                  <td className="px-6 py-4 text-center">
                    {bill.status === 'Pendiente' ? (
                      <button
                        onClick={() => onPay(bill)}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-[#154b98] text-white text-sm font-medium rounded-lg hover:bg-[#1a5ab5] transition-colors shadow-sm cursor-pointer"
                      >
                        <CreditCard className="w-4 h-4" />
                        Pagar
                      </button>
                    ) : (
                      <span className="text-sm text-slate-400">—</span>
                    )}
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
