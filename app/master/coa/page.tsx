import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/card';
import { Table, TableRow, TableCell } from '@/components/table';
import { Badge } from '@/components/badge';
import { chartOfAccounts } from '@/data/chart-of-accounts';

export default function ChartOfAccountsPage() {
  return (
    <div>
      <PageHeader 
        title="Chart of Accounts" 
        description="Daftar akun akuntansi (COA)"
      />

      <Card>
        <Table headers={['Kode', 'Nama Akun', 'Tipe', 'Parent', 'Status']}>
          {chartOfAccounts.map((account) => {
            const parent = chartOfAccounts.find(a => a.id === account.parentId);
            return (
              <TableRow key={account.id}>
                <TableCell className="font-mono">{account.code}</TableCell>
                <TableCell>
                  <div className="font-medium">{account.name}</div>
                </TableCell>
                <TableCell>
                  <Badge variant={
                    account.type === 'ASSET' ? 'info' :
                    account.type === 'LIABILITY' ? 'warning' :
                    account.type === 'EQUITY' ? 'default' :
                    account.type === 'REVENUE' ? 'success' :
                    'danger'
                  }>
                    {account.type}
                  </Badge>
                </TableCell>
                <TableCell>{parent ? `${parent.code} - ${parent.name}` : '-'}</TableCell>
                <TableCell>
                  <Badge variant={account.isActive ? 'success' : 'default'}>
                    {account.isActive ? 'Aktif' : 'Non-Aktif'}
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
