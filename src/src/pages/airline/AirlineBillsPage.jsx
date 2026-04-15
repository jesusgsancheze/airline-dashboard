import { useState } from 'react';
import { americanAirlinesBills } from '../../data';
import BillsTable from '../../components/BillsTable';
import PaymentModal from '../../components/PaymentModal';

export default function AirlineBillsPage() {
  const [selectedBill, setSelectedBill] = useState(null);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Mis Facturas</h1>
        <p className="text-slate-500 mt-1">Historial de facturación de tu aerolínea</p>
      </div>

      <BillsTable
        bills={americanAirlinesBills}
        showPayButton
        onPay={(bill) => setSelectedBill(bill)}
      />

      {selectedBill && (
        <PaymentModal bill={selectedBill} onClose={() => setSelectedBill(null)} />
      )}
    </div>
  );
}
