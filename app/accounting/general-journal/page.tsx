'use client';

import { useState } from 'react';
import { useData } from '@/lib/data-context';
import { PageHeader } from '@/components/page-header';
import { Card } from '@/components/card';
import { Button } from '@/components/button';
import { Badge } from '@/components/badge';
import { Modal } from '@/components/modal';
import { Plus, Edit, Trash2, Eye, CheckCircle, AlertCircle } from 'lucide-react';
import type { GeneralJournal, JournalLine } from '@/types';
import { formatCurrency } from '@/lib/utils';

export default function GeneralJournalPage() {
  const { generalJournals, chartOfAccounts, addGeneralJournal, updateGeneralJournal, deleteGeneralJournal, postGeneralJournal } = useData();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedJournal, setSelectedJournal] = useState<GeneralJournal | null>(null);
  const [filter, setFilter] = useState<'ALL' | 'DRAFT' | 'POSTED'>('ALL');
  
  const [formData, setFormData] = useState({
    journalNumber: '',
    journalDate: new Date().toISOString().split('T')[0],
    description: '',
    accountingPeriod: '',
    lines: [
      { accountId: '', description: '', debit: 0, credit: 0 },
      { accountId: '', description: '', debit: 0, credit: 0 },
    ] as Omit<JournalLine, 'id'>[],
  });

  const filteredJournals = generalJournals.filter(j => 
    filter === 'ALL' || j.status === filter
  );

  const handleAddLine = () => {
    setFormData({
      ...formData,
      lines: [...formData.lines, { accountId: '', description: '', debit: 0, credit: 0 }],
    });
  };

  const handleRemoveLine = (index: number) => {
    if (formData.lines.length <= 2) {
      alert('Minimum 2 lines required for a journal entry');
      return;
    }
    setFormData({
      ...formData,
      lines: formData.lines.filter((_, i) => i !== index),
    });
  };

  const handleLineChange = (index: number, field: string, value: string | number) => {
    const newLines = [...formData.lines];
    if (field === 'accountId') {
      newLines[index] = {
        ...newLines[index],
        accountId: value as string,
      };
    } else {
      newLines[index] = { ...newLines[index], [field]: value };
    }
    setFormData({ ...formData, lines: newLines });
  };

  const calculateTotals = () => {
    const totalDebit = formData.lines.reduce((sum, line) => sum + (Number(line.debit) || 0), 0);
    const totalCredit = formData.lines.reduce((sum, line) => sum + (Number(line.credit) || 0), 0);
    const difference = totalDebit - totalCredit;
    return { totalDebit, totalCredit, difference, isBalanced: Math.abs(difference) < 0.01 };
  };

  const handleSubmit = (status: 'DRAFT' | 'POSTED') => {
    const { totalDebit, totalCredit, isBalanced } = calculateTotals();
    
    if (!formData.journalNumber || !formData.description) {
      alert('Please fill in all required fields');
      return;
    }

    if (!isBalanced) {
      alert(`Journal is not balanced! Debit: ${formatCurrency(totalDebit)}, Credit: ${formatCurrency(totalCredit)}`);
      return;
    }

    const hasEmptyLines = formData.lines.some(line => 
      !line.accountId || (!line.debit && !line.credit)
    );
    if (hasEmptyLines) {
      alert('All lines must have an account and either debit or credit amount');
      return;
    }

    const linesWithIds: JournalLine[] = formData.lines.map((line, idx) => ({
      ...line,
      id: `jl-${Date.now()}-${idx}`,
    }));

    const journalDateObj = new Date(formData.journalDate);
    const accountingPeriod = `${journalDateObj.getFullYear()}-${String(journalDateObj.getMonth() + 1).padStart(2, '0')}`;

    const newJournal: GeneralJournal = {
      id: selectedJournal ? selectedJournal.id : `gj-${Date.now()}`,
      journalNumber: formData.journalNumber,
      journalDate: journalDateObj,
      accountingPeriod,
      description: formData.description,
      lines: linesWithIds,
      totalDebit,
      totalCredit,
      status,
      createdBy: 'current-user',
      createdAt: selectedJournal ? selectedJournal.createdAt : new Date(),
      updatedAt: new Date(),
      ...(status === 'POSTED' && {
        postedBy: 'current-user',
        postedAt: new Date(),
      }),
    };

    if (selectedJournal) {
      updateGeneralJournal(selectedJournal.id, newJournal);
    } else {
      addGeneralJournal(newJournal);
    }

    setIsModalOpen(false);
    resetForm();
  };

  const resetForm = () => {
    setFormData({
      journalNumber: '',
      journalDate: new Date().toISOString().split('T')[0],
      description: '',
      accountingPeriod: '',
      lines: [
        { accountId: '', description: '', debit: 0, credit: 0 },
        { accountId: '', description: '', debit: 0, credit: 0 },
      ],
    });
    setSelectedJournal(null);
  };

  const handleEdit = (journal: GeneralJournal) => {
    if (journal.status === 'POSTED') {
      alert('Cannot edit posted journals. Create a reversing entry instead.');
      return;
    }
    setSelectedJournal(journal);
    setFormData({
      journalNumber: journal.journalNumber,
      journalDate: journal.journalDate.toISOString().split('T')[0],
      description: journal.description,
      accountingPeriod: journal.accountingPeriod,
      lines: journal.lines.map(({ id, ...line }) => line),
    });
    setIsModalOpen(true);
  };

  const handleDelete = (id: string) => {
    const journal = generalJournals.find(j => j.id === id);
    if (journal?.status === 'POSTED') {
      alert('Cannot delete posted journals. Create a reversing entry instead.');
      return;
    }
    if (confirm('Are you sure you want to delete this journal entry?')) {
      deleteGeneralJournal(id);
    }
  };

  const handlePost = (id: string) => {
    if (confirm('Are you sure you want to post this journal? This action cannot be undone.')) {
      postGeneralJournal(id);
    }
  };

  const handleViewDetail = (journal: GeneralJournal) => {
    setSelectedJournal(journal);
    setDetailModalOpen(true);
  };

  const { totalDebit, totalCredit, difference, isBalanced } = calculateTotals();

  // Summary statistics
  const draftCount = generalJournals.filter(j => j.status === 'DRAFT').length;
  const postedCount = generalJournals.filter(j => j.status === 'POSTED').length;
  const totalDebitAmount = generalJournals
    .filter(j => j.status === 'POSTED')
    .reduce((sum, j) => sum + j.totalDebit, 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title="General Journal (Jurnal Umum)"
        description="Manual journal entries for adjustments, accruals, and corrections"
      />

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-4">
          <div className="text-sm text-slate-700 font-medium">Total Journals</div>
          <div className="text-2xl font-bold text-slate-900">{generalJournals.length}</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-slate-700 font-medium">Draft</div>
          <div className="text-2xl font-bold text-yellow-600">{draftCount}</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-slate-700 font-medium">Posted</div>
          <div className="text-2xl font-bold text-green-600">{postedCount}</div>
        </Card>
        <Card className="p-4">
          <div className="text-sm text-slate-700 font-medium">Total Posted Amount</div>
          <div className="text-2xl font-bold text-slate-900">{formatCurrency(totalDebitAmount)}</div>
        </Card>
      </div>

      {/* Action Bar */}
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          <Button
            variant={filter === 'ALL' ? 'primary' : 'outline'}
            onClick={() => setFilter('ALL')}
          >
            All
          </Button>
          <Button
            variant={filter === 'DRAFT' ? 'primary' : 'outline'}
            onClick={() => setFilter('DRAFT')}
          >
            Draft
          </Button>
          <Button
            variant={filter === 'POSTED' ? 'primary' : 'outline'}
            onClick={() => setFilter('POSTED')}
          >
            Posted
          </Button>
        </div>
        <Button onClick={() => setIsModalOpen(true)}>
          <Plus size={16} /> New Journal Entry
        </Button>
      </div>

      {/* Journals Table */}
      <Card>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-slate-50">
                <th className="text-left p-3 text-slate-900 font-semibold">Journal #</th>
                <th className="text-left p-3 text-slate-900 font-semibold">Date</th>
                <th className="text-left p-3 text-slate-900 font-semibold">Description</th>
                <th className="text-right p-3 text-slate-900 font-semibold">Total Debit</th>
                <th className="text-right p-3 text-slate-900 font-semibold">Total Credit</th>
                <th className="text-center p-3 text-slate-900 font-semibold">Lines</th>
                <th className="text-center p-3 text-slate-900 font-semibold">Status</th>
                <th className="text-center p-3 text-slate-900 font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredJournals.map((journal) => (
                <tr key={journal.id} className="border-b hover:bg-slate-50">
                  <td className="p-3 font-medium text-slate-900">{journal.journalNumber}</td>
                  <td className="p-3 text-slate-700">{journal.journalDate.toLocaleDateString()}</td>
                  <td className="p-3 text-slate-700">{journal.description}</td>
                  <td className="p-3 text-right text-slate-900 font-medium">{formatCurrency(journal.totalDebit)}</td>
                  <td className="p-3 text-right text-slate-900 font-medium">{formatCurrency(journal.totalCredit)}</td>
                  <td className="p-3 text-center text-slate-700">{journal.lines.length}</td>
                  <td className="p-3 text-center">
                    <Badge color={journal.status === 'POSTED' ? 'green' : 'yellow'}>
                      {journal.status}
                    </Badge>
                  </td>
                  <td className="p-3">
                    <div className="flex justify-center gap-2">
                      <button
                        onClick={() => handleViewDetail(journal)}
                        className="text-blue-600 hover:text-blue-800"
                        title="View Details"
                      >
                        <Eye size={16} />
                      </button>
                      {journal.status === 'DRAFT' && (
                        <>
                          <button
                            onClick={() => handleEdit(journal)}
                            className="text-yellow-600 hover:text-yellow-800"
                            title="Edit"
                          >
                            <Edit size={16} />
                          </button>
                          <button
                            onClick={() => handlePost(journal.id)}
                            className="text-green-600 hover:text-green-800"
                            title="Post Journal"
                          >
                            <CheckCircle size={16} />
                          </button>
                          <button
                            onClick={() => handleDelete(journal.id)}
                            className="text-red-600 hover:text-red-800"
                            title="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Create/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          resetForm();
        }}
        title={selectedJournal ? 'Edit Journal Entry' : 'New Journal Entry'}
      >
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleSubmit('DRAFT'); }}>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Journal Number *</label>
              <input
                type="text"
                value={formData.journalNumber}
                onChange={(e) => setFormData({ ...formData, journalNumber: e.target.value })}
                className="w-full border rounded px-3 py-2"
                placeholder="JV-001"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1">Date *</label>
              <input
                type="date"
                value={formData.journalDate}
                onChange={(e) => setFormData({ ...formData, journalDate: e.target.value })}
                className="w-full border rounded px-3 py-2"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Description *</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full border rounded px-3 py-2"
              rows={2}
              placeholder="Journal entry description"
              required
            />
          </div>

          <div className="border-t pt-4">
            <div className="flex justify-between items-center mb-3">
              <h3 className="font-semibold">Journal Lines</h3>
              <Button type="button" variant="outline" size="sm" onClick={handleAddLine}>
                <Plus size={14} /> Add Line
              </Button>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {formData.lines.map((line, index) => (
                <div key={index} className="border rounded p-3 space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="text-sm font-medium">Line {index + 1}</span>
                    {formData.lines.length > 2 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveLine(index)}
                        className="text-red-600 hover:text-red-800"
                      >
                        <Trash2 size={14} />
                      </button>
                    )}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs mb-1">Account *</label>
                      <select
                        value={line.accountId}
                        onChange={(e) => handleLineChange(index, 'accountId', e.target.value)}
                        className="w-full border rounded px-2 py-1 text-sm"
                        required
                      >
                        <option value="">Select Account</option>
                        {chartOfAccounts.map((account) => (
                          <option key={account.id} value={account.id}>
                            {account.code} - {account.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs mb-1">Description</label>
                      <input
                        type="text"
                        value={line.description}
                        onChange={(e) => handleLineChange(index, 'description', e.target.value)}
                        className="w-full border rounded px-2 py-1 text-sm"
                        placeholder="Line description"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-xs mb-1">Debit</label>
                      <input
                        type="number"
                        value={line.debit || ''}
                        onChange={(e) => handleLineChange(index, 'debit', parseFloat(e.target.value) || 0)}
                        className="w-full border rounded px-2 py-1 text-sm"
                        min="0"
                        step="0.01"
                      />
                    </div>
                    <div>
                      <label className="block text-xs mb-1">Credit</label>
                      <input
                        type="number"
                        value={line.credit || ''}
                        onChange={(e) => handleLineChange(index, 'credit', parseFloat(e.target.value) || 0)}
                        className="w-full border rounded px-2 py-1 text-sm"
                        min="0"
                        step="0.01"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Balance Summary */}
          <div className="border-t pt-4">
            <div className="flex justify-between items-center">
              <div className="space-y-1">
                <div className="flex gap-4">
                  <span className="text-sm">Total Debit: <strong>{formatCurrency(totalDebit)}</strong></span>
                  <span className="text-sm">Total Credit: <strong>{formatCurrency(totalCredit)}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  {isBalanced ? (
                    <>
                      <CheckCircle size={16} className="text-green-600" />
                      <span className="text-sm text-green-600 font-medium">Balanced ✓</span>
                    </>
                  ) : (
                    <>
                      <AlertCircle size={16} className="text-red-600" />
                      <span className="text-sm text-red-600 font-medium">
                        Out of Balance: {formatCurrency(Math.abs(difference))}
                      </span>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4 border-t">
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setIsModalOpen(false);
                resetForm();
              }}
            >
              Cancel
            </Button>
            <Button type="submit" variant="outline">
              Save as Draft
            </Button>
            <Button
              type="button"
              onClick={() => handleSubmit('POSTED')}
              disabled={!isBalanced}
            >
              Post Journal
            </Button>
          </div>
        </form>
      </Modal>

      {/* Detail Modal */}
      <Modal
        isOpen={detailModalOpen}
        onClose={() => {
          setDetailModalOpen(false);
          setSelectedJournal(null);
        }}
        title="Journal Entry Details"
      >
        {selectedJournal && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-sm text-slate-600 font-medium">Journal Number</div>
                <div className="font-medium text-slate-900">{selectedJournal.journalNumber}</div>
              </div>
              <div>
                <div className="text-sm text-slate-600 font-medium">Date</div>
                <div className="font-medium text-slate-900">{selectedJournal.journalDate.toLocaleDateString()}</div>
              </div>
              <div>
                <div className="text-sm text-slate-600 font-medium">Status</div>
                <Badge color={selectedJournal.status === 'POSTED' ? 'green' : 'yellow'}>
                  {selectedJournal.status}
                </Badge>
              </div>
              <div>
                <div className="text-sm text-slate-600 font-medium">Created By</div>
                <div className="font-medium text-slate-900">{selectedJournal.createdBy}</div>
              </div>
            </div>

            <div>
              <div className="text-sm text-slate-600 font-medium">Description</div>
              <div className="font-medium text-slate-900">{selectedJournal.description}</div>
            </div>

            <div className="border-t pt-4">
              <h4 className="font-semibold mb-3 text-slate-900">Journal Lines</h4>
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b bg-slate-50">
                    <th className="text-left p-2 text-slate-900 font-semibold">Account</th>
                    <th className="text-left p-2 text-slate-900 font-semibold">Description</th>
                    <th className="text-right p-2 text-slate-900 font-semibold">Debit</th>
                    <th className="text-right p-2 text-slate-900 font-semibold">Credit</th>
                  </tr>
                </thead>
                <tbody>
                  {selectedJournal.lines.map((line) => {
                    const account = chartOfAccounts.find(a => a.id === line.accountId);
                    return (
                    <tr key={line.id} className="border-b">
                      <td className="p-2">
                        <div className="font-medium text-slate-900">{account?.code}</div>
                        <div className="text-xs text-slate-600">{account?.name}</div>
                      </td>
                      <td className="p-2 text-slate-700">{line.description}</td>
                      <td className="p-2 text-right text-slate-900 font-medium">
                        {line.debit > 0 ? formatCurrency(line.debit) : '-'}
                      </td>
                      <td className="p-2 text-right text-slate-900 font-medium">
                        {line.credit > 0 ? formatCurrency(line.credit) : '-'}
                      </td>
                    </tr>
                  );
                  })}
                  <tr className="font-bold bg-slate-50">
                    <td colSpan={2} className="p-2 text-right text-slate-900">Total:</td>
                    <td className="p-2 text-right text-slate-900">{formatCurrency(selectedJournal.totalDebit)}</td>
                    <td className="p-2 text-right text-slate-900">{formatCurrency(selectedJournal.totalCredit)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            {selectedJournal.status === 'POSTED' && (
              <div className="border-t pt-4 text-sm text-slate-700">
                <div><span className="font-medium">Posted by:</span> {selectedJournal.postedBy}</div>
                <div><span className="font-medium">Posted at:</span> {selectedJournal.postedAt?.toLocaleString()}</div>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
}
