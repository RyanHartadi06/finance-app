// Master Data Types

export interface Product {
  id: string;
  code: string;
  name: string;
  category: string;
  defaultPrice?: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface PaymentTerm {
  id: string;
  code: string;
  name: string;
  type: 'CASH' | 'CREDIT' | 'DOWN_PAYMENT';
  daysUntilDue?: number;
  downPaymentPercentage?: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Client {
  id: string;
  code: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  paymentTermId: string;
  creditLimit: number;
  openingBalance: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Vendor {
  id: string;
  code: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  paymentTermId: string;
  openingBalance: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface ChartOfAccount {
  id: string;
  code: string;
  name: string;
  type: 'ASSET' | 'LIABILITY' | 'EQUITY' | 'REVENUE' | 'EXPENSE';
  parentId?: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface Bank {
  id: string;
  name: string;
  accountNumber: string;
  currency: string;
  openingBalance: number;
  currentBalance: number;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Transaction Types

export type SalesStatus = 'DRAFT' | 'INVOICED' | 'PARTIALLY_PAID' | 'PAID';
export type PurchaseStatus = 'DRAFT' | 'UNPAID' | 'PARTIALLY_PAID' | 'PAID';
export type TransactionType = 'INFLOW' | 'OUTFLOW';

export interface SalesItem {
  id: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  discount: number;
  subtotal: number;
}

export interface Sale {
  id: string;
  invoiceNumber: string;
  transactionDate: Date;
  clientId: string;
  paymentTermId: string;
  dueDate: Date;
  items: SalesItem[];
  subtotal: number;
  discountTotal: number;
  taxRate: number;
  taxAmount: number;
  total: number;
  paidAmount: number;
  outstandingAmount: number;
  status: SalesStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PaymentReceipt {
  id: string;
  receiptNumber: string;
  paymentDate: Date;
  saleId: string;
  clientId: string;
  amount: number;
  bankId: string;
  paymentMethod: 'CASH' | 'BANK_TRANSFER' | 'CHECK';
  referenceNumber?: string;
  notes?: string;
  createdAt: Date;
}

export interface PurchaseItem {
  id: string;
  description: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface Purchase {
  id: string;
  purchaseNumber: string;
  transactionDate: Date;
  vendorId: string;
  paymentTermId: string;
  dueDate: Date;
  items: PurchaseItem[];
  subtotal: number;
  taxRate: number;
  taxAmount: number;
  total: number;
  paidAmount: number;
  outstandingAmount: number;
  status: PurchaseStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PaymentVoucher {
  id: string;
  voucherNumber: string;
  paymentDate: Date;
  purchaseId: string;
  vendorId: string;
  amount: number;
  bankId: string;
  paymentMethod: 'CASH' | 'BANK_TRANSFER' | 'CHECK';
  referenceNumber?: string;
  notes?: string;
  createdAt: Date;
}

export interface BankTransaction {
  id: string;
  transactionDate: Date;
  bankId: string;
  type: TransactionType;
  amount: number;
  runningBalance: number;
  referenceType: 'SALES' | 'PURCHASE' | 'OTHER';
  referenceId?: string;
  description: string;
  createdAt: Date;
}

// Report Types

export interface BalanceSheetItem {
  accountCode: string;
  accountName: string;
  amount: number;
  children?: BalanceSheetItem[];
}

export interface BalanceSheet {
  asOfDate: Date;
  assets: BalanceSheetItem[];
  liabilities: BalanceSheetItem[];
  equity: BalanceSheetItem[];
  totalAssets: number;
  totalLiabilities: number;
  totalEquity: number;
}

export interface ProfitLossItem {
  accountCode: string;
  accountName: string;
  amount: number;
  children?: ProfitLossItem[];
}

export interface ProfitLoss {
  startDate: Date;
  endDate: Date;
  revenue: ProfitLossItem[];
  expenses: ProfitLossItem[];
  totalRevenue: number;
  totalExpenses: number;
  netIncome: number;
}

export interface CashFlowItem {
  description: string;
  amount: number;
}

export interface CashFlow {
  startDate: Date;
  endDate: Date;
  operatingActivities: CashFlowItem[];
  investingActivities: CashFlowItem[];
  financingActivities: CashFlowItem[];
  netCashFromOperating: number;
  netCashFromInvesting: number;
  netCashFromFinancing: number;
  netCashFlow: number;
  beginningCash: number;
  endingCash: number;
}

export interface AgingItem {
  id: string;
  name: string;
  invoiceNumber: string;
  invoiceDate: Date;
  dueDate: Date;
  totalAmount: number;
  paidAmount: number;
  outstanding: number;
  age: number;
  current: number;
  days1to30: number;
  days31to60: number;
  days61to90: number;
  over90: number;
}

export interface AgingReport {
  asOfDate: Date;
  items: AgingItem[];
  totalOutstanding: number;
  totalCurrent: number;
  total1to30: number;
  total31to60: number;
  total61to90: number;
  totalOver90: number;
}

export interface StatementItem {
  date: Date;
  transactionNumber: string;
  type: 'INVOICE' | 'PAYMENT';
  debit: number;
  credit: number;
  balance: number;
  notes?: string;
}

export interface StatementOfAccount {
  entityId: string;
  entityName: string;
  entityType: 'CLIENT' | 'VENDOR';
  startDate: Date;
  endDate: Date;
  openingBalance: number;
  transactions: StatementItem[];
  closingBalance: number;
}
