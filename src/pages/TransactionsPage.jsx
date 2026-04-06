import React, { useState } from 'react';
import Filters from '../components/transactions/Filters';
import TransactionTable from '../components/transactions/TransactionTable';
import TransactionModal from '../components/transactions/TransactionModal';
import { useUIStore } from '../state/useUIStore';
import { useSummaryStats } from '../hooks/useSummaryStats';
import { useTransactionStore } from '../state/useTransactionStore';
import { Plus, Download } from 'lucide-react';
import { exportAsCSV, exportAsJSON } from '../api/transactionsApi';

export default function TransactionsPage() {
  const role = useUIStore((s) => s.role);
  const isAdmin = role === 'admin';
  const [modalOpen, setModalOpen] = useState(false);
  const [editTx, setEditTx] = useState(null);
  const [showExport, setShowExport] = useState(false);
  const transactions = useTransactionStore((s) => s.transactions);
  const { transactionCount } = useSummaryStats();

  const handleEdit = (tx) => { setEditTx(tx); setModalOpen(true); };
  const handleClose = () => { setModalOpen(false); setEditTx(null); };

  const downloadFile = (content, filename) => {
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      {/* Header row */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold text-gray-900 dark:text-white">Transactions</h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            {transactionCount} total record{transactionCount !== 1 ? 's' : ''}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {/* Export dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowExport((v) => !v)}
              className="btn-secondary flex items-center gap-1.5"
            >
              <Download size={14} />
              Export
            </button>
            {showExport && (
              <div className="absolute right-0 mt-1 w-36 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl shadow-lg py-1 z-10 animate-fade-in">
                <button
                  onClick={() => { downloadFile(exportAsCSV(transactions), 'transactions.csv'); setShowExport(false); }}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Export as CSV
                </button>
                <button
                  onClick={() => { downloadFile(exportAsJSON(transactions), 'transactions.json'); setShowExport(false); }}
                  className="w-full text-left px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800"
                >
                  Export as JSON
                </button>
              </div>
            )}
          </div>

          {/* Add button - admin only */}
          {isAdmin && (
            <button
              onClick={() => { setEditTx(null); setModalOpen(true); }}
              className="btn-primary flex items-center gap-1.5"
            >
              <Plus size={16} />
              Add Transaction
            </button>
          )}
        </div>
      </div>

      {/* Filters */}
      <Filters />

      {/* Table */}
      <TransactionTable isAdmin={isAdmin} onEdit={handleEdit} />

      {/* Modal */}
      <TransactionModal
        isOpen={modalOpen}
        onClose={handleClose}
        editTransaction={editTx}
      />
    </div>
  );
}
