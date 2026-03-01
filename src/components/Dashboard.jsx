import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, TrendingUp, Sparkles } from 'lucide-react';
import { useTransactions } from '../hooks/useTransactions';
import SummaryCards from './SummaryCards';
import PieChartPanel from './PieChartPanel';
import TransactionList from './TransactionList';
import TransactionForm from './TransactionForm';

export default function Dashboard() {
  const {
    transactions, addTransaction, deleteTransaction,
    summary, pieDataExpense, pieDataIncome,
  } = useTransactions();
  const [showForm, setShowForm] = useState(false);

  return (
    <div className="min-h-screen bg-bg relative overflow-x-hidden">
      {/* Ambient background glows */}
      <div className="fixed top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)', filter: 'blur(40px)' }} />
      <div className="fixed bottom-1/4 right-1/4 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(circle, rgba(0,200,150,0.04) 0%, transparent 70%)', filter: 'blur(40px)' }} />

      {/* Header */}
      <header
        className="sticky top-0 z-40 border-b"
        style={{
          background: 'rgba(6,11,24,0.85)',
          backdropFilter: 'blur(24px)',
          WebkitBackdropFilter: 'blur(24px)',
          borderColor: '#1a2d4a',
        }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
              style={{
                background: 'linear-gradient(135deg, rgba(99,102,241,0.2), rgba(139,92,246,0.15))',
                border: '1px solid rgba(99,102,241,0.3)',
                boxShadow: '0 0 20px rgba(99,102,241,0.15)',
              }}
            >
              💰
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold gradient-text">Finans Takip</h1>
                <div
                  className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium"
                  style={{ background: 'rgba(99,102,241,0.15)', color: '#818cf8', border: '1px solid rgba(99,102,241,0.25)' }}
                >
                  <Sparkles className="w-2.5 h-2.5" />
                  Pro
                </div>
              </div>
              <p className="text-slate-600 text-xs">Kişisel bütçe yönetimi</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Stats pill */}
            <div
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs"
              style={{ background: '#0c1628', border: '1px solid #1a2d4a' }}
            >
              <TrendingUp className="w-3 h-3 text-income" />
              <span className="text-slate-400">{transactions.length} işlem</span>
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowForm(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-white transition-all"
              style={{
                background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
                boxShadow: '0 4px 16px rgba(99,102,241,0.35)',
              }}
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">Yeni İşlem</span>
              <span className="sm:hidden">Ekle</span>
            </motion.button>
          </div>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 space-y-5">
        {/* Summary cards */}
        <SummaryCards summary={summary} />

        {/* Divider */}
        <div className="flex items-center gap-3">
          <div className="flex-1 h-px bg-border" />
          <span className="text-slate-600 text-xs uppercase tracking-wider font-medium">Analiz & İşlemler</span>
          <div className="flex-1 h-px bg-border" />
        </div>

        {/* Chart + List */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5" style={{ minHeight: '480px' }}>
          <PieChartPanel pieDataExpense={pieDataExpense} pieDataIncome={pieDataIncome} />
          <TransactionList transactions={transactions} onDelete={deleteTransaction} />
        </div>

        {/* Footer */}
        <p className="text-center text-slate-700 text-xs pb-2">
          Veriler cihazınızda yerel olarak saklanmaktadır
        </p>
      </main>

      {/* Form Modal */}
      <AnimatePresence>
        {showForm && (
          <TransactionForm onAdd={addTransaction} onClose={() => setShowForm(false)} />
        )}
      </AnimatePresence>
    </div>
  );
}
