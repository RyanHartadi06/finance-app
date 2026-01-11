'use client';

import { useState, useEffect } from 'react';
import { Sale, SalesItem, SalesStatus } from '@/types';
import { useData } from '@/lib/data-context';
import { Button } from '@/components/button';
import { calculateDueDate } from '@/lib/utils';
import { Plus, Trash2 } from 'lucide-react';

interface SalesFormProps {
  sale?: Sale;
  onSave: (sale: Sale) => void;
  onCancel: () => void;
}

export function SalesForm({ sale, onSave, onCancel }: SalesFormProps) {
  const { clients, products, paymentTerms } = useData();
  
  const [formData, setFormData] = useState({
    invoiceNumber: sale?.invoiceNumber || `INV-${new Date().getFullYear()}-${String(Date.now()).slice(-3)}`,
    transactionDate: sale?.transactionDate ? new Date(sale.transactionDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
    clientId: sale?.clientId || '',
    paymentTermId: sale?.paymentTermId || '',
    taxRate: sale?.taxRate || 11,
    notes: sale?.notes || '',
    status: sale?.status || 'DRAFT' as SalesStatus,
  });

  const [items, setItems] = useState<SalesItem[]>(sale?.items || []);

  const addItem = () => {
    setItems([
      ...items,
      {
        id: `si-${Date.now()}`,
        productId: '',
        quantity: 1,
        unitPrice: 0,
        discount: 0,
        subtotal: 0,
      },
    ]);
  };

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  const updateItem = (index: number, field: keyof SalesItem, value: any) => {
    const newItems = [...items];
    newItems[index] = { ...newItems[index], [field]: value };
    
    // Auto calculate subtotal
    if (field === 'productId') {
      const product = products.find(p => p.id === value);
      if (product && product.defaultPrice) {
        newItems[index].unitPrice = product.defaultPrice;
      }
    }
    
    const qty = newItems[index].quantity;
    const price = newItems[index].unitPrice;
    const discount = newItems[index].discount;
    newItems[index].subtotal = (qty * price) - discount;
    
    setItems(newItems);
  };

  const calculateTotals = () => {
    const subtotal = items.reduce((sum, item) => sum + item.subtotal, 0);
    const discountTotal = items.reduce((sum, item) => sum + item.discount, 0);
    const taxAmount = subtotal * (formData.taxRate / 100);
    const total = subtotal + taxAmount;
    
    return { subtotal, discountTotal, taxAmount, total };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const { subtotal, discountTotal, taxAmount, total } = calculateTotals();
    
    const paymentTerm = paymentTerms.find(pt => pt.id === formData.paymentTermId);
    const daysUntilDue = paymentTerm?.daysUntilDue || 0;
    const dueDate = calculateDueDate(new Date(formData.transactionDate), daysUntilDue);
    
    const newSale: Sale = {
      id: sale?.id || `sale-${Date.now()}`,
      invoiceNumber: formData.invoiceNumber,
      transactionDate: new Date(formData.transactionDate),
      clientId: formData.clientId,
      paymentTermId: formData.paymentTermId,
      dueDate,
      items,
      subtotal,
      discountTotal,
      taxRate: formData.taxRate,
      taxAmount,
      total,
      paidAmount: sale?.paidAmount || 0,
      outstandingAmount: sale ? sale.outstandingAmount : total,
      status: formData.status,
      notes: formData.notes,
      createdAt: sale?.createdAt || new Date(),
      updatedAt: new Date(),
    };
    
    onSave(newSale);
  };

  const { subtotal, discountTotal, taxAmount, total } = calculateTotals();

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">
            No. Invoice
          </label>
          <input
            type="text"
            value={formData.invoiceNumber}
            onChange={(e) => setFormData({ ...formData, invoiceNumber: e.target.value })}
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
            Klien
          </label>
          <select
            value={formData.clientId}
            onChange={(e) => setFormData({ ...formData, clientId: e.target.value })}
            className="w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            <option value="">Pilih Klien</option>
            {clients.map(client => (
              <option key={client.id} value={client.id}>
                {client.name}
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
            onChange={(e) => setFormData({ ...formData, status: e.target.value as SalesStatus })}
            className="w-full px-3 py-2 bg-white text-slate-900 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="DRAFT">Draft</option>
            <option value="INVOICED">Invoiced</option>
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
              <div className="col-span-4">
                <select
                  value={item.productId}
                  onChange={(e) => updateItem(index, 'productId', e.target.value)}
                  className="w-full px-2 py-1 text-sm bg-white text-slate-900 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                >
                  <option value="">Pilih Produk</option>
                  {products.map(product => (
                    <option key={product.id} value={product.id}>
                      {product.name}
                    </option>
                  ))}
                </select>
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
              <div className="col-span-2">
                <input
                  type="number"
                  placeholder="Diskon"
                  value={item.discount}
                  onChange={(e) => updateItem(index, 'discount', parseFloat(e.target.value) || 0)}
                  className="w-full px-2 py-1 text-sm bg-white text-slate-900 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="col-span-1 flex items-center justify-end">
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
          <span className="text-slate-600">Diskon Total:</span>
          <span className="font-medium">Rp {discountTotal.toLocaleString('id-ID')}</span>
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
          {sale ? 'Update' : 'Simpan'} Penjualan
        </Button>
      </div>
    </form>
  );
}
