import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/card';
import { Table, TableRow, TableCell } from '@/components/table';
import { Badge } from '@/components/badge';
import { paymentTerms } from '@/data/payment-terms';

export default function PaymentTermsPage() {
  return (
    <div>
      <PageHeader 
        title="Master Payment Terms" 
        description="Daftar termin pembayaran"
      />

      <Card>
        <Table headers={['Kode', 'Nama Termin', 'Tipe', 'Hari Jatuh Tempo', 'DP %', 'Status']}>
          {paymentTerms.map((term) => (
            <TableRow key={term.id}>
              <TableCell className="font-mono">{term.code}</TableCell>
              <TableCell>
                <div className="font-medium">{term.name}</div>
              </TableCell>
              <TableCell>
                <Badge variant={
                  term.type === 'CASH' ? 'success' :
                  term.type === 'CREDIT' ? 'warning' :
                  'info'
                }>
                  {term.type}
                </Badge>
              </TableCell>
              <TableCell>
                {term.daysUntilDue ? `${term.daysUntilDue} hari` : '-'}
              </TableCell>
              <TableCell>
                {term.downPaymentPercentage ? `${term.downPaymentPercentage}%` : '-'}
              </TableCell>
              <TableCell>
                <Badge variant={term.isActive ? 'success' : 'default'}>
                  {term.isActive ? 'Aktif' : 'Non-Aktif'}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </Table>
      </Card>
    </div>
  );
}
