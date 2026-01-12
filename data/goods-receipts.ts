import { GoodsReceipt, GoodsReceiptItem } from '@/types';

export const goodsReceiptItems: GoodsReceiptItem[] = [
  // GR-001 items (PO-001 - full receipt)
  {
    id: 'gri-001',
    poItemId: 'poi-001',
    productId: 'prod-001',
    description: 'Laptop Dell Latitude 5420',
    orderedQuantity: 10,
    receivedQuantity: 10,
  },
  {
    id: 'gri-002',
    poItemId: 'poi-002',
    productId: 'prod-006',
    description: 'Mouse Wireless Logitech',
    orderedQuantity: 20,
    receivedQuantity: 20,
  },
  // GR-002 items (PO-002 - full receipt)
  {
    id: 'gri-003',
    poItemId: 'poi-003',
    productId: 'prod-003',
    description: 'Software License Enterprise',
    orderedQuantity: 5,
    receivedQuantity: 5,
    notes: 'License keys received via email',
  },
  // GR-003 items (PO-003 - partial receipt)
  {
    id: 'gri-004',
    poItemId: 'poi-004',
    productId: 'prod-002',
    description: 'Server HP ProLiant',
    orderedQuantity: 3,
    receivedQuantity: 2,
    notes: 'Partial shipment - 1 unit backordered',
  },
];

export const goodsReceipts: GoodsReceipt[] = [
  {
    id: 'gr-001',
    receiptNumber: 'GR/202601/0001',
    receiptDate: new Date('2026-01-16'),
    purchaseOrderId: 'po-001',
    vendorId: 'vendor-001',
    items: [goodsReceiptItems[0], goodsReceiptItems[1]],
    status: 'RECEIVED',
    receivedBy: 'warehouse-staff-001',
    notes: 'All items received in good condition',
    createdAt: new Date('2026-01-16T14:30:00'),
    updatedAt: new Date('2026-01-16T14:30:00'),
  },
  {
    id: 'gr-002',
    receiptNumber: 'GR/202601/0002',
    receiptDate: new Date('2026-01-20'),
    purchaseOrderId: 'po-002',
    vendorId: 'vendor-002',
    items: [goodsReceiptItems[2]],
    status: 'RECEIVED',
    receivedBy: 'it-staff-001',
    notes: 'Software licenses activated successfully',
    createdAt: new Date('2026-01-20T09:00:00'),
    updatedAt: new Date('2026-01-20T09:00:00'),
  },
  {
    id: 'gr-003',
    receiptNumber: 'GR/202601/0003',
    receiptDate: new Date('2026-01-18'),
    purchaseOrderId: 'po-003',
    vendorId: 'vendor-003',
    items: [goodsReceiptItems[3]],
    status: 'RECEIVED',
    receivedBy: 'warehouse-staff-002',
    notes: 'Partial delivery - waiting for remaining items',
    createdAt: new Date('2026-01-18T16:00:00'),
    updatedAt: new Date('2026-01-18T16:00:00'),
  },
];
