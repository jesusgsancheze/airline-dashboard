import { allBills } from '../../data';
import BillsTable from '../../components/BillsTable';

export default function AllBills() {
  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-800">Facturas</h1>
        <p className="text-slate-500 mt-1">Todas las facturas del sistema</p>
      </div>

      <BillsTable bills={allBills} showAirline />
    </div>
  );
}
