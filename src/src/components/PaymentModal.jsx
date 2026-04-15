import { X } from 'lucide-react';

export default function PaymentModal({ bill, onClose }) {
  if (!bill) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-lg hover:bg-slate-100 transition-colors z-10 cursor-pointer"
        >
          <X className="w-5 h-5 text-slate-400" />
        </button>

        {/* Bancamiga header */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 px-8 py-8 text-center">
          <img
            src="https://www.bancamiga.com/img/logo-bancamiga-blanco.svg"
            alt="Bancamiga"
            className="h-10 mx-auto mb-4"
            onError={(e) => {
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'block';
            }}
          />
          <div className="hidden">
            <div className="text-white text-2xl font-bold tracking-wide">BANCAMIGA</div>
          </div>
          <h2 className="text-white text-xl font-bold mt-2">
            Pasarela de Pago Bancamiga
          </h2>
        </div>

        {/* Payment details */}
        <div className="p-8">
          <div className="space-y-4">
            <div className="flex justify-between items-center py-3 border-b border-slate-100">
              <span className="text-sm text-slate-500">Factura</span>
              <span className="text-sm font-semibold text-slate-800">{bill.id}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-slate-100">
              <span className="text-sm text-slate-500">Concepto</span>
              <span className="text-sm font-medium text-slate-700">{bill.concepto}</span>
            </div>
            <div className="flex justify-between items-center py-3 border-b border-slate-100">
              <span className="text-sm text-slate-500">Monto a pagar</span>
              <span className="text-lg font-bold text-green-600">
                ${bill.monto.toLocaleString('es-VE', { minimumFractionDigits: 2 })}
              </span>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            <button
              onClick={onClose}
              className="w-full py-3 bg-green-600 text-white font-semibold rounded-xl hover:bg-green-700 transition-colors shadow-lg shadow-green-600/30 cursor-pointer"
            >
              Confirmar Pago
            </button>
            <button
              onClick={onClose}
              className="w-full py-3 bg-slate-100 text-slate-600 font-medium rounded-xl hover:bg-slate-200 transition-colors cursor-pointer"
            >
              Cancelar
            </button>
          </div>

          <p className="text-center text-xs text-slate-400 mt-4">
            Transacción segura procesada por Bancamiga
          </p>
        </div>
      </div>
    </div>
  );
}
