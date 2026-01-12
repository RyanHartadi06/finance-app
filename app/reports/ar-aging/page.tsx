'use client';

import { useData } from '@/lib/data-context';
import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/card';
import { formatCurrency, formatDate, calculateAgingBuckets } from '@/lib/utils';
import { AgingItem } from '@/types';
import { Badge } from '@/components/badge';

export default function ARAgingPage() {
  const { sales, clients } = useData();

  // Calculate aging report
  const today = new Date();
  const agingItems: AgingItem[] = [];

  // Group unpaid/partially paid sales by client
  const clientSales = sales.filter(sale => 
    sale.status === 'INVOICED' || sale.status === 'PARTIALLY_PAID'
  );

  clientSales.forEach(sale => {
    const client = clients.find(c => c.id === sale.clientId);
    if (!client) return;

    const aging = calculateAgingBuckets(sale.dueDate, sale.outstandingAmount);

    agingItems.push({
      id: sale.id,
      name: client.name,
      invoiceNumber: sale.invoiceNumber,
      invoiceDate: sale.transactionDate,
      dueDate: sale.dueDate,
      totalAmount: sale.total,
      paidAmount: sale.paidAmount,
      outstanding: sale.outstandingAmount,
      age: aging.age,
      current: aging.current,
      days1to30: aging.days1to30,
      days31to60: aging.days31to60,
      days61to90: aging.days61to90,
      over90: aging.over90,
    });
  });

  // Calculate totals
  const totals = {
    totalOutstanding: agingItems.reduce((sum, item) => sum + item.outstanding, 0),
    totalCurrent: agingItems.reduce((sum, item) => sum + item.current, 0),
    total1to30: agingItems.reduce((sum, item) => sum + item.days1to30, 0),
    total31to60: agingItems.reduce((sum, item) => sum + item.days31to60, 0),
    total61to90: agingItems.reduce((sum, item) => sum + item.days61to90, 0),
    totalOver90: agingItems.reduce((sum, item) => sum + item.over90, 0),
  };

  // Add client opening balances
  clients.forEach(client => {
    if (client.openingBalance > 0) {
      // Opening balance is considered over 90 days (historical)
      agingItems.push({
        id: `opening-${client.id}`,
        name: client.name,
        invoiceNumber: 'Opening Balance',
        invoiceDate: new Date('2024-01-01'), // Historical date
        dueDate: new Date('2024-01-01'),
        totalAmount: client.openingBalance,
        paidAmount: 0,
        outstanding: client.openingBalance,
        age: 365, // Assume very old
        current: 0,
        days1to30: 0,
        days31to60: 0,
        days61to90: 0,
        over90: client.openingBalance,
      });
      
      totals.totalOutstanding += client.openingBalance;
      totals.totalOver90 += client.openingBalance;
    }
  });

  // Sort by age (oldest first)
  agingItems.sort((a, b) => b.age - a.age);

  const getAgeColor = (age: number) => {
    if (age <= 0) return 'text-green-600';
    if (age <= 30) return 'text-blue-600';
    if (age <= 60) return 'text-yellow-600';
    if (age <= 90) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <div className="p-6">
      <PageHeader
        title="Aging Piutang (AR Aging)"
        description="Laporan umur piutang berdasarkan jatuh tempo"
      />

      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-6">
        <Card>
          <div className="text-xs text-slate-600">Total Outstanding</div>
          <div className="text-lg font-bold mt-1">{formatCurrency(totals.totalOutstanding)}</div>
        </Card>
        <Card>
          <div className="text-xs text-slate-600">Current</div>
          <div className="text-lg font-bold mt-1 text-green-600">{formatCurrency(totals.totalCurrent)}</div>
        </Card>
        <Card>
          <div className="text-xs text-slate-600">1-30 Hari</div>
          <div className="text-lg font-bold mt-1 text-blue-600">{formatCurrency(totals.total1to30)}</div>
        </Card>
        <Card>
          <div className="text-xs text-slate-600">31-60 Hari</div>
          <div className="text-lg font-bold mt-1 text-yellow-600">{formatCurrency(totals.total31to60)}</div>
        </Card>
        <Card>
          <div className="text-xs text-slate-600">61-90 Hari</div>
          <div className="text-lg font-bold mt-1 text-orange-600">{formatCurrency(totals.total61to90)}</div>
        </Card>
        <Card>
          <div className="text-xs text-slate-600">&gt;90 Hari</div>
          <div className="text-lg font-bold mt-1 text-red-600">{formatCurrency(totals.totalOver90)}</div>
        </Card>
      </div>

      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left text-xs font-medium text-slate-600 px-4 py-3">Invoice</th>
                <th className="text-left text-xs font-medium text-slate-600 px-4 py-3">Klien</th>
                <th className="text-left text-xs font-medium text-slate-600 px-4 py-3">Tgl Invoice</th>
                <th className="text-left text-xs font-medium text-slate-600 px-4 py-3">Jatuh Tempo</th>
                <th className="text-right text-xs font-medium text-slate-600 px-4 py-3">Outstanding</th>
                <th className="text-right text-xs font-medium text-slate-600 px-4 py-3">Current</th>
                <th className="text-right text-xs font-medium text-slate-600 px-4 py-3">1-30</th>
                <th className="text-right text-xs font-medium text-slate-600 px-4 py-3">31-60</th>
                <th className="text-right text-xs font-medium text-slate-600 px-4 py-3">61-90</th>
                <th className="text-right text-xs font-medium text-slate-600 px-4 py-3">&gt;90</th>
              </tr>
            </thead>
            <tbody>
              {agingItems.map((item, index) => (
                <tr key={item.id} className={`border-t ${index % 2 === 0 ? 'bg-white' : 'bg-slate-50'}`}>
                  <td className="px-4 py-3 text-sm font-mono">{item.invoiceNumber}</td>
                  <td className="px-4 py-3 text-sm font-medium">{item.name}</td>
                  <td className="px-4 py-3 text-sm">{formatDate(item.invoiceDate)}</td>
                  <td className="px-4 py-3 text-sm">{formatDate(item.dueDate)}</td>
                  <td className="px-4 py-3 text-sm text-right font-semibold">{formatCurrency(item.outstanding)}</td>
                  <td className="px-4 py-3 text-sm text-right text-green-600">{item.current > 0 ? formatCurrency(item.current) : '-'}</td>
                  <td className="px-4 py-3 text-sm text-right text-blue-600">{item.days1to30 > 0 ? formatCurrency(item.days1to30) : '-'}</td>
                  <td className="px-4 py-3 text-sm text-right text-yellow-600">{item.days31to60 > 0 ? formatCurrency(item.days31to60) : '-'}</td>
                  <td className="px-4 py-3 text-sm text-right text-orange-600">{item.days61to90 > 0 ? formatCurrency(item.days61to90) : '-'}</td>
                  <td className="px-4 py-3 text-sm text-right text-red-600">{item.over90 > 0 ? formatCurrency(item.over90) : '-'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}
