'use client';

import { useState } from 'react';
import { useData } from '@/lib/data-context';
import { PurchaseOrder, POStatus } from '@/types';
import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/card';
import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function PurchaseOrdersPage() {
  const { purchaseOrders, vendors, paymentTerms, products, updatePurchaseOrder } = useData();
  const [selectedPO, setSelectedPO] = useState<PurchaseOrder | null>(null);
  const [filterStatus, setFilterStatus] = useState<POStatus | 'ALL'>('ALL');

  const getStatusColor = (status: POStatus) => {
    const colors = {
      DRAFT: 'slate',
      SUBMITTED: 'blue',
      APPROVED: 'green',
      PARTIALLY_RECEIVED: 'yellow',
      COMPLETED: 'emerald',
      CANCELLED: 'red',
    } as const;
    return colors[status];
  };

  const getStatusLabel = (status: POStatus) => {
    const labels = {
      DRAFT: 'Draft',
      SUBMITTED: 'Menunggu Persetujuan',
      APPROVED: 'Disetujui',
      PARTIALLY_RECEIVED: 'Diterima Sebagian',
      COMPLETED: 'Selesai',
      CANCELLED: 'Dibatalkan',
    };
    return labels[status];
  };

  const handleApprove = (poId: string) => {
    updatePurchaseOrder(poId, {
      status: 'APPROVED',
      approvedBy: 'admin-001', // In real app, get from auth context
      approvedAt: new Date(),
    });
  };

  const handleCancel = (poId: string) => {
    if (confirm('Apakah Anda yakin ingin membatalkan PO ini?')) {
      updatePurchaseOrder(poId, {
        status: 'CANCELLED',
      });
    }
  };

  const filteredPOs = filterStatus === 'ALL' 
    ? purchaseOrders 
    : purchaseOrders.filter(po => po.status === filterStatus);

  const getVendorName = (vendorId: string) => {
    return vendors.find(v => v.id === vendorId)?.name || 'Unknown Vendor';
  };

  const getPaymentTermName = (termId: string) => {
    return paymentTerms.find(pt => pt.id === termId)?.name || 'Unknown Term';
  };

  const getProductName = (productId: string) => {
    return products.find(p => p.id === productId)?.name || 'Unknown Product';
  };

  return (
    <div className="p-6">
      <PageHeader
        title="Purchase Orders (PO)"
        description="Kelola pesanan pembelian ke vendor"
      />

      {/* Filter Bar */}
      <Card className="mb-6">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-sm font-medium text-slate-700">Status:</span>
          {['ALL', 'DRAFT', 'SUBMITTED', 'APPROVED', 'PARTIALLY_RECEIVED', 'COMPLETED', 'CANCELLED'].map(status => (
            <Button
              key={status}
              variant={filterStatus === status ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setFilterStatus(status as POStatus | 'ALL')}
            >
              {status === 'ALL' ? 'Semua' : getStatusLabel(status as POStatus)}
            </Button>
          ))}
        </div>
      </Card>

      {/* PO List */}
      <div className="grid gap-4">
        {filteredPOs.map(po => (
          <Card key={po.id} className="hover:shadow-lg transition-shadow">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h3 className="text-lg font-semibold text-slate-900">{po.poNumber}</h3>
                  <Badge color={getStatusColor(po.status)}>
                    {getStatusLabel(po.status)}
                  </Badge>
                </div>
                <p className="text-sm text-slate-600">
                  Vendor: <span className="font-medium">{getVendorName(po.vendorId)}</span>
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  Tanggal Order: {formatDate(po.orderDate)}
                  {po.expectedDeliveryDate && ` | Estimasi Pengiriman: ${formatDate(po.expectedDeliveryDate)}`}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xl font-bold text-slate-900">{formatCurrency(po.total)}</p>
                <p className="text-xs text-slate-500">
                  {getPaymentTermName(po.paymentTermId)}
                </p>
              </div>
            </div>

            {/* Items Summary */}
            <div className="border-t pt-3 mb-3">
              <p className="text-sm font-medium text-slate-700 mb-2">Items:</p>
              <div className="space-y-1">
                {po.items.map(item => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-slate-600">
                      {item.description} (x{item.quantity})
                      {item.receivedQuantity > 0 && (
                        <span className="text-green-600 ml-2">
                          ✓ {item.receivedQuantity} diterima
                        </span>
                      )}
                    </span>
                    <span className="font-medium">{formatCurrency(item.subtotal)}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-2 pt-3 border-t">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedPO(po)}
              >
                Detail
              </Button>
              
              {po.status === 'SUBMITTED' && (
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => handleApprove(po.id)}
                >
                  Setujui PO
                </Button>
              )}
              
              {(po.status === 'DRAFT' || po.status === 'SUBMITTED') && (
                <Button
                  variant="danger"
                  size="sm"
                  onClick={() => handleCancel(po.id)}
                >
                  Batalkan
                </Button>
              )}
              
              {po.notes && (
                <span className="text-xs text-slate-500 ml-auto self-center">
                  📝 {po.notes}
                </span>
              )}
            </div>

            {po.approvedBy && po.approvedAt && (
              <div className="mt-2 pt-2 border-t text-xs text-slate-500">
                Disetujui oleh: {po.approvedBy} pada {formatDate(po.approvedAt)}
              </div>
            )}
          </Card>
        ))}

        {filteredPOs.length === 0 && (
          <Card>
            <p className="text-center text-slate-500 py-8">
              Tidak ada Purchase Order dengan status ini
            </p>
          </Card>
        )}
      </div>

      {/* Detail Modal */}
      {selectedPO && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{selectedPO.poNumber}</h2>
                <Badge color={getStatusColor(selectedPO.status)} className="mt-2">
                  {getStatusLabel(selectedPO.status)}
                </Badge>
              </div>
              <button
                onClick={() => setSelectedPO(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-slate-600">Vendor</p>
                <p className="font-medium">{getVendorName(selectedPO.vendorId)}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Payment Term</p>
                <p className="font-medium">{getPaymentTermName(selectedPO.paymentTermId)}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Tanggal Order</p>
                <p className="font-medium">{formatDate(selectedPO.orderDate)}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Estimasi Pengiriman</p>
                <p className="font-medium">
                  {selectedPO.expectedDeliveryDate 
                    ? formatDate(selectedPO.expectedDeliveryDate) 
                    : '-'}
                </p>
              </div>
            </div>

            <div className="border-t pt-4 mb-4">
              <h3 className="font-semibold mb-3">Detail Items</h3>
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left text-xs font-medium text-slate-600 px-3 py-2">Item</th>
                    <th className="text-right text-xs font-medium text-slate-600 px-3 py-2">Qty</th>
                    <th className="text-right text-xs font-medium text-slate-600 px-3 py-2">Harga</th>
                    <th className="text-right text-xs font-medium text-slate-600 px-3 py-2">Subtotal</th>
                    <th className="text-right text-xs font-medium text-slate-600 px-3 py-2">Diterima</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedPO.items.map(item => (
                    <tr key={item.id} className="border-t">
                      <td className="px-3 py-2 text-sm">{item.description}</td>
                      <td className="px-3 py-2 text-sm text-right">{item.quantity}</td>
                      <td className="px-3 py-2 text-sm text-right">{formatCurrency(item.unitPrice)}</td>
                      <td className="px-3 py-2 text-sm text-right font-medium">{formatCurrency(item.subtotal)}</td>
                      <td className="px-3 py-2 text-sm text-right">
                        <span className={item.receivedQuantity >= item.quantity ? 'text-green-600 font-medium' : 'text-slate-600'}>
                          {item.receivedQuantity} / {item.quantity}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
                <tfoot className="border-t-2">
                  <tr>
                    <td colSpan={3} className="px-3 py-2 text-right font-medium">Subtotal:</td>
                    <td className="px-3 py-2 text-right font-medium">{formatCurrency(selectedPO.subtotal)}</td>
                    <td></td>
                  </tr>
                  <tr>
                    <td colSpan={3} className="px-3 py-2 text-right">Pajak ({selectedPO.taxRate}%):</td>
                    <td className="px-3 py-2 text-right">{formatCurrency(selectedPO.taxAmount)}</td>
                    <td></td>
                  </tr>
                  <tr className="font-bold">
                    <td colSpan={3} className="px-3 py-2 text-right">Total:</td>
                    <td className="px-3 py-2 text-right text-lg">{formatCurrency(selectedPO.total)}</td>
                    <td></td>
                  </tr>
                </tfoot>
              </table>
            </div>

            {selectedPO.notes && (
              <div className="border-t pt-4 mb-4">
                <p className="text-sm text-slate-600 mb-1">Catatan:</p>
                <p className="text-sm">{selectedPO.notes}</p>
              </div>
            )}

            <div className="border-t pt-4 text-xs text-slate-500">
              <p>Dibuat oleh: {selectedPO.createdBy} pada {formatDate(selectedPO.createdAt)}</p>
              {selectedPO.approvedBy && selectedPO.approvedAt && (
                <p className="mt-1">Disetujui oleh: {selectedPO.approvedBy} pada {formatDate(selectedPO.approvedAt)}</p>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
