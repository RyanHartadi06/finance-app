import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"
import { PaymentTerm, Client, Vendor, Sale, Purchase, PurchaseOrder } from '@/types'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(amount)
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(date))
}

export function calculateDueDate(transactionDate: Date, days: number): Date {
  const dueDate = new Date(transactionDate)
  dueDate.setDate(dueDate.getDate() + days)
  return dueDate
}

export function calculateAge(transactionDate: Date): number {
  const today = new Date()
  const diffTime = Math.abs(today.getTime() - transactionDate.getTime())
  const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
  return diffDays
}

// Business Logic Utilities

/**
 * Calculate due date based on payment term
 */
export function calculateDueDateFromTerm(
  transactionDate: Date, 
  paymentTerm: PaymentTerm
): Date {
  if (paymentTerm.type === 'CASH') {
    return transactionDate;
  }
  if (paymentTerm.type === 'CREDIT' || paymentTerm.type === 'DOWN_PAYMENT') {
    return calculateDueDate(transactionDate, paymentTerm.daysUntilDue || 0);
  }
  return transactionDate;
}

/**
 * Check if client has exceeded credit limit
 */
export function checkCreditLimit(
  client: Client,
  currentReceivables: number,
  newTransactionAmount: number
): { allowed: boolean; message?: string } {
  const totalReceivables = currentReceivables + newTransactionAmount;
  
  if (totalReceivables > client.creditLimit) {
    return {
      allowed: false,
      message: `Credit limit exceeded. Limit: ${formatCurrency(client.creditLimit)}, Current: ${formatCurrency(currentReceivables)}, New Transaction: ${formatCurrency(newTransactionAmount)}`
    };
  }
  
  return { allowed: true };
}

/**
 * Calculate total outstanding receivables for a client
 */
export function calculateClientReceivables(sales: Sale[], clientId: string): number {
  return sales
    .filter(sale => sale.clientId === clientId && sale.status !== 'PAID')
    .reduce((total, sale) => total + sale.outstandingAmount, 0);
}

/**
 * Calculate total outstanding payables for a vendor
 */
export function calculateVendorPayables(purchases: Purchase[], vendorId: string): number {
  return purchases
    .filter(purchase => purchase.vendorId === vendorId && purchase.status !== 'PAID')
    .reduce((total, purchase) => total + purchase.outstandingAmount, 0);
}

/**
 * Generate unique invoice/document number
 */
export function generateDocumentNumber(prefix: string, count: number): string {
  const year = new Date().getFullYear();
  const month = String(new Date().getMonth() + 1).padStart(2, '0');
  const sequence = String(count + 1).padStart(4, '0');
  return `${prefix}/${year}${month}/${sequence}`;
}

/**
 * Calculate aging buckets for receivables/payables
 */
export function calculateAgingBuckets(dueDate: Date, outstandingAmount: number) {
  const today = new Date();
  const daysPastDue = Math.floor((today.getTime() - dueDate.getTime()) / (1000 * 60 * 60 * 24));
  
  return {
    current: daysPastDue <= 0 ? outstandingAmount : 0,
    days1to30: daysPastDue > 0 && daysPastDue <= 30 ? outstandingAmount : 0,
    days31to60: daysPastDue > 30 && daysPastDue <= 60 ? outstandingAmount : 0,
    days61to90: daysPastDue > 60 && daysPastDue <= 90 ? outstandingAmount : 0,
    over90: daysPastDue > 90 ? outstandingAmount : 0,
    age: Math.max(0, daysPastDue)
  };
}

/**
 * Validate payment term is active
 */
export function validatePaymentTerm(paymentTerm: PaymentTerm): { valid: boolean; message?: string } {
  if (!paymentTerm.isActive) {
    return {
      valid: false,
      message: `Payment term ${paymentTerm.code} is inactive and cannot be used.`
    };
  }
  return { valid: true };
}

/**
 * Check if all PO items are fully received
 */
export function isPOFullyReceived(po: PurchaseOrder): boolean {
  return po.items.every(item => item.receivedQuantity >= item.quantity);
}

/**
 * Calculate total received quantity for a PO item
 */
export function calculatePOItemReceivedQuantity(
  poItemId: string,
  goodsReceipts: any[]
): number {
  return goodsReceipts
    .filter(gr => gr.status === 'RECEIVED')
    .flatMap(gr => gr.items)
    .filter(item => item.poItemId === poItemId)
    .reduce((total, item) => total + item.receivedQuantity, 0);
}
