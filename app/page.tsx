import { PageHeader } from '@/components/page-header';
import { StatCard } from '@/components/card';
import { Card } from '@/components/card';
import { formatCurrency } from '@/lib/utils';
import { sales } from '@/data/sales';
import { purchases } from '@/data/purchases';
import { banks } from '@/data/banks';
import { clients } from '@/data/clients';
import { vendors } from '@/data/vendors';
import { DollarSign, TrendingUp, TrendingDown, Wallet, Users, Building2 } from 'lucide-react';

export default function HomePage() {
  const totalRevenue = sales.reduce((sum, sale) => sum + sale.total, 0);
  const totalExpenses = purchases.reduce((sum, purchase) => sum + purchase.total, 0);
  const netIncome = totalRevenue - totalExpenses;
  const totalCash = banks.reduce((sum, bank) => sum + bank.currentBalance, 0);
  
  const totalReceivables = sales.reduce((sum, sale) => sum + sale.outstandingAmount, 0);
  const totalPayables = purchases.reduce((sum, purchase) => sum + purchase.outstandingAmount, 0);

  const recentSales = sales.slice(-5).reverse();
  const recentPurchases = purchases.slice(-5).reverse();

  return (
    <div>
      <PageHeader title="Dashboard" description="Overview keuangan dan performa bisnis" />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Total Pendapatan" value={formatCurrency(totalRevenue)} description="Total penjualan tahun ini" icon={<DollarSign size={24} />} />
        <StatCard title="Total Pengeluaran" value={formatCurrency(totalExpenses)} description="Total pembelian tahun ini" icon={<TrendingDown size={24} />} />
        <StatCard title="Laba Bersih" value={formatCurrency(netIncome)} description="Pendapatan - Pengeluaran" icon={<TrendingUp size={24} />} />
        <StatCard title="Saldo Bank & Kas" value={formatCurrency(totalCash)} description="Total saldo semua bank" icon={<Wallet size={24} />} />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard title="Piutang Usaha" value={formatCurrency(totalReceivables)} description={`${sales.filter(s => s.outstandingAmount > 0).length} invoice belum lunas`} icon={<Users size={24} />} />
        <StatCard title="Hutang Usaha" value={formatCurrency(totalPayables)} description={`${purchases.filter(p => p.outstandingAmount > 0).length} PO belum lunas`} icon={<Building2 size={24} />} />
        <StatCard title="Total Klien" value={clients.length} description={`${clients.filter(c => c.isActive).length} klien aktif`} />
        <StatCard title="Total Vendor" value={vendors.length} description={`${vendors.filter(v => v.isActive).length} vendor aktif`} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card title="Penjualan Terbaru">
          <div className="space-y-4">
            {recentSales.map((sale) => {
              const client = clients.find(c => c.id === sale.clientId);
              return (
                <div key={sale.id} className="flex justify-between items-start pb-4 border-b border-slate-100 last:border-0">
                  <div>
                    <p className="font-medium text-slate-900">{sale.invoiceNumber}</p>
                    <p className="text-sm text-slate-600">{client?.name}</p>
                    <p className="text-xs text-slate-500">{new Date(sale.transactionDate).toLocaleDateString('id-ID')}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-900">{formatCurrency(sale.total)}</p>
                    <p className={`text-xs ${sale.status === 'PAID' ? 'text-green-600' : sale.status === 'PARTIALLY_PAID' ? 'text-yellow-600' : 'text-blue-600'}`}>{sale.status}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
        <Card title="Pembelian Terbaru">
          <div className="space-y-4">
            {recentPurchases.map((purchase) => {
              const vendor = vendors.find(v => v.id === purchase.vendorId);
              return (
                <div key={purchase.id} className="flex justify-between items-start pb-4 border-b border-slate-100 last:border-0">
                  <div>
                    <p className="font-medium text-slate-900">{purchase.purchaseNumber}</p>
                    <p className="text-sm text-slate-600">{vendor?.name}</p>
                    <p className="text-xs text-slate-500">{new Date(purchase.transactionDate).toLocaleDateString('id-ID')}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-slate-900">{formatCurrency(purchase.total)}</p>
                    <p className={`text-xs ${purchase.status === 'PAID' ? 'text-green-600' : purchase.status === 'PARTIALLY_PAID' ? 'text-yellow-600' : 'text-red-600'}`}>{purchase.status}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
