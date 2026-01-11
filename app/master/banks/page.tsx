import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/card';
import { Table, TableRow, TableCell } from '@/components/table';
import { Badge } from '@/components/badge';
import { formatCurrency } from '@/lib/utils';
import { banks } from '@/data/banks';

export default function BanksPage() {
  return (
    <div>
      <PageHeader 
        title="Master Bank & Kas" 
        description="Daftar rekening bank dan kas"
      />

      <Card>
        <Table headers={['Nama Bank/Kas', 'No. Rekening', 'Mata Uang', 'Saldo Awal', 'Saldo Saat Ini', 'Status']}>
          {banks.map((bank) => (
            <TableRow key={bank.id}>
              <TableCell>
                <div className="font-medium">{bank.name}</div>
              </TableCell>
              <TableCell className="font-mono">{bank.accountNumber}</TableCell>
              <TableCell>{bank.currency}</TableCell>
              <TableCell>{formatCurrency(bank.openingBalance)}</TableCell>
              <TableCell>
                <div className="font-semibold text-blue-600">
                  {formatCurrency(bank.currentBalance)}
                </div>
              </TableCell>
              <TableCell>
                <Badge variant={bank.isActive ? 'success' : 'default'}>
                  {bank.isActive ? 'Aktif' : 'Non-Aktif'}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </Table>
      </Card>
    </div>
  );
}
