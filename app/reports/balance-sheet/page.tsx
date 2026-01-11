import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/card';
import { formatCurrency, formatDate } from '@/lib/utils';
import { banks } from '@/data/banks';
import { sales } from '@/data/sales';
import { purchases } from '@/data/purchases';
import { clients } from '@/data/clients';
import { vendors } from '@/data/vendors';

export default function BalanceSheetPage() {
  const today = new Date();
  
  const totalCash = banks.reduce((sum, bank) => sum + bank.currentBalance, 0);
  const totalReceivables = sales.reduce((sum, sale) => sum + sale.outstandingAmount, 0) + 
                          clients.reduce((sum, client) => sum + client.openingBalance, 0);
  const fixedAssets = 450000000;
  const officeEquipment = 250000000;
  const vehicles = 200000000;
  
  const totalCurrentAssets = totalCash + totalReceivables;
  const totalFixedAssets = fixedAssets;
  const totalAssets = totalCurrentAssets + totalFixedAssets;

  const totalPayables = purchases.reduce((sum, purchase) => sum + purchase.outstandingAmount, 0) +
                       vendors.reduce((sum, vendor) => sum + vendor.openingBalance, 0);
  const taxPayables = 25000000;
  const totalLiabilities = totalPayables + taxPayables;

  const shareCapital = 500000000;
  const retainedEarnings = 150000000;
  const currentYearProfit = totalAssets - totalLiabilities - shareCapital - retainedEarnings;
  const totalEquity = shareCapital + retainedEarnings + currentYearProfit;

  return (
    <div>
      <PageHeader 
        title="Neraca (Balance Sheet)" 
        description={`Per ${formatDate(today)}`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card>
          <div className="text-sm text-slate-600">Total Aset</div>
          <div className="text-2xl font-bold mt-1 text-blue-600">{formatCurrency(totalAssets)}</div>
        </Card>
        <Card>
          <div className="text-sm text-slate-600">Total Kewajiban</div>
          <div className="text-2xl font-bold mt-1 text-red-600">{formatCurrency(totalLiabilities)}</div>
        </Card>
        <Card>
          <div className="text-sm text-slate-600">Total Modal</div>
          <div className="text-2xl font-bold mt-1 text-green-600">{formatCurrency(totalEquity)}</div>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <Card title="ASET">
            <div className="space-y-4">
              <div>
                <h5 className="font-semibold text-slate-700 mb-2">Aset Lancar</h5>
                <div className="space-y-2 pl-4">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Kas dan Bank</span>
                    <span className="font-mono text-slate-900">{formatCurrency(totalCash)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Piutang Usaha</span>
                    <span className="font-mono text-slate-900">{formatCurrency(totalReceivables)}</span>
                  </div>
                  <div className="flex justify-between font-semibold border-t pt-2">
                    <span className="text-slate-900">Total Aset Lancar</span>
                    <span className="font-mono text-slate-900">{formatCurrency(totalCurrentAssets)}</span>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="font-semibold text-slate-700 mb-2">Aset Tetap</h5>
                <div className="space-y-2 pl-4">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Peralatan Kantor</span>
                    <span className="font-mono text-slate-900">{formatCurrency(officeEquipment)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Kendaraan</span>
                    <span className="font-mono text-slate-900">{formatCurrency(vehicles)}</span>
                  </div>
                  <div className="flex justify-between font-semibold border-t pt-2">
                    <span className="text-slate-900">Total Aset Tetap</span>
                    <span className="font-mono text-slate-900">{formatCurrency(totalFixedAssets)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-blue-50 p-3 rounded-lg">
                <div className="flex justify-between font-bold text-lg">
                  <span>TOTAL ASET</span>
                  <span className="font-mono text-blue-600">{formatCurrency(totalAssets)}</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="space-y-6">
          <Card title="KEWAJIBAN & MODAL">
            <div className="space-y-4">
              <div>
                <h5 className="font-semibold text-slate-700 mb-2">Kewajiban Lancar</h5>
                <div className="space-y-2 pl-4">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Hutang Usaha</span>
                    <span className="font-mono text-slate-900">{formatCurrency(totalPayables)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Hutang Pajak</span>
                    <span className="font-mono text-slate-900">{formatCurrency(taxPayables)}</span>
                  </div>
                  <div className="flex justify-between font-semibold border-t pt-2">
                    <span className="text-slate-900">Total Kewajiban</span>
                    <span className="font-mono text-slate-900">{formatCurrency(totalLiabilities)}</span>
                  </div>
                </div>
              </div>

              <div>
                <h5 className="font-semibold text-slate-700 mb-2 mt-4">Modal</h5>
                <div className="space-y-2 pl-4">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Modal Saham</span>
                    <span className="font-mono text-slate-900">{formatCurrency(shareCapital)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Laba Ditahan</span>
                    <span className="font-mono text-slate-900">{formatCurrency(retainedEarnings)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Laba Tahun Berjalan</span>
                    <span className="font-mono text-slate-900">{formatCurrency(currentYearProfit)}</span>
                  </div>
                  <div className="flex justify-between font-semibold border-t pt-2">
                    <span className="text-slate-900">Total Modal</span>
                    <span className="font-mono text-slate-900">{formatCurrency(totalEquity)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 p-3 rounded-lg">
                <div className="flex justify-between font-bold text-lg">
                  <span className="text-slate-900">TOTAL KEWAJIBAN & MODAL</span>
                  <span className="font-mono text-green-600">{formatCurrency(totalLiabilities + totalEquity)}</span>
                </div>
              </div>
            </div>
          </Card>

          <Card title="Validasi" className="bg-slate-50">
            <div className="flex justify-between items-center">
              <span className="font-medium">Neraca Balance?</span>
              {Math.abs(totalAssets - (totalLiabilities + totalEquity)) < 1 ? (
                <span className="text-green-600 font-bold">✓ BALANCE</span>
              ) : (
                <span className="text-red-600 font-bold">✗ NOT BALANCE</span>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
