import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/card';
import { formatCurrency, formatDate } from '@/lib/utils';
import { bankTransactions } from '@/data/bank-transactions';
import { banks } from '@/data/banks';

export default function CashFlowPage() {
  const today = new Date();

  const operatingInflows = bankTransactions
    .filter(t => t.type === 'INFLOW' && t.referenceType === 'SALES')
    .reduce((sum, t) => sum + t.amount, 0);

  const operatingOutflowsPurchases = bankTransactions
    .filter(t => t.type === 'OUTFLOW' && t.referenceType === 'PURCHASE')
    .reduce((sum, t) => sum + t.amount, 0);

  const operatingOutflowsOther = bankTransactions
    .filter(t => t.type === 'OUTFLOW' && t.referenceType === 'OTHER' && t.description.includes('gaji'))
    .reduce((sum, t) => sum + t.amount, 0);

  const netCashFromOperating = operatingInflows - operatingOutflowsPurchases - operatingOutflowsOther;

  const investingOutflows = bankTransactions
    .filter(t => t.type === 'OUTFLOW' && t.referenceType === 'OTHER' && 
            (t.description.includes('deposito') || t.description.includes('investasi')))
    .reduce((sum, t) => sum + t.amount, 0);

  const netCashFromInvesting = -investingOutflows;

  const financingInflows = bankTransactions
    .filter(t => t.type === 'INFLOW' && t.referenceType === 'OTHER' && t.description.includes('investor'))
    .reduce((sum, t) => sum + t.amount, 0);

  const netCashFromFinancing = financingInflows;

  const netCashFlow = netCashFromOperating + netCashFromInvesting + netCashFromFinancing;
  
  const beginningCash = banks.reduce((sum, bank) => sum + bank.openingBalance, 0);
  const endingCash = banks.reduce((sum, bank) => sum + bank.currentBalance, 0);

  return (
    <div>
      <PageHeader 
        title="Laporan Arus Kas (Cash Flow)" 
        description={`Per ${formatDate(today)}`}
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-6">
        <Card>
          <div className="text-sm text-slate-600">Arus Kas Operasi</div>
          <div className={`text-xl font-bold mt-1 ${netCashFromOperating >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(netCashFromOperating)}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-slate-600">Arus Kas Investasi</div>
          <div className={`text-xl font-bold mt-1 ${netCashFromInvesting >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(netCashFromInvesting)}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-slate-600">Arus Kas Pendanaan</div>
          <div className={`text-xl font-bold mt-1 ${netCashFromFinancing >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(netCashFromFinancing)}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-slate-600">Arus Kas Bersih</div>
          <div className={`text-xl font-bold mt-1 ${netCashFlow >= 0 ? 'text-green-600' : 'text-red-600'}`}>
            {formatCurrency(netCashFlow)}
          </div>
        </Card>
      </div>

      <Card title="Detail Arus Kas">
        <div className="space-y-6">
          <div>
            <h4 className="font-bold text-lg text-slate-900 mb-3">ARUS KAS DARI AKTIVITAS OPERASI</h4>
            <div className="space-y-2 pl-4">
              <div className="flex justify-between">
                <span className="text-slate-700">Penerimaan dari Pelanggan</span>
                <span className="font-mono text-green-600">{formatCurrency(operatingInflows)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-700">Pembayaran ke Pemasok</span>
                <span className="font-mono text-red-600">({formatCurrency(operatingOutflowsPurchases)})</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-700">Pembayaran Gaji Karyawan</span>
                <span className="font-mono text-red-600">({formatCurrency(operatingOutflowsOther)})</span>
              </div>
              <div className={`flex justify-between font-semibold border-t pt-2 ${netCashFromOperating >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                <span className="font-semibold">Kas Bersih dari Aktivitas Operasi</span>
                <span className="font-mono font-semibold">{formatCurrency(netCashFromOperating)}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg text-slate-900 mb-3">ARUS KAS DARI AKTIVITAS INVESTASI</h4>
            <div className="space-y-2 pl-4">
              <div className="flex justify-between">
                <span className="text-slate-700">Pembelian Deposito & Investasi</span>
                <span className="font-mono text-red-600">({formatCurrency(investingOutflows)})</span>
              </div>
              <div className={`flex justify-between font-semibold border-t pt-2 ${netCashFromInvesting >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                <span className="font-semibold">Kas Bersih dari Aktivitas Investasi</span>
                <span className="font-mono font-semibold">{formatCurrency(netCashFromInvesting)}</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-lg text-slate-900 mb-3">ARUS KAS DARI AKTIVITAS PENDANAAN</h4>
            <div className="space-y-2 pl-4">
              <div className="flex justify-between">
                <span className="text-slate-700">Penerimaan dari Investor</span>
                <span className="font-mono text-green-600">{formatCurrency(financingInflows)}</span>
              </div>
              <div className={`flex justify-between font-semibold border-t pt-2 ${netCashFromFinancing >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                <span className="font-semibold">Kas Bersih dari Aktivitas Pendanaan</span>
                <span className="font-mono font-semibold">{formatCurrency(netCashFromFinancing)}</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-50 p-4 rounded-lg">
            <div className="flex justify-between font-bold text-lg">
              <span className="text-slate-900">KENAIKAN (PENURUNAN) BERSIH KAS</span>
              <span className={`font-mono ${netCashFlow >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(netCashFlow)}
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between">
              <span className="text-slate-700">Kas Awal Periode</span>
              <span className="font-mono text-slate-900">{formatCurrency(beginningCash)}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-700">Kenaikan (Penurunan) Kas</span>
              <span className={`font-mono ${netCashFlow >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {formatCurrency(netCashFlow)}
              </span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t-2 pt-3">
              <span className="text-slate-900">KAS AKHIR PERIODE</span>
              <span className="font-mono text-blue-600">{formatCurrency(endingCash)}</span>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
