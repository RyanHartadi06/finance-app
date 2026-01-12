'use client';

import { useState } from 'react';
import { useData } from '@/lib/data-context';
import { GoodsReceipt, PurchaseOrder } from '@/types';
import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/card';
import { Badge } from '@/components/badge';
import { Button } from '@/components/button';
import { formatCurrency, formatDate } from '@/lib/utils';

export default function GoodsReceiptsPage() {
  const { goodsReceipts, purchaseOrders, vendors, products } = useData();
  const [selectedGR, setSelectedGR] = useState<GoodsReceipt | null>(null);

  const getVendorName = (vendorId: string) => {
    return vendors.find(v => v.id === vendorId)?.name || 'Unknown Vendor';
  };

  const getPONumber = (poId: string) => {
    return purchaseOrders.find(po => po.id === poId)?.poNumber || 'Unknown PO';
  };

  const getPO = (poId: string): PurchaseOrder | undefined => {
    return purchaseOrders.find(po => po.id === poId);
  };

  const getProductName = (productId: string) => {
    return products.find(p => p.id === productId)?.name || 'Unknown Product';
  };

  return (
    <div className="p-6">
      <PageHeader
        title="Penerimaan Barang (Goods Receipt)"
        description="Catat penerimaan barang dari vendor berdasarkan PO"
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <Card>
          <p className="text-sm text-slate-600 mb-1">Total Penerimaan</p>
          <p className="text-2xl font-bold text-slate-900">{goodsReceipts.length}</p>
        </Card>
        <Card>
          <p className="text-sm text-slate-600 mb-1">PO Menunggu Penerimaan</p>
          <p className="text-2xl font-bold text-blue-600">
            {purchaseOrders.filter(po => 
              po.status === 'APPROVED' || po.status === 'PARTIALLY_RECEIVED'
            ).length}
          </p>
        </Card>
        <Card>
          <p className="text-sm text-slate-600 mb-1">PO Selesai Bulan Ini</p>
          <p className="text-2xl font-bold text-green-600">
            {purchaseOrders.filter(po => {
              const poDate = new Date(po.orderDate);
              const now = new Date();
              return po.status === 'COMPLETED' && 
                     poDate.getMonth() === now.getMonth() && 
                     poDate.getFullYear() === now.getFullYear();
            }).length}
          </p>
        </Card>
      </div>

      {/* Goods Receipts List */}
      <div className="grid gap-4">
        {goodsReceipts.map(gr => {
          const po = getPO(gr.purchaseOrderId);
          return (
            <Card key={gr.id} className="hover:shadow-lg transition-shadow">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-slate-900">{gr.receiptNumber}</h3>
                    <Badge color={gr.status === 'RECEIVED' ? 'green' : 'slate'}>
                      {gr.status === 'RECEIVED' ? 'Diterima' : 'Draft'}
                    </Badge>
                  </div>
                  <p className="text-sm text-slate-600">
                    PO: <span className="font-medium">{getPONumber(gr.purchaseOrderId)}</span>
                  </p>
                  <p className="text-sm text-slate-600">
                    Vendor: <span className="font-medium">{getVendorName(gr.vendorId)}</span>
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    Tanggal Terima: {formatDate(gr.receiptDate)}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-600">
                    {gr.items.length} item{gr.items.length > 1 ? 's' : ''}
                  </p>
                  {po && (
                    <p className="text-lg font-bold text-slate-900 mt-1">
                      {formatCurrency(po.total)}
                    </p>
                  )}
                </div>
              </div>

              {/* Items Summary */}
              <div className="border-t pt-3 mb-3">
                <p className="text-sm font-medium text-slate-700 mb-2">Items Diterima:</p>
                <div className="space-y-1">
                  {gr.items.map(item => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-slate-600">
                        {item.description}
                      </span>
                      <span className="font-medium">
                        {item.receivedQuantity} / {item.orderedQuantity} unit
                        {item.receivedQuantity < item.orderedQuantity && (
                          <span className="text-yellow-600 ml-2">⚠ Partial</span>
                        )}
                        {item.receivedQuantity === item.orderedQuantity && (
                          <span className="text-green-600 ml-2">✓ Full</span>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="flex gap-2 pt-3 border-t items-center">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setSelectedGR(gr)}
                >
                  Detail
                </Button>
                
                <span className="text-xs text-slate-500 ml-auto">
                  Diterima oleh: {gr.receivedBy}
                </span>
              </div>

              {gr.notes && (
                <div className="mt-2 pt-2 border-t text-xs text-slate-600">
                  📝 {gr.notes}
                </div>
              )}
            </Card>
          );
        })}

        {goodsReceipts.length === 0 && (
          <Card>
            <p className="text-center text-slate-500 py-8">
              Belum ada penerimaan barang
            </p>
          </Card>
        )}
      </div>

      {/* Detail Modal */}
      {selectedGR && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <Card className="max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">{selectedGR.receiptNumber}</h2>
                <Badge color={selectedGR.status === 'RECEIVED' ? 'green' : 'slate'} className="mt-2">
                  {selectedGR.status === 'RECEIVED' ? 'Diterima' : 'Draft'}
                </Badge>
              </div>
              <button
                onClick={() => setSelectedGR(null)}
                className="text-slate-400 hover:text-slate-600"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div>
                <p className="text-sm text-slate-600">Purchase Order</p>
                <p className="font-medium">{getPONumber(selectedGR.purchaseOrderId)}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Vendor</p>
                <p className="font-medium">{getVendorName(selectedGR.vendorId)}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Tanggal Penerimaan</p>
                <p className="font-medium">{formatDate(selectedGR.receiptDate)}</p>
              </div>
              <div>
                <p className="text-sm text-slate-600">Diterima Oleh</p>
                <p className="font-medium">{selectedGR.receivedBy}</p>
              </div>
            </div>

            <div className="border-t pt-4 mb-4">
              <h3 className="font-semibold mb-3">Detail Items</h3>
              <table className="w-full">
                <thead className="bg-slate-50">
                  <tr>
                    <th className="text-left text-xs font-medium text-slate-600 px-3 py-2">Item</th>
                    <th className="text-right text-xs font-medium text-slate-600 px-3 py-2">Dipesan</th>
                    <th className="text-right text-xs font-medium text-slate-600 px-3 py-2">Diterima</th>
                    <th className="text-center text-xs font-medium text-slate-600 px-3 py-2">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedGR.items.map(item => (
                    <tr key={item.id} className="border-t">
                      <td className="px-3 py-2 text-sm">
                        {item.description}
                        {item.notes && (
                          <div className="text-xs text-slate-500 mt-1">{item.notes}</div>
                        )}
                      </td>
                      <td className="px-3 py-2 text-sm text-right">{item.orderedQuantity}</td>
                      <td className="px-3 py-2 text-sm text-right font-medium">{item.receivedQuantity}</td>
                      <td className="px-3 py-2 text-sm text-center">
                        {item.receivedQuantity === item.orderedQuantity ? (
                          <span className="text-green-600 font-medium">✓ Lengkap</span>
                        ) : (
                          <span className="text-yellow-600 font-medium">⚠ Partial</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {selectedGR.notes && (
              <div className="border-t pt-4 mb-4">
                <p className="text-sm text-slate-600 mb-1">Catatan:</p>
                <p className="text-sm">{selectedGR.notes}</p>
              </div>
            )}

            <div className="border-t pt-4 text-xs text-slate-500">
              <p>Dicatat pada: {formatDate(selectedGR.createdAt)}</p>
            </div>

            {/* View PO Button */}
            <div className="mt-4 pt-4 border-t">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  // Could navigate to PO detail or open PO modal
                  alert(`Lihat PO: ${getPONumber(selectedGR.purchaseOrderId)}`);
                }}
              >
                📄 Lihat Purchase Order Terkait
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}
