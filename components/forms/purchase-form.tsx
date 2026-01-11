'use client';

import { useState } from 'react';
import { Purchase, PurchaseItem, PurchaseStatus } from '@/types';
import { useData } from '@/lib/data-context';
import { Button } from '@/components/button';
import { calculateDueDate } from '@/lib/utils';
import { Plus, Trash2 } from 'lucide-react';

interface PurchaseFormProps {
  purchase?: Purchase;
  onSave: (purchase: Purchase) => void;
  onCancel: () => void;
}

export function PurchaseForm({ purchase, onSave, onCancel }: PurchaseFormProps) {
  const { vendors, paymentTerms } = useData();
  
  const [formData, setFormData] = useState({
    purchaseNumber: purchase?.purchaseNumber || `PO-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`,
    transactionDate: purchase?.transactionDate ? new Date(purchase.transactionDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
    vendorId: purchase?.vendorId || '',
    paymentTermId: purchase?.paymentTermId || '',
    taxRate: purchase?.taxRate || 11,
    notes: purchase?.notes || '',
    status: purchase?.status || 'DRAFT' as PurchaseStatus,
  });

  const [items, setItems] = useState<PurchaseItem[]>(purchase?.items || []);

  const addItem = () => {
    setItems([
      ...items,
      {
        id: `pi-${Date.now()}`,
        description: '',
        quantity: 1,
        unitPrice: 0,
        subtotal: 0,
      },
    ]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: keyof PurchaseItem, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    
    const qty = newItems[index].quantity;
    const price = newItems[index].unitPrice;
    newItems[index].subtotal = qty * price;
    
    setItems(newItems);
  };

  const calculateTotals = () => {
    const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
    const taxAmount = subtotal * (formData.taxRate / 100);
    const total = subtotal + taxAmount;
    
    return { subtotal, taxAmount, total };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const { subtotal, taxAmount, total } = calculateTotals();
    
    const paymentTerm = paymentTerms.find(pt => pt.id === formData.paymentTermId);
    const daysUntilDue = paymentTerm?.daysUntilDue || 0;
    const dueDate = calculateDueDate(new Date(formData.transactionDate), daysUntilDue);
    
    const newPurchase: Purchase = {
      id: purchase?.id || `purchase-${Date.now()}`,
      purchaseNumber: formData.purchaseNumber,
      transactionDate: new Date(formData.transactionDate),
      vendorId: formData.vendorId,
      paymentTermId: formData.paymentTermId,
      dueDate,
      items,
      subtotal,
      taxRate: formData.taxRate,
      taxAmount,
      total,
      paidAmount: purchase?.paidAmount || 0,
      outstandingAmount: purchase ? purchase.outstandingAmount : total,
      status: formData.status,
      notes: formData.notes,
      createdAt: purchase?.createdAt || new Date(),
      updatedAt: new Date(),
    };
    
    onSave(newPurchase);
  };

  const { subtotal, taxAmount, total } = calculateTotals();

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            No. Purchase Order
          </label>
          <input
            type="text"
            value={formData.purchaseNumber}
            onChange={(e) => setFormData({ ...formData, purchaseNumber: e.target.value })}
            className="w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Tanggal Transaksi
          </label>
          <input
            type="date"
            value={formData.transactionDate}
            onChange={(e) => setFormData({ ...formData, transactionDate: e.target.value })}
            className="w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Vendor
          </label>
          <select
            value={formData.vendorId}
            onChange={(e) => setFormData({ ...formData, vendorId: e.target.value })}
            className="w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">Pilih Vendor</option>
            {vendors.map(vendor => (
              <option key={vendor.id} value={vendor.id}>
                {vendor.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Payment Term
          </label>
          <select
            value={formData.paymentTermId}
            onChange={(e) => setFormData({ ...formData, paymentTermId: e.target.value })}
            className="w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">Pilih Payment Term</option>
            {paymentTerms.map(pt => (
              <option key={pt.id} value={pt.id}>
                {pt.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Status
          </label>
          <select
            value={formData.status}
            onChange={(e) => setFormData({ ...formData, status: e.target.value as PurchaseStatus })}
            className="w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="DRAFT">Draft</option>
            <option value="UNPAID">Unpaid</option>
            <option value="PARTIALLY_PAID">Partially Paid</option>
            <option value="PAID">Paid</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            Tax Rate (%)
          </label>
          <input
            type="number"
            value={formData.taxRate}
            onChange={(e) => setFormData({ ...formData, taxRate: parseFloat(e.target.value) })}
            className="w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            step="0.01"
            required
          />
        </div>
      </div>

      <div>
        <div className="flex justify-between items-center mb-3">
          <label className="block text-sm font-medium text-slate-700">Items</label>
          <Button type="button" onClick={addItem} size="sm" variant="outline">
            <Plus size={16} className="mr-1" /> Tambah Item
          </Button>
        </div>

        <div className="space-y-3">
          {items.map((item, index) => (
            <div key={item.id} className="grid grid-cols-12 gap-2 p-3 bg-slate-50 rounded-lg">
              <div className="col-span-5">
                <input
                  type="text"
                  placeholder="Deskripsi item"
                  value={item.description}
                  onChange={(e) => updateItem(index, 'description', e.target.value)}
                  className="w-full px-2 py-1 text-sm border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="col-span-2">
                <input
                  type="number"
                  placeholder="Qty"
                  value={item.quantity}
                  onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value) || 0)}
                  className="w-full px-2 py-1 text-sm bg-white text-slate-900 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="col-span-2">
                <input
                  type="number"
                  placeholder="Harga"
                  value={item.unitPrice}
                  onChange={(e) => updateItem(index, 'unitPrice', parseFloat(e.target.value) || 0)}
                  className="w-full px-2 py-1 text-sm bg-white text-slate-900 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>
              <div className="col-span-2 flex items-center justify-end">
                <span className="text-sm font-medium">
                  {item.subtotal.toLocaleString('id-ID')}
                </span>
              </div>
              <div className="col-span-1 flex items-center justify-end">
                <button
                  type="button"
                  onClick={() => removeItem(index)}
                  className="text-red-600 hover:text-red-800"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Catatan
        </label>
        <textarea
          value={formData.notes}
          onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
          className="w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          rows={3}
        />
      </div>

      <div className="bg-slate-50 p-4 rounded-lg space-y-2">
        <div className="flex justify-between text-sm">
          <span className="text-slate-600">Subtotal:</span>
          <span className="font-medium">Rp {subtotal.toLocaleString('id-ID')}</span>
        </div>
        <div className="flex justify-between text-sm">
          <span className="text-slate-600">Pajak ({formData.taxRate}%):</span>
          <span className="font-medium">Rp {taxAmount.toLocaleString('id-ID')}</span>
        </div>
        <div className="flex justify-between text-lg font-bold border-t border-slate-300 pt-2">
          <span>Total:</span>
          <span>Rp {total.toLocaleString('id-ID')}</span>
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button type="button" variant="outline" onClick={onCancel}>
          Batal
        </Button>
        <Button type="submit">
          {purchase ? 'Update' : 'Simpan'} Pembelian
        </Button>
      </div>
    </form>
  );
}
