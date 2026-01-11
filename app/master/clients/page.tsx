import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/card';
import { Table, TableRow, TableCell } from '@/components/table';
import { Badge } from '@/components/badge';
import { formatCurrency } from '@/lib/utils';
import { clients } from '@/data/clients';
import { paymentTerms } from '@/data/payment-terms';

export default function ClientsPage() {
  return (
    <div>
      <PageHeader 
        title="Master Klien" 
        description="Daftar klien dan informasi pembayaran"
      />

      <Card>
        <Table headers={['Kode', 'Nama Klien', 'Kontak', 'Payment Term', 'Credit Limit', 'Opening Balance', 'Status']}>
          {clients.map((client) => {
            const paymentTerm = paymentTerms.find(pt => pt.id === client.paymentTermId);
            return (
              <TableRow key={client.id}>
                <TableCell>{client.code}</TableCell>
                <TableCell>
                  <div className="font-medium">{client.name}</div>
                  <div className="text-xs text-slate-500">{client.address}</div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">{client.phone}</div>
                  <div className="text-xs text-slate-500">{client.email}</div>
                </TableCell>
                <TableCell>{paymentTerm?.name}</TableCell>
                <TableCell>{formatCurrency(client.creditLimit)}</TableCell>
                <TableCell>{formatCurrency(client.openingBalance)}</TableCell>
                <TableCell>
                  <Badge variant={client.isActive ? 'success' : 'default'}>
                    {client.isActive ? 'Aktif' : 'Non-Aktif'}
                  </Badge>
                </TableCell>
              </TableRow>
            );
          })}
        </Table>
      </Card>
    </div>
  );
}
