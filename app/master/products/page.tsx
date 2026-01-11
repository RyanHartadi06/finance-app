'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/card';
import { Table, TableRow, TableCell } from '@/components/table';
import { Button } from '@/components/button';
import { Modal } from '@/components/modal';
import { ProductForm } from '@/components/forms/product-form';
import { useData } from '@/lib/data-context';
import { formatCurrency } from '@/lib/utils';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { Product } from '@/types';

export default function ProductsPage() {
  const { products, addProduct, updateProduct, deleteProduct } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>(undefined);

  const handleCreate = () => {
    setEditingProduct(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    if (confirm('Yakin ingin menghapus produk ini?')) {
      deleteProduct(id);
    }
  };

  const handleSave = (product: Product) => {
    if (editingProduct) {
      updateProduct(product.id, product);
    } else {
      addProduct(product);
    }
    setIsModalOpen(false);
    setEditingProduct(undefined);
  };

  return (
    <div>
      <PageHeader 
        title="Master Produk/Jasa" 
        description="Manajemen data produk dan layanan jasa"
      >
        <Button onClick={handleCreate}>
          <Plus size={20} className="mr-2" />
          Tambah Produk
        </Button>
      </PageHeader>
      
      <Card>
        <Table headers={['Kode', 'Nama', 'Kategori', 'Harga Default', 'Status', 'Aksi']}>
          {products.map((product) => (
            <TableRow key={product.id}>
              <TableCell>
                <span className="font-mono font-medium">{product.code}</span>
              </TableCell>
              <TableCell>{product.name}</TableCell>
              <TableCell>{product.category}</TableCell>
              <TableCell>
                {product.defaultPrice ? formatCurrency(product.defaultPrice) : '-'}
              </TableCell>
              <TableCell>
                <span className={`px-2 py-1 text-xs font-semibold rounded-full ${product.isActive ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-700'}`}>
                  {product.isActive ? 'Aktif' : 'Non-Aktif'}
                </span>
              </TableCell>
              <TableCell>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(product)}
                    className="text-blue-600 hover:text-blue-800"
                    title="Edit"
                  >
                    <Pencil size={16} />
                  </button>
                  <button
                    onClick={() => handleDelete(product.id)}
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
          setEditingProduct(undefined);
        }}
        title={editingProduct ? 'Edit Produk' : 'Tambah Produk Baru'}
        size="md"
      >
        <ProductForm
          product={editingProduct}
          onSave={handleSave}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingProduct(undefined);
          }}
        />
      </Modal>
    </div>
  );
}
