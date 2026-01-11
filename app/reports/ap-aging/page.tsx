import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/card';
import { Table, TableRow, TableCell } from '@/components/table';
import { formatCurrency, formatDate, calculateAge } from '@/lib/utils';
import { purchases } from '@/data/purchases';
import { vendors } from '@/data/vendors';

export default function APAgingPage() {
  const today = new Date();
  
  const agingData = purchases
    .filter(purchase => purchase.outstandingAmount > 0)
    .map(purchase => {
      const vendor = vendors.find(v => v.id === purchase.vendorId);
      const age = calculateAge(new Date(purchase.dueDate));
      
      return {
        purchaseNumber: purchase.purchaseNumber,
        vendorName: vendor?.name || '',
        purchaseDate: purchase.transactionDate,
        dueDate: purchase.dueDate,
        totalAmount: purchase.total,
        paidAmount: purchase.paidAmount,
        outstanding: purchase.outstandingAmount,
        age,
        current: age <= 0 ? purchase.outstandingAmount : 0,
        days1to30: age > 0 && age <= 30 ? purchase.outstandingAmount : 0,
        days31to60: age > 30 && age <= 60 ? purchase.outstandingAmount : 0,
        days61to90: age > 60 && age <= 90 ? purchase.outstandingAmount : 0,
        over90: age > 90 ? purchase.outstandingAmount : 0,
      };
    });

  const totals = {
    outstanding: agingData.reduce((sum, item) => sum + item.outstanding, 0),
    current: agingData.reduce((sum, item) => sum + item.current, 0),
    days1to30: agingData.reduce((sum, item) => sum + item.days1to30, 0),
    days31to60: agingData.reduce((sum, item) => sum + item.days31to60, 0),
    days61to90: agingData.reduce((sum, item) => sum + item.days61to90, 0),
    over90: agingData.reduce((sum, item) => sum + item.over90, 0),
  };

  return (
    <div>
      <PageHeader 
        title="Aging Hutang (AP Aging)" 
        description={`Laporan per ${formatDate(today)}`}
      />

      <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-6">
        <Card>
          <div className="text-xs text-slate-600">Total Outstanding</div>
          <div className="text-lg font-bold mt-1">{formatCurrency(totals.outstanding)}</div>
        </Card>
        <Card>
          <div className="text-xs text-slate-600">Current</div>
          <div className="text-lg font-bold mt-1 text-green-600">{formatCurrency(totals.current)}</div>
        </Card>
        <Card>
          <div className="text-xs text-slate-600">1-30 Hari</div>
          <div className="text-lg font-bold mt-1 text-blue-600">{formatCurrency(totals.days1to30)}</div>
        </Card>
        <Card>
          <div className="text-xs text-slate-600">31-60 Hari</div>
          <div className="text-lg font-bold mt-1 text-yellow-600">{formatCurrency(totals.days31to60)}</div>
        </Card>
        <Card>
          <div className="text-xs text-slate-600">61-90 Hari</div>
          <div className="text-lg font-bold mt-1 text-orange-600">{formatCurrency(totals.days61to90)}</div>
        </Card>
        <Card>
          <div className="text-xs text-slate-600">&gt;90 Hari</div>
          <div className="text-lg font-bold mt-1 text-red-600">{formatCurrency(totals.over90)}</div>
        </Card>
      </div>

      <Card>
        <Table headers={['PO Number', 'Vendor', 'Tgl PO', 'Jatuh Tempo', 'Outstanding', 'Current', '1-30', '31-60', '61-90', '>90']}>
          {agingData.map((item, index) => (
            <TableRow key={index}>
              <TableCell className="font-mono">{item.purchaseNumber}</TableCell>
              <TableCell className="font-medium">{item.vendorName}</TableCell>
              <TableCell>{formatDate(item.purchaseDate)}</TableCell>
              <TableCell>{formatDate(item.dueDate)}</TableCell>
              <TableCell className="font-semibold">{formatCurrency(item.outstanding)}</TableCell>
              <TableCell className="text-green-600">{item.current > 0 ? formatCurrency(item.current) : '-'}</TableCell>
              <TableCell className="text-blue-600">{item.days1to30 > 0 ? formatCurrency(item.days1to30) : '-'}</TableCell>
              <TableCell className="text-yellow-600">{item.days31to60 > 0 ? formatCurrency(item.days31to60) : '-'}</TableCell>
              <TableCell className="text-orange-600">{item.days61to90 > 0 ? formatCurrency(item.days61to90) : '-'}</TableCell>
              <TableCell className="text-red-600">{item.over90 > 0 ? formatCurrency(item.over90) : '-'}</TableCell>
            </TableRow>
          ))}
        </Table>
      </Card>
    </div>
  );
}
