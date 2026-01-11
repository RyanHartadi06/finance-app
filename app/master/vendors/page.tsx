import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/card';
import { Table, TableRow, TableCell } from '@/components/table';
import { Badge } from '@/components/badge';
import { formatCurrency } from '@/lib/utils';
import { vendors } from '@/data/vendors';
import { paymentTerms } from '@/data/payment-terms';

export default function VendorsPage() {
  return (
    <div>
      <PageHeader 
        title="Master Vendor" 
        description="Daftar vendor dan informasi pembayaran"
      />

      <Card>
        <Table headers={['Kode', 'Nama Vendor', 'Kontak', 'Payment Term', 'Opening Balance', 'Status']}>
          {vendors.map((vendor) => {
            const paymentTerm = paymentTerms.find(pt => pt.id === vendor.paymentTermId);
            return (
              <TableRow key={vendor.id}>
                <TableCell>{vendor.code}</TableCell>
                <TableCell>
                  <div className="font-medium">{vendor.name}</div>
                  <div className="text-xs text-slate-500">{vendor.address}</div>
                </TableCell>
                <TableCell>
                  <div className="text-sm">{vendor.phone}</div>
                  <div className="text-xs text-slate-500">{vendor.email}</div>
                </TableCell>
                <TableCell>{paymentTerm?.name}</TableCell>
                <TableCell>{formatCurrency(vendor.openingBalance)}</TableCell>
                <TableCell>
                  <Badge variant={vendor.isActive ? 'success' : 'default'}>
                    {vendor.isActive ? 'Aktif' : 'Non-Aktif'}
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
