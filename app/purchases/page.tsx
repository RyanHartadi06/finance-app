'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/card';
import { Table, TableRow, TableCell } from '@/components/table';
import { Button } from '@/components/button';
import { Modal } from '@/components/modal';
import { PurchaseForm } from '@/components/forms/purchase-form';
import { useData } from '@/lib/data-context';
import { formatCurrency, formatDate } from '@/lib/utils';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Purchase } from '@/types';

export default function PurchasesPage() {
  const { purchases, vendors, addPurchase, updatePurchase, deletePurchase } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPurchase, setEditingPurchase] = useState<Purchase | undefined>(undefined);

  const getVendorName = (vendorId: string) => {
    return vendors.find(v => v.id === vendorId)?.name || '-';
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      DRAFT: 'bg-slate-100 text-slate-700',
      UNPAID: 'bg-red-100 text-red-700',
      PARTIALLY_PAID: 'bg-yellow-100 text-yellow-700',
      PAID: 'bg-green-100 text-green-700',
    };
    return styles[status as keyof typeof styles] || styles.DRAFT;
  };

  const handleCreate = () => {
    setEditingPurchase(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (purchase: Purchase) => {
    setEditingPurchase(purchase);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Yakin ingin menghapus transaksi pembelian ini?')) {
      deletePurchase(id);
    }
  };

  const handleSave = (purchase: Purchase) => {
    if (editingPurchase) {
      updatePurchase(purchase.id, purchase);
    } else {
      addPurchase(purchase);
    }
    setIsModalOpen(false);
    setEditingPurchase(undefined);
  };

  // Calculate stats
  const totalPurchases = purchases.reduce((sum, p) => sum + p.total, 0);
  const paidCount = purchases.filter(p => p.status === 'PAID').length;
  const unpaidCount = purchases.filter(p => p.status === 'PARTIALLY_PAID' || p.status === 'UNPAID').length;
  const totalOutstanding = purchases.reduce((sum, p) => sum + p.outstandingAmount, 0);

  return (
    <div>
      <PageHeader 
        title="Pembelian & Hutang" 
        description="Manajemen transaksi pembelian dan pembayaran vendor"
      >
        <Button onClick={handleCreate}>
          <Plus size={20} className="mr-2" />
          Tambah Pembelian
        </Button>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <div className="text-sm text-slate-600">Total Pembelian</div>
          <div className="text-2xl font-bold mt-1">
            {formatCurrency(totalPurchases)}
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
          <div className="text-sm text-slate-600">Total Hutang</div>
          <div className="text-2xl font-bold mt-1 text-red-600">
            {formatCurrency(totalOutstanding)}
          </div>
        </Card>
      </div>
      
      <Card>
        <Table headers={['PO Number', 'Tanggal', 'Vendor', 'Total', 'Dibayar', 'Outstanding', 'Status', 'Aksi']}>
          {purchases.map((purchase) => (
            <TableRow key={purchase.id}>
              <TableCell>
                <span className="font-medium font-mono">{purchase.purchaseNumber}</span>
              </TableCell>
              <TableCell>{formatDate(purchase.transactionDate)}</TableCell>
              <TableCell>{getVendorName(purchase.vendorId)}</TableCell>
              <TableCell className="font-medium">{formatCurrency(purchase.total)}</TableCell>
              <TableCell className="text-green-600">{formatCurrency(purchase.paidAmount)}</TableCell>
              <TableCell className="text-red-600">{formatCurrency(purchase.outstandingAmount)}</TableCell>
              <TableCell>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(purchase.status)}`}>
                  {purchase.status.replace('_', ' ')}
                </span>
              </TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(purchase)}
                    className="text-blue-600 hover:text-blue-800"
                    title="Edit"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(purchase.id)}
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
          setEditingPurchase(undefined);
        }}
        title={editingPurchase ? 'Edit Pembelian' : 'Tambah Pembelian Baru'}
        size="xl"
      >
        <PurchaseForm
          purchase={editingPurchase}
          onSave={handleSave}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingPurchase(undefined);
          }}
        />
      </Modal>
    </div>
  );
}
