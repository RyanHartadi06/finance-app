import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/card';
import { formatCurrency } from '@/lib/utils';
import { sales } from '@/data/sales';
import { purchases } from '@/data/purchases';

export default function ProfitLossPage() {
  const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
  const totalTaxRevenue = sales.reduce((sum, sale) => sum + sale.taxAmount, 0);
  const netRevenue = totalRevenue - totalTaxRevenue;

  const totalExpenses = purchases.reduce((sum, purchase) => sum + purchase.total, 0);
  const totalTaxExpense = purchases.reduce((sum, purchase) => sum + purchase.taxAmount, 0);
  const netExpenses = totalExpenses - totalTaxExpense;

  const operatingExpenses = 150000000;
  const salaryExpense = 90000000;
  const rentExpense = 35000000;
  const utilityExpense = 25000000;

  const totalOperatingExpenses = operatingExpenses;
  const grossProfit = netRevenue - netExpenses;
  const netIncome = grossProfit - totalOperatingExpenses;

  return (
    <div>
      <PageHeader 
        title="Laporan Laba Rugi (Profit & Loss)" 
        description="Periode: Januari 2025 - Januari 2026"
      />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Ringkasan">
          <div className="space-y-4">
            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-slate-600">Total Pendapatan</span>
              <span className="font-semibold text-green-600">{formatCurrency(totalRevenue)}</span>
            </div>
            <div className="flex justify-between items-center pb-3 border-b">
              <span className="text-slate-600">Total Beban</span>
              <span className="font-semibold text-red-600">{formatCurrency(totalExpenses + totalOperatingExpenses)}</span>
            </div>
            <div className="flex justify-between items-center pt-3 border-t-2">
              <span className="font-bold text-slate-900">Laba Bersih</span>
              <span className={`font-bold text-xl ${netIncome >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(netIncome)}
              </span>
            </div>
          </div>
        </Card>

        <Card title="Margin Analysis">
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Gross Margin</span>
                <span className="font-semibold">{((grossProfit / totalRevenue) * 100).toFixed(1)}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div className="bg-green-600 h-2 rounded-full" style={{ width: `${(grossProfit / totalRevenue) * 100}%` }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span>Net Margin</span>
                <span className="font-semibold">{((netIncome / totalRevenue) * 100).toFixed(1)}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div className={`h-2 rounded-full ${netIncome >= 0 ? 'bg-green-600' : 'bg-red-600'}`} style={{ width: `${Math.abs((netIncome / totalRevenue) * 100)}%` }}></div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      <Card title="Detail Laporan" className="mt-6">
        <div className="space-y-6">
          <div>
            <h4 className="font-bold text-lg text-slate-900 mb-3">PENDAPATAN</h4>
            <div className="space-y-2 pl-4">
              <div className="flex justify-between">
                <span className="text-slate-700">Pendapatan Jasa</span>
                <span className="font-mono text-slate-900">{formatCurrency(totalRevenue)}</span>
              </div>
              <div className="flex justify-between text-red-600">
                <span>Pajak Penjualan (PPN)</span>
                <span className="font-mono">({formatCurrency(totalTaxRevenue)})</span>
              </div>
              <div className="flex justify-between font-semibold border-t pt-2">
                <span className="text-slate-900">Total Pendapatan Bersih</span>
                <span className="font-mono text-slate-900">{formatCurrency(netRevenue)}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg text-slate-900 mb-3">HARGA POKOK PENJUALAN (COGS)</h4>
            <div className="space-y-2 pl-4">
              <div className="flex justify-between">
                <span className="text-slate-700">Beban Pembelian</span>
                <span className="font-mono text-slate-900">{formatCurrency(totalExpenses)}</span>
              </div>
              <div className="flex justify-between text-green-600">
                <span>Pajak Pembelian (PPN Masukan)</span>
                <span className="font-mono">({formatCurrency(totalTaxExpense)})</span>
              </div>
              <div className="flex justify-between font-semibold border-t pt-2">
                <span className="text-slate-900">Total COGS</span>
                <span className="font-mono text-slate-900">{formatCurrency(netExpenses)}</span>
              </div>
            </div>
          </div>

          <div className="bg-green-50 p-4 rounded-lg">
            <div className="flex justify-between font-bold text-lg">
              <span className="text-slate-900">LABA KOTOR</span>
              <span className="text-green-600 font-mono">{formatCurrency(grossProfit)}</span>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg text-slate-900 mb-3">BEBAN OPERASIONAL</h4>
            <div className="space-y-2 pl-4">
              <div className="flex justify-between">
                <span className="text-slate-700">Beban Gaji</span>
                <span className="font-mono text-slate-900">{formatCurrency(salaryExpense)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-700">Beban Sewa</span>
                <span className="font-mono text-slate-900">{formatCurrency(rentExpense)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-700">Beban Utilitas</span>
                <span className="font-mono text-slate-900">{formatCurrency(utilityExpense)}</span>
              </div>
              <div className="flex justify-between font-semibold border-t pt-2">
                <span className="text-slate-900">Total Beban Operasional</span>
                <span className="font-mono text-slate-900">{formatCurrency(totalOperatingExpenses)}</span>
              </div>
            </div>
          </div>

          <div className={`p-4 rounded-lg ${netIncome >= 0 ? 'bg-green-50' : 'bg-red-50'}`}>
            <div className="flex justify-between font-bold text-xl">
              <span className="text-slate-900">LABA BERSIH</span>
              <span className={`font-mono ${netIncome >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(netIncome)}
              </span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
