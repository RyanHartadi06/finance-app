'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/card';
import { Table, TableRow, TableCell } from '@/components/table';
import { Button } from '@/components/button';
import { Modal } from '@/components/modal';
import { SalesForm } from '@/components/forms/sales-form';
import { useData } from '@/lib/data-context';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Sale } from '@/types';

export default function SalesPage() {
  const { sales, clients, addSale, updateSale, deleteSale } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSale, setEditingSale] = useState<Sale | undefined>(undefined);

  const getClientName = (clientId: string) => {
    return clients.find(c => c.id === clientId)?.name || '-';
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      DRAFT: 'bg-slate-100 text-slate-700',
      INVOICED: 'bg-blue-100 text-blue-700',
      PARTIALLY_PAID: 'bg-yellow-100 text-yellow-700',
      PAID: 'bg-green-100 text-green-700',
    };
    return styles[status as keyof typeof styles] || styles.DRAFT;
  };

  const handleCreate = () => {
    setEditingSale(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (sale: Sale) => {
    setEditingSale(sale);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Yakin ingin menghapus transaksi penjualan ini?')) {
      deleteSale(id);
    }
  };

  const handleSave = (sale: Sale) => {
    if (editingSale) {
      updateSale(sale.id, sale);
    } else {
      addSale(sale);
    }
    setIsModalOpen(false);
    setEditingSale(undefined);
  };

  // Calculate stats
  const totalSales = sales.reduce((sum, s) => sum + s.total, 0);
  const paidCount = sales.filter(s => s.status === 'PAID').length;
  const unpaidCount = sales.filter(s => s.status === 'PARTIALLY_PAID' || s.status === 'INVOICED').length;
  const totalOutstanding = sales.reduce((sum, s) => sum + s.outstandingAmount, 0);

  return (
    <div>
      <PageHeader 
        title="Penjualan & Invoice" 
        description="Manajemen transaksi penjualan dan invoice"
      >
        <Button onClick={handleCreate}>
          <Plus size={20} className="mr-2" />
          Tambah Penjualan
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <div className="text-sm text-slate-600">Total Penjualan</div>
          <div className="text-2xl font-bold mt-1">
            {formatCurrency(totalSales)}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-slate-600">Lunas</div>
          <div className="text-2xl font-bold mt-1 text-green-600">
            {paidCount}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-slate-600">Belum Lunas</div>
          <div className="text-2xl font-bold mt-1 text-yellow-600">
            {unpaidCount}
          </div>
        </Card>
        <Card>
          <div className="text-sm text-slate-600">Total Piutang</div>
          <div className="text-2xl font-bold mt-1 text-red-600">
            {formatCurrency(totalOutstanding)}
          </div>
        </Card>
      </div>
      
      <Card>
        <Table headers={['Invoice', 'Tanggal', 'Klien', 'Total', 'Dibayar', 'Outstanding', 'Status', 'Aksi']}>
          {sales.map((sale) => (
            <TableRow key={sale.id}>
              <TableCell>
                <span className="font-medium font-mono">{sale.invoiceNumber}</span>
              </TableCell>
              <TableCell>{formatDate(sale.transactionDate)}</TableCell>
              <TableCell>{getClientName(sale.clientId)}</TableCell>
              <TableCell className="font-medium">{formatCurrency(sale.total)}</TableCell>
              <TableCell className="text-green-600">{formatCurrency(sale.paidAmount)}</TableCell>
              <TableCell className="text-red-600">{formatCurrency(sale.outstandingAmount)}</TableCell>
              <TableCell>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(sale.status)}`}>
                  {sale.status.replace('_', ' ')}
                </span>
              </TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(sale)}
                    className="text-blue-600 hover:text-blue-800"
                    title="Edit"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(sale.id)}
                    className="text-red-600 hover:text-red-800"
                    title="Hapus"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </Table>
      </Card>

      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingSale(undefined);
        }}
        title={editingSale ? 'Edit Penjualan' : 'Tambah Penjualan Baru'}
        size="xl"
      >
        <SalesForm
          sale={editingSale}
          onSave={handleSave}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingSale(undefined);
          }}
        />
      </Modal>
    </div>
  );
}
