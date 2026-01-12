import { GeneralJournal, JournalLine } from '@/types';

export const journalLines: JournalLine[] = [
  // JNL-001 lines - Depreciation Entry
  {
    id: 'jl-001',
    accountId: 'coa-001', // Using existing COA ID
    description: 'Monthly depreciation for office equipment',
    debit: 5000000,
    credit: 0,
  },
  {
    id: 'jl-002',
    accountId: 'coa-002', // Using existing COA ID
    description: 'Monthly depreciation for office equipment',
    debit: 0,
    credit: 5000000,
  },
  // JNL-002 lines - Owner's Capital Investment
  {
    id: 'jl-003',
    accountId: 'coa-001', // Cash/Bank
    description: 'Additional capital investment from owner',
    debit: 100000000,
    credit: 0,
  },
  {
    id: 'jl-004',
    accountId: 'coa-003', // Owner's Capital
    description: 'Additional capital investment from owner',
    debit: 0,
    credit: 100000000,
  },
  // JNL-003 lines - Prepaid Rent Adjustment
  {
    id: 'jl-005',
    accountId: 'coa-001', // Rent Expense
    description: 'Monthly rent expense recognition',
    debit: 15000000,
    credit: 0,
  },
  {
    id: 'jl-006',
    accountId: 'coa-002', // Prepaid Rent (Asset)
    description: 'Monthly rent expense recognition',
    debit: 0,
    credit: 15000000,
  },
  // JNL-004 lines - Accrued Salary
  {
    id: 'jl-007',
    accountId: 'coa-001', // Salary Expense
    description: 'Accrued salary for December 2025',
    debit: 25000000,
    credit: 0,
  },
  {
    id: 'jl-008',
    accountId: 'coa-003', // Accrued Salary Payable (Liability)
    description: 'Accrued salary for December 2025',
    debit: 0,
    credit: 25000000,
  },
  // JNL-005 lines - Bad Debt Write-off
  {
    id: 'jl-009',
    accountId: 'coa-002', // Bad Debt Expense
    description: 'Write-off uncollectible receivable',
    debit: 10000000,
    credit: 0,
  },
  {
    id: 'jl-010',
    accountId: 'coa-001', // Accounts Receivable
    description: 'Write-off uncollectible receivable',
    debit: 0,
    credit: 10000000,
  },
];

export const generalJournals: GeneralJournal[] = [
  {
    id: 'jnl-001',
    journalNumber: 'JNL/202512/0001',
    journalDate: new Date('2025-12-31'),
    accountingPeriod: '2025-12',
    description: 'Monthly depreciation expense for office equipment',
    lines: [journalLines[0], journalLines[1]],
    totalDebit: 5000000,
    totalCredit: 5000000,
    status: 'POSTED',
    postedBy: 'admin-001',
    postedAt: new Date('2025-12-31T16:00:00'),
    createdBy: 'user-accounting',
    createdAt: new Date('2025-12-31T15:00:00'),
    updatedBy: 'user-accounting',
    updatedAt: new Date('2025-12-31T15:30:00'),
    notes: 'Standard monthly depreciation entry',
  },
  {
    id: 'jnl-002',
    journalNumber: 'JNL/202601/0001',
    journalDate: new Date('2026-01-05'),
    accountingPeriod: '2026-01',
    description: 'Additional capital investment from owner',
    lines: [journalLines[2], journalLines[3]],
    totalDebit: 100000000,
    totalCredit: 100000000,
    status: 'POSTED',
    postedBy: 'admin-001',
    postedAt: new Date('2026-01-05T14:00:00'),
    createdBy: 'admin-001',
    createdAt: new Date('2026-01-05T13:00:00'),
    updatedBy: 'admin-001',
    updatedAt: new Date('2026-01-05T13:30:00'),
    notes: 'Capital injection for business expansion',
  },
  {
    id: 'jnl-003',
    journalNumber: 'JNL/202601/0002',
    journalDate: new Date('2026-01-10'),
    accountingPeriod: '2026-01',
    description: 'Monthly rent expense adjustment',
    lines: [journalLines[4], journalLines[5]],
    totalDebit: 15000000,
    totalCredit: 15000000,
    status: 'POSTED',
    postedBy: 'user-accounting',
    postedAt: new Date('2026-01-10T17:00:00'),
    createdBy: 'user-accounting',
    createdAt: new Date('2026-01-10T16:30:00'),
    updatedBy: 'user-accounting',
    updatedAt: new Date('2026-01-10T16:45:00'),
    notes: 'Prepaid rent amortization for January',
  },
  {
    id: 'jnl-004',
    journalNumber: 'JNL/202601/0003',
    journalDate: new Date('2026-01-11'),
    accountingPeriod: '2026-01',
    description: 'Accrued salary expense for December 2025',
    lines: [journalLines[6], journalLines[7]],
    totalDebit: 25000000,
    totalCredit: 25000000,
    status: 'DRAFT',
    createdBy: 'user-accounting',
    createdAt: new Date('2026-01-11T09:00:00'),
    updatedBy: 'user-accounting',
    updatedAt: new Date('2026-01-11T09:15:00'),
    notes: 'Pending approval - year-end adjustment',
  },
  {
    id: 'jnl-005',
    journalNumber: 'JNL/202601/0004',
    journalDate: new Date('2026-01-12'),
    accountingPeriod: '2026-01',
    description: 'Write-off bad debt',
    lines: [journalLines[8], journalLines[9]],
    totalDebit: 10000000,
    totalCredit: 10000000,
    status: 'DRAFT',
    createdBy: 'admin-001',
    createdAt: new Date('2026-01-12T10:00:00'),
    updatedBy: 'admin-001',
    updatedAt: new Date('2026-01-12T10:00:00'),
    notes: 'Uncollectible receivable from client XYZ',
  },
];
