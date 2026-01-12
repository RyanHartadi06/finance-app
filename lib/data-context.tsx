'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import {
  Product,
  Client,
  Vendor,
  Bank,
  PaymentTerm,
  ChartOfAccount,
  Sale,
  Purchase,
  PaymentReceipt,
  PaymentVoucher,
  BankTransaction,
  PurchaseOrder,
  GoodsReceipt,
  GeneralJournal,
} from '@/types';
import { products as initialProducts } from '@/data/products';
import { clients as initialClients } from '@/data/clients';
import { vendors as initialVendors } from '@/data/vendors';
import { banks as initialBanks } from '@/data/banks';
import { paymentTerms as initialPaymentTerms } from '@/data/payment-terms';
import { chartOfAccounts as initialChartOfAccounts } from '@/data/chart-of-accounts';
import { sales as initialSales, paymentReceipts as initialPaymentReceipts } from '@/data/sales';
import { purchases as initialPurchases, paymentVouchers as initialPaymentVouchers } from '@/data/purchases';
import { bankTransactions as initialBankTransactions } from '@/data/bank-transactions';
import { purchaseOrders as initialPurchaseOrders } from '@/data/purchase-orders';
import { goodsReceipts as initialGoodsReceipts } from '@/data/goods-receipts';
import { generalJournals as initialGeneralJournals } from '@/data/journals';

interface DataContextType {
  // Data
  products: Product[];
  clients: Client[];
  vendors: Vendor[];
  banks: Bank[];
  paymentTerms: PaymentTerm[];
  chartOfAccounts: ChartOfAccount[];
  sales: Sale[];
  purchases: Purchase[];
  paymentReceipts: PaymentReceipt[];
  paymentVouchers: PaymentVoucher[];
  bankTransactions: BankTransaction[];
  purchaseOrders: PurchaseOrder[];
  goodsReceipts: GoodsReceipt[];
  generalJournals: GeneralJournal[];

  // CRUD Products
  addProduct: (product: Product) => void;
  updateProduct: (id: string, product: Partial<Product>) => void;
  deleteProduct: (id: string) => void;

  // CRUD Clients
  addClient: (client: Client) => void;
  updateClient: (id: string, client: Partial<Client>) => void;
  deleteClient: (id: string) => void;

  // CRUD Vendors
  addVendor: (vendor: Vendor) => void;
  updateVendor: (id: string, vendor: Partial<Vendor>) => void;
  deleteVendor: (id: string) => void;

  // CRUD Banks
  addBank: (bank: Bank) => void;
  updateBank: (id: string, bank: Partial<Bank>) => void;
  deleteBank: (id: string) => void;

  // CRUD Sales
  addSale: (sale: Sale) => void;
  updateSale: (id: string, sale: Partial<Sale>) => void;
  deleteSale: (id: string) => void;

  // CRUD Purchases
  addPurchase: (purchase: Purchase) => void;
  updatePurchase: (id: string, purchase: Partial<Purchase>) => void;
  deletePurchase: (id: string) => void;

  // CRUD Payment Receipts
  addPaymentReceipt: (receipt: PaymentReceipt) => void;
  deletePaymentReceipt: (id: string) => void;

  // CRUD Payment Vouchers
  addPaymentVoucher: (voucher: PaymentVoucher) => void;
  deletePaymentVoucher: (id: string) => void;

  // CRUD Purchase Orders
  addPurchaseOrder: (po: PurchaseOrder) => void;
  updatePurchaseOrder: (id: string, po: Partial<PurchaseOrder>) => void;
  deletePurchaseOrder: (id: string) => void;

  // CRUD Goods Receipts
  addGoodsReceipt: (gr: GoodsReceipt) => void;
  updateGoodsReceipt: (id: string, gr: Partial<GoodsReceipt>) => void;
  deleteGoodsReceipt: (id: string) => void;

  // CRUD General Journals
  addGeneralJournal: (journal: GeneralJournal) => void;
  updateGeneralJournal: (id: string, journal: Partial<GeneralJournal>) => void;
  deleteGeneralJournal: (id: string) => void;
  postGeneralJournal: (id: string) => void;
}

const DataContext = createContext<DataContextType | undefined>(undefined);

export function DataProvider({ children }: { children: ReactNode }) {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [clients, setClients] = useState<Client[]>(initialClients);
  const [vendors, setVendors] = useState<Vendor[]>(initialVendors);
  const [banks, setBanks] = useState<Bank[]>(initialBanks);
  const [paymentTerms] = useState<PaymentTerm[]>(initialPaymentTerms);
  const [chartOfAccounts] = useState<ChartOfAccount[]>(initialChartOfAccounts);
  const [sales, setSales] = useState<Sale[]>(initialSales);
  const [purchases, setPurchases] = useState<Purchase[]>(initialPurchases);
  const [paymentReceipts, setPaymentReceipts] = useState<PaymentReceipt[]>(initialPaymentReceipts);
  const [paymentVouchers, setPaymentVouchers] = useState<PaymentVoucher[]>(initialPaymentVouchers);
  const [bankTransactions, setBankTransactions] = useState<BankTransaction[]>(initialBankTransactions);
  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(initialPurchaseOrders);
  const [goodsReceipts, setGoodsReceipts] = useState<GoodsReceipt[]>(initialGoodsReceipts);
  const [generalJournals, setGeneralJournals] = useState<GeneralJournal[]>(initialGeneralJournals);

  // Products CRUD
  const addProduct = (product: Product) => {
    setProducts([...products, product]);
  };

  const updateProduct = (id: string, updatedData: Partial<Product>) => {
    setProducts(products.map(p => p.id === id ? { ...p, ...updatedData, updatedAt: new Date() } : p));
  };

  const deleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  // Clients CRUD
  const addClient = (client: Client) => {
    setClients([...clients, client]);
  };

  const updateClient = (id: string, updatedData: Partial<Client>) => {
    setClients(clients.map(c => c.id === id ? { ...c, ...updatedData, updatedAt: new Date() } : c));
  };

  const deleteClient = (id: string) => {
    setClients(clients.filter(c => c.id !== id));
  };

  // Vendors CRUD
  const addVendor = (vendor: Vendor) => {
    setVendors([...vendors, vendor]);
  };

  const updateVendor = (id: string, updatedData: Partial<Vendor>) => {
    setVendors(vendors.map(v => v.id === id ? { ...v, ...updatedData, updatedAt: new Date() } : v));
  };

  const deleteVendor = (id: string) => {
    setVendors(vendors.filter(v => v.id !== id));
  };

  // Banks CRUD
  const addBank = (bank: Bank) => {
    setBanks([...banks, bank]);
  };

  const updateBank = (id: string, updatedData: Partial<Bank>) => {
    setBanks(banks.map(b => b.id === id ? { ...b, ...updatedData, updatedAt: new Date() } : b));
  };

  const deleteBank = (id: string) => {
    setBanks(banks.filter(b => b.id !== id));
  };

  // Sales CRUD
  const addSale = (sale: Sale) => {
    setSales([...sales, sale]);
    
    // Create bank transaction if paid
    if (sale.paidAmount > 0) {
      const bank = banks.find(b => b.id === sale.items[0]?.productId); // Simplified
      if (bank) {
        const newTransaction: BankTransaction = {
          id: `bt-${Date.now()}`,
          transactionDate: new Date(),
          bankId: bank.id,
          type: 'INFLOW',
          amount: sale.paidAmount,
          runningBalance: bank.currentBalance + sale.paidAmount,
          referenceType: 'SALES',
          referenceId: sale.id,
          description: `Penerimaan pembayaran ${sale.invoiceNumber}`,
          createdAt: new Date(),
        };
        setBankTransactions([...bankTransactions, newTransaction]);
      }
    }
  };

  const updateSale = (id: string, updatedData: Partial<Sale>) => {
    setSales(sales.map(s => s.id === id ? { ...s, ...updatedData, updatedAt: new Date() } : s));
  };

  const deleteSale = (id: string) => {
    setSales(sales.filter(s => s.id !== id));
    setPaymentReceipts(paymentReceipts.filter(pr => pr.saleId !== id));
    setBankTransactions(bankTransactions.filter(bt => bt.referenceId !== id));
  };

  // Purchases CRUD
  const addPurchase = (purchase: Purchase) => {
    setPurchases([...purchases, purchase]);
    
    // Create bank transaction if paid
    if (purchase.paidAmount > 0) {
      const bank = banks.find(b => b.id === purchase.items[0]?.description); // Simplified
      if (bank) {
        const newTransaction: BankTransaction = {
          id: `bt-${Date.now()}`,
          transactionDate: new Date(),
          bankId: bank.id,
          type: 'OUTFLOW',
          amount: purchase.paidAmount,
          runningBalance: bank.currentBalance - purchase.paidAmount,
          referenceType: 'PURCHASE',
          referenceId: purchase.id,
          description: `Pembayaran ${purchase.purchaseNumber}`,
          createdAt: new Date(),
        };
        setBankTransactions([...bankTransactions, newTransaction]);
      }
    }
  };

  const updatePurchase = (id: string, updatedData: Partial<Purchase>) => {
    setPurchases(purchases.map(p => p.id === id ? { ...p, ...updatedData, updatedAt: new Date() } : p));
  };

  const deletePurchase = (id: string) => {
    setPurchases(purchases.filter(p => p.id !== id));
    setPaymentVouchers(paymentVouchers.filter(pv => pv.purchaseId !== id));
    setBankTransactions(bankTransactions.filter(bt => bt.referenceId !== id));
  };

  // Payment Receipts CRUD
  const addPaymentReceipt = (receipt: PaymentReceipt) => {
    setPaymentReceipts([...paymentReceipts, receipt]);
    
    // Update sale
    const sale = sales.find(s => s.id === receipt.saleId);
    if (sale) {
      const newPaidAmount = sale.paidAmount + receipt.amount;
      const newOutstanding = sale.total - newPaidAmount;
      let newStatus = sale.status;
      
      if (newOutstanding === 0) newStatus = 'PAID';
      else if (newPaidAmount > 0) newStatus = 'PARTIALLY_PAID';
      
      updateSale(receipt.saleId, {
        paidAmount: newPaidAmount,
        outstandingAmount: newOutstanding,
        status: newStatus,
      });
    }

    // Create bank transaction
    const bank = banks.find(b => b.id === receipt.bankId);
    if (bank) {
      const newTransaction: BankTransaction = {
        id: `bt-${Date.now()}`,
        transactionDate: receipt.paymentDate,
        bankId: receipt.bankId,
        type: 'INFLOW',
        amount: receipt.amount,
        runningBalance: bank.currentBalance + receipt.amount,
        referenceType: 'SALES',
        referenceId: receipt.saleId,
        description: `Penerimaan ${receipt.receiptNumber}`,
        createdAt: new Date(),
      };
      setBankTransactions([...bankTransactions, newTransaction]);
    }
  };

  const deletePaymentReceipt = (id: string) => {
    const receipt = paymentReceipts.find(pr => pr.id === id);
    if (receipt) {
      // Update sale
      const sale = sales.find(s => s.id === receipt.saleId);
      if (sale) {
        const newPaidAmount = sale.paidAmount - receipt.amount;
        const newOutstanding = sale.total - newPaidAmount;
        let newStatus = sale.status;
        
        if (newOutstanding === sale.total) newStatus = 'INVOICED';
        else if (newPaidAmount > 0) newStatus = 'PARTIALLY_PAID';
        
        updateSale(receipt.saleId, {
          paidAmount: newPaidAmount,
          outstandingAmount: newOutstanding,
          status: newStatus,
        });
      }
    }
    setPaymentReceipts(paymentReceipts.filter(pr => pr.id !== id));
  };

  // Payment Vouchers CRUD
  const addPaymentVoucher = (voucher: PaymentVoucher) => {
    setPaymentVouchers([...paymentVouchers, voucher]);
    
    // Update purchase
    const purchase = purchases.find(p => p.id === voucher.purchaseId);
    if (purchase) {
      const newPaidAmount = purchase.paidAmount + voucher.amount;
      const newOutstanding = purchase.total - newPaidAmount;
      let newStatus = purchase.status;
      
      if (newOutstanding === 0) newStatus = 'PAID';
      else if (newPaidAmount > 0) newStatus = 'PARTIALLY_PAID';
      
      updatePurchase(voucher.purchaseId, {
        paidAmount: newPaidAmount,
        outstandingAmount: newOutstanding,
        status: newStatus,
      });
    }

    // Create bank transaction
    const bank = banks.find(b => b.id === voucher.bankId);
    if (bank) {
      const newTransaction: BankTransaction = {
        id: `bt-${Date.now()}`,
        transactionDate: voucher.paymentDate,
        bankId: voucher.bankId,
        type: 'OUTFLOW',
        amount: voucher.amount,
        runningBalance: bank.currentBalance - voucher.amount,
        referenceType: 'PURCHASE',
        referenceId: voucher.purchaseId,
        description: `Pembayaran ${voucher.voucherNumber}`,
        createdAt: new Date(),
      };
      setBankTransactions([...bankTransactions, newTransaction]);
    }
  };

  const deletePaymentVoucher = (id: string) => {
    const voucher = paymentVouchers.find(pv => pv.id === id);
    if (voucher) {
      // Update purchase
      const purchase = purchases.find(p => p.id === voucher.purchaseId);
      if (purchase) {
        const newPaidAmount = purchase.paidAmount - voucher.amount;
        const newOutstanding = purchase.total - newPaidAmount;
        let newStatus = purchase.status;
        
        if (newOutstanding === purchase.total) newStatus = 'UNPAID';
        else if (newPaidAmount > 0) newStatus = 'PARTIALLY_PAID';
        
        updatePurchase(voucher.purchaseId, {
          paidAmount: newPaidAmount,
          outstandingAmount: newOutstanding,
          status: newStatus,
        });
      }
    }
    setPaymentVouchers(paymentVouchers.filter(pv => pv.id !== id));
  };

  // Purchase Orders CRUD
  const addPurchaseOrder = (po: PurchaseOrder) => {
    setPurchaseOrders([...purchaseOrders, po]);
  };

  const updatePurchaseOrder = (id: string, updatedData: Partial<PurchaseOrder>) => {
    setPurchaseOrders(purchaseOrders.map(po => 
      po.id === id ? { ...po, ...updatedData, updatedAt: new Date() } : po
    ));
  };

  const deletePurchaseOrder = (id: string) => {
    setPurchaseOrders(purchaseOrders.filter(po => po.id !== id));
    // Also delete related goods receipts
    setGoodsReceipts(goodsReceipts.filter(gr => gr.purchaseOrderId !== id));
  };

  // Goods Receipts CRUD
  const addGoodsReceipt = (gr: GoodsReceipt) => {
    setGoodsReceipts([...goodsReceipts, gr]);
    
    // Update PO status and received quantities
    const po = purchaseOrders.find(p => p.id === gr.purchaseOrderId);
    if (po) {
      const updatedItems = po.items.map(poItem => {
        const grItem = gr.items.find(i => i.poItemId === poItem.id);
        if (grItem) {
          return {
            ...poItem,
            receivedQuantity: poItem.receivedQuantity + grItem.receivedQuantity
          };
        }
        return poItem;
      });

      const allFullyReceived = updatedItems.every(item => item.receivedQuantity >= item.quantity);
      const anyReceived = updatedItems.some(item => item.receivedQuantity > 0);

      updatePurchaseOrder(po.id, {
        items: updatedItems,
        status: allFullyReceived ? 'COMPLETED' : (anyReceived ? 'PARTIALLY_RECEIVED' : po.status)
      });
    }
  };

  const updateGoodsReceipt = (id: string, updatedData: Partial<GoodsReceipt>) => {
    setGoodsReceipts(goodsReceipts.map(gr => 
      gr.id === id ? { ...gr, ...updatedData, updatedAt: new Date() } : gr
    ));
  };

  const deleteGoodsReceipt = (id: string) => {
    const gr = goodsReceipts.find(g => g.id === id);
    if (gr) {
      // Revert PO received quantities
      const po = purchaseOrders.find(p => p.id === gr.purchaseOrderId);
      if (po) {
        const updatedItems = po.items.map(poItem => {
          const grItem = gr.items.find(i => i.poItemId === poItem.id);
          if (grItem) {
            return {
              ...poItem,
              receivedQuantity: Math.max(0, poItem.receivedQuantity - grItem.receivedQuantity)
            };
          }
          return poItem;
        });

        const allFullyReceived = updatedItems.every(item => item.receivedQuantity >= item.quantity);
        const anyReceived = updatedItems.some(item => item.receivedQuantity > 0);

        updatePurchaseOrder(po.id, {
          items: updatedItems,
          status: allFullyReceived ? 'COMPLETED' : (anyReceived ? 'PARTIALLY_RECEIVED' : 'APPROVED')
        });
      }
    }
    setGoodsReceipts(goodsReceipts.filter(g => g.id !== id));
  };

  // General Journals CRUD
  const addGeneralJournal = (journal: GeneralJournal) => {
    setGeneralJournals([...generalJournals, journal]);
  };

  const updateGeneralJournal = (id: string, updatedData: Partial<GeneralJournal>) => {
    const journal = generalJournals.find(j => j.id === id);
    if (journal && journal.status === 'POSTED') {
      // Posted journals cannot be edited
      alert('Posted journals cannot be edited. Create a reversing entry instead.');
      return;
    }
    setGeneralJournals(generalJournals.map(j => 
      j.id === id ? { ...j, ...updatedData, updatedAt: new Date() } : j
    ));
  };

  const deleteGeneralJournal = (id: string) => {
    const journal = generalJournals.find(j => j.id === id);
    if (journal && journal.status === 'POSTED') {
      // Posted journals cannot be deleted
      alert('Posted journals cannot be deleted. Create a reversing entry instead.');
      return;
    }
    setGeneralJournals(generalJournals.filter(j => j.id !== id));
  };

  const postGeneralJournal = (id: string) => {
    const journal = generalJournals.find(j => j.id === id);
    if (!journal) return;

    // Validate journal is balanced
    if (journal.totalDebit !== journal.totalCredit) {
      alert(`Journal is not balanced! Debit: ${journal.totalDebit}, Credit: ${journal.totalCredit}`);
      return;
    }

    updateGeneralJournal(id, {
      status: 'POSTED',
      postedBy: 'current-user', // In real app, get from auth context
      postedAt: new Date(),
    });
  };

  return (
    <DataContext.Provider
      value={{
        products,
        clients,
        vendors,
        banks,
        paymentTerms,
        chartOfAccounts,
        sales,
        purchases,
        paymentReceipts,
        paymentVouchers,
        bankTransactions,
        purchaseOrders,
        goodsReceipts,
        generalJournals,
        addProduct,
        updateProduct,
        deleteProduct,
        addClient,
        updateClient,
        deleteClient,
        addVendor,
        updateVendor,
        deleteVendor,
        addBank,
        updateBank,
        deleteBank,
        addSale,
        updateSale,
        deleteSale,
        addPurchase,
        updatePurchase,
        deletePurchase,
        addPaymentReceipt,
        deletePaymentReceipt,
        addPaymentVoucher,
        deletePaymentVoucher,
        addPurchaseOrder,
        updatePurchaseOrder,
        deletePurchaseOrder,
        addGoodsReceipt,
        updateGoodsReceipt,
        deleteGoodsReceipt,
        addGeneralJournal,
        updateGeneralJournal,
        deleteGeneralJournal,
        postGeneralJournal,
      }}
    >
      {children}
    </DataContext.Provider>
  );
}

export function useData() {
  const context = useContext(DataContext);
  if (context === undefined) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
}
