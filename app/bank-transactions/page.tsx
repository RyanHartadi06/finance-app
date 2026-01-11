import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/card';
import { Table, TableRow, TableCell } from '@/components/table';
import { Badge } from '@/components/badge';
import { formatCurrency, formatDate } from '@/lib/utils';
import { bankTransactions } from '@/data/bank-transactions';
import { banks } from '@/data/banks';
import { ArrowUpCircle, ArrowDownCircle } from 'lucide-react';

export default function BankTransactionsPage() {
  return (
    <div>
      <PageHeader 
        title="Transaksi Bank & Kas" 
        description="Histori transaksi kas dan bank"
      />

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {banks.map((bank) => (
          <Card key={bank.id}>
            <div className="text-sm text-slate-600">{bank.name}</div>
            <div className="text-xl font-bold mt-1 text-blue-600">
              {formatCurrency(bank.currentBalance)}
            </div>
            <div className="text-xs text-slate-500 mt-1">
              Opening: {formatCurrency(bank.openingBalance)}
            </div>
          </Card>
        ))}
      </div>

      <Card title="Histori Transaksi">
        <Table headers={['Tanggal', 'Bank/Kas', 'Tipe', 'Deskripsi', 'Referensi', 'Jumlah', 'Saldo']}>
          {bankTransactions.map((transaction) => {
            const bank = banks.find(b => b.id === transaction.bankId);
            return (
              <TableRow key={transaction.id}>
                <TableCell>{formatDate(transaction.transactionDate)}</TableCell>
                <TableCell>
                  <div className="font-medium">{bank?.name}</div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    {transaction.type === 'INFLOW' ? (
                      <ArrowUpCircle className="text-green-600" size={18} />
                    ) : (
                      <ArrowDownCircle className="text-red-600" size={18} />
                    )}
                    <Badge variant={transaction.type === 'INFLOW' ? 'success' : 'danger'}>
                      {transaction.type}
                    </Badge>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">{transaction.description}</div>
                </TableCell>
                <TableCell>
                  <Badge variant="info">{transaction.referenceType}</Badge>
                </TableCell>
                <TableCell className={transaction.type === 'INFLOW' ? 'text-green-600 font-medium' : 'text-red-600 font-medium'}>
                  {transaction.type === 'INFLOW' ? '+' : '-'}{formatCurrency(transaction.amount)}
                </TableCell>
                <TableCell className="font-semibold">{formatCurrency(transaction.runningBalance)}</TableCell>
              </TableRow>
            );
          })}
        </Table>
      </Card>
    </div>
  );
}
