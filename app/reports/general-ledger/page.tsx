'use client';

import { useState, useMemo } from 'react';
import { useData } from '@/lib/data-context';
import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/card';
import { Button } from '@/components/button';
import { FileText, Download } from 'lucide-react';
import { formatCurrency } from '@/lib/utils';
import type { GeneralLedgerEntry } from '@/types';

export default function GeneralLedgerPage() {
  const { 
    sales, 
    purchases, 
    generalJournals, 
    chartOfAccounts,
    paymentReceipts,
    paymentVouchers 
  } = useData();
  
  const [startDate, setStartDate] = useState('2024-01-01');
  const [endDate, setEndDate] = useState('2024-12-31');
  const [selectedAccount, setSelectedAccount] = useState<string>('');
  const [expandedAccount, setExpandedAccount] = useState<string | null>(null);

  // Generate general ledger entries from all transactions
  const ledgerEntries = useMemo(() => {
    const entries: GeneralLedgerEntry[] = [];
    const start = new Date(startDate);
    const end = new Date(endDate);

    // From Sales (AR Debit, Revenue Credit)
    sales
      .filter(s => s.transactionDate >= start && s.transactionDate <= end)
      .forEach(sale => {
        // AR Debit
        entries.push({
          id: `gl-sale-ar-${sale.id}`,
          transactionDate: sale.transactionDate,
          accountId: 'acc-ar',
          accountCode: '1-1200', // Accounts Receivable
          accountName: 'Piutang Usaha',
          description: `Penjualan ${sale.invoiceNumber}`,
          referenceType: 'SALES',
          referenceNumber: sale.invoiceNumber,
          referenceId: sale.id,
          debit: sale.total,
          credit: 0,
          balance: 0, // Will calculate below
        });
        
        // Revenue Credit
        entries.push({
          id: `gl-sale-rev-${sale.id}`,
          transactionDate: sale.transactionDate,
          accountId: 'acc-rev',
          accountCode: '4-1000', // Sales Revenue
          accountName: 'Pendapatan Penjualan',
          description: `Penjualan ${sale.invoiceNumber}`,
          referenceType: 'SALES',
          referenceNumber: sale.invoiceNumber,
          referenceId: sale.id,
          debit: 0,
          credit: sale.total,
          balance: 0,
        });
      });

    // From Payment Receipts (Bank Debit, AR Credit)
    paymentReceipts
      .filter(pr => pr.paymentDate >= start && pr.paymentDate <= end)
      .forEach(receipt => {
        // Bank Debit
        entries.push({
          id: `gl-receipt-bank-${receipt.id}`,
          transactionDate: receipt.paymentDate,
          accountId: 'acc-bank',
          accountCode: '1-1100', // Cash/Bank
          accountName: 'Kas & Bank',
          description: `Penerimaan ${receipt.receiptNumber}`,
          referenceType: 'PAYMENT_RECEIPT',
          referenceNumber: receipt.receiptNumber,
          referenceId: receipt.id,
          debit: receipt.amount,
          credit: 0,
          balance: 0,
        });
        
        // AR Credit
        entries.push({
          id: `gl-receipt-ar-${receipt.id}`,
          transactionDate: receipt.paymentDate,
          accountId: 'acc-ar',
          accountCode: '1-1200',
          accountName: 'Piutang Usaha',
          description: `Penerimaan ${receipt.receiptNumber}`,
          referenceType: 'PAYMENT_RECEIPT',
          referenceNumber: receipt.receiptNumber,
          referenceId: receipt.id,
          debit: 0,
          credit: receipt.amount,
          balance: 0,
        });
      });

    // From Purchases (Expense Debit, AP Credit)
    purchases
      .filter(p => p.transactionDate >= start && p.transactionDate <= end)
      .forEach(purchase => {
        // Expense Debit
        entries.push({
          id: `gl-purchase-exp-${purchase.id}`,
          transactionDate: purchase.transactionDate,
          accountId: 'acc-cogs',
          accountCode: '5-1000', // COGS or Expense
          accountName: 'Beban Pokok Penjualan',
          description: `Pembelian ${purchase.purchaseNumber}`,
          referenceType: 'PURCHASE',
          referenceNumber: purchase.purchaseNumber,
          referenceId: purchase.id,
          debit: purchase.total,
          credit: 0,
          balance: 0,
        });
        
        // AP Credit
        entries.push({
          id: `gl-purchase-ap-${purchase.id}`,
          transactionDate: purchase.transactionDate,
          accountId: 'acc-ap',
          accountCode: '2-1100', // Accounts Payable
          accountName: 'Hutang Usaha',
          description: `Pembelian ${purchase.purchaseNumber}`,
          referenceType: 'PURCHASE',
          referenceNumber: purchase.purchaseNumber,
          referenceId: purchase.id,
          debit: 0,
          credit: purchase.total,
          balance: 0,
        });
      });

    // From Payment Vouchers (AP Debit, Bank Credit)
    paymentVouchers
      .filter(pv => pv.paymentDate >= start && pv.paymentDate <= end)
      .forEach(voucher => {
        // AP Debit
        entries.push({
          id: `gl-voucher-ap-${voucher.id}`,
          transactionDate: voucher.paymentDate,
          accountId: 'acc-ap',
          accountCode: '2-1100',
          accountName: 'Hutang Usaha',
          description: `Pembayaran ${voucher.voucherNumber}`,
          referenceType: 'PAYMENT_VOUCHER',
          referenceNumber: voucher.voucherNumber,
          referenceId: voucher.id,
          debit: voucher.amount,
          credit: 0,
          balance: 0,
        });
        
        // Bank Credit
        entries.push({
          id: `gl-voucher-bank-${voucher.id}`,
          transactionDate: voucher.paymentDate,
          accountId: 'acc-bank',
          accountCode: '1-1100',
          accountName: 'Kas & Bank',
          description: `Pembayaran ${voucher.voucherNumber}`,
          referenceType: 'PAYMENT_VOUCHER',
          referenceNumber: voucher.voucherNumber,
          referenceId: voucher.id,
          debit: 0,
          credit: voucher.amount,
          balance: 0,
        });
      });

    // From General Journals (Posted only)
    generalJournals
      .filter(gj => gj.status === 'POSTED' && gj.journalDate >= start && gj.journalDate <= end)
      .forEach(journal => {
        journal.lines.forEach(line => {
          const account = chartOfAccounts.find(a => a.id === line.accountId);
          entries.push({
            id: `gl-journal-${journal.id}-${line.id}`,
            transactionDate: journal.journalDate,
            accountId: line.accountId,
            accountCode: account?.code || '',
            accountName: account?.name || '',
            description: `${journal.description} - ${line.description}`,
            referenceType: 'JOURNAL',
            referenceNumber: journal.journalNumber,
            referenceId: journal.id,
            debit: line.debit,
            credit: line.credit,
            balance: 0,
          });
        });
      });

    // Sort by date and account
    return entries.sort((a, b) => {
      const dateCompare = a.transactionDate.getTime() - b.transactionDate.getTime();
      if (dateCompare !== 0) return dateCompare;
      return a.accountCode.localeCompare(b.accountCode);
    });
  }, [sales, purchases, generalJournals, paymentReceipts, paymentVouchers, startDate, endDate, chartOfAccounts]);

  // Group entries by account
  const ledgerByAccount = useMemo(() => {
    const grouped = new Map<string, GeneralLedgerEntry[]>();
    
    ledgerEntries.forEach(entry => {
      const key = entry.accountCode;
      if (!grouped.has(key)) {
        grouped.set(key, []);
      }
      grouped.get(key)!.push(entry);
    });

    // Calculate running balances for each account
    grouped.forEach((entries, accountCode) => {
      let balance = 0;
      const account = chartOfAccounts.find(a => a.code === accountCode);
      const isDebitAccount = account?.normalBalance === 'DEBIT';

      entries.forEach(entry => {
        if (isDebitAccount) {
          balance += entry.debit - entry.credit;
        } else {
          balance += entry.credit - entry.debit;
        }
        entry.balance = balance;
      });
    });

    return grouped;
  }, [ledgerEntries, chartOfAccounts]);

  // Filter by selected account
  const displayedAccounts: [string, GeneralLedgerEntry[]][] = selectedAccount
    ? [[selectedAccount, ledgerByAccount.get(selectedAccount) || []]]
    : Array.from(ledgerByAccount.entries());

  // Summary totals
  const totalDebit = ledgerEntries.reduce((sum, e) => sum + e.debit, 0);
  const totalCredit = ledgerEntries.reduce((sum, e) => sum + e.credit, 0);
  const accountCount = ledgerByAccount.size;

  return (
    <div className="space-y-6">
      <PageHeader
        title="General Ledger (Buku Besar)"
        description="Complete ledger showing all account transactions and balances"
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-sm text-slate-700 font-medium">Total Entries</div>
          <div className="text-2xl font-bold text-slate-900">{ledgerEntries.length}</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-slate-700 font-medium">Accounts with Activity</div>
          <div className="text-2xl font-bold text-slate-900">{accountCount}</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-slate-700 font-medium">Total Debit</div>
          <div className="text-2xl font-bold text-green-600">{formatCurrency(totalDebit)}</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-slate-700 font-medium">Total Credit</div>
          <div className="text-2xl font-bold text-blue-600">{formatCurrency(totalCredit)}</div>
        </Card>
      </div>

      {/* Filters */}
      <Card className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium mb-1">Start Date</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full border rounded px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">End Date</label>
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="w-full border rounded px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Account</label>
            <select
              value={selectedAccount}
              onChange={(e) => setSelectedAccount(e.target.value)}
              className="w-full border rounded px-3 py-2"
            >
              <option value="">All Accounts</option>
              {chartOfAccounts.map((account) => (
                <option key={account.code} value={account.code}>
                  {account.code} - {account.name}
                </option>
              ))}
            </select>
          </div>
          <div className="flex items-end">
            <Button variant="outline" className="w-full">
              <Download size={16} /> Export PDF
            </Button>
          </div>
        </div>
      </Card>

      {/* Ledger by Account */}
      <div className="space-y-4">
        {displayedAccounts.map(([accountCode, entries]: [string, GeneralLedgerEntry[]]) => {
          const account = chartOfAccounts.find(a => a.code === accountCode);
          const isExpanded = expandedAccount === accountCode;
          const endingBalance = entries[entries.length - 1]?.balance || 0;
          
          return (
            <Card key={accountCode}>
              <div
                className="p-4 bg-slate-50 cursor-pointer hover:bg-slate-100"
                onClick={() => setExpandedAccount(isExpanded ? null : accountCode)}
              >
                <div className="flex justify-between items-center">
                  <div>
                    <div className="font-bold text-lg text-slate-900">
                      {accountCode} - {account?.name || 'Unknown Account'}
                    </div>
                    <div className="text-sm text-slate-600">
                      {entries.length} transaction(s) • {account?.type || 'N/A'}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-slate-600 font-medium">Ending Balance</div>
                    <div className="text-xl font-bold text-slate-900">
                      {formatCurrency(Math.abs(endingBalance))}
                    </div>
                    <div className="text-xs text-slate-500">
                      {account?.normalBalance || 'N/A'} Balance
                    </div>
                  </div>
                </div>
              </div>

              {isExpanded && (
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b bg-slate-100">
                        <th className="text-left p-3 text-slate-900 font-semibold">Date</th>
                        <th className="text-left p-3 text-slate-900 font-semibold">Reference</th>
                        <th className="text-left p-3 text-slate-900 font-semibold">Description</th>
                        <th className="text-right p-3 text-slate-900 font-semibold">Debit</th>
                        <th className="text-right p-3 text-slate-900 font-semibold">Credit</th>
                        <th className="text-right p-3 text-slate-900 font-semibold">Balance</th>
                      </tr>
                    </thead>
                    <tbody>
                      {entries.map((entry) => (
                        <tr key={entry.id} className="border-b hover:bg-slate-50">
                          <td className="p-3 text-slate-700">{entry.transactionDate.toLocaleDateString()}</td>
                          <td className="p-3">
                            <div className="font-medium text-slate-900">{entry.referenceNumber}</div>
                            <div className="text-xs text-slate-600">{entry.referenceType}</div>
                          </td>
                          <td className="p-3 text-slate-700">{entry.description}</td>
                          <td className="p-3 text-right text-slate-900 font-medium">
                            {entry.debit > 0 ? formatCurrency(entry.debit) : '-'}
                          </td>
                          <td className="p-3 text-right text-slate-900 font-medium">
                            {entry.credit > 0 ? formatCurrency(entry.credit) : '-'}
                          </td>
                          <td className="p-3 text-right font-medium text-slate-900">
                            {formatCurrency(Math.abs(entry.balance))}
                          </td>
                        </tr>
                      ))}
                      <tr className="font-bold bg-slate-50">
                        <td colSpan={3} className="p-3 text-right text-slate-900">Total for {accountCode}:</td>
                        <td className="p-3 text-right text-slate-900">
                          {formatCurrency(entries.reduce((sum, e) => sum + e.debit, 0))}
                        </td>
                        <td className="p-3 text-right text-slate-900">{formatCurrency(entries.reduce((sum, e) => sum + e.credit, 0))}
                        </td>
                        <td className="p-3 text-right text-slate-900">
                          {formatCurrency(Math.abs(endingBalance))}
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              )}
            </Card>
          );
        })}
      </div>

      {displayedAccounts.length === 0 && (
        <Card className="p-8 text-center">
          <FileText size={48} className="mx-auto text-slate-400 mb-4" />
          <p className="text-slate-700 font-medium">No ledger entries found for the selected period</p>
        </Card>
      )}
    </div>
  );
}
