import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Search, SlidersHorizontal } from 'lucide-react';
import { formatCurrency, formatDate } from '../utils/formatCurrency';
import { getCategoryById } from '../data/dummyData';
import CategoryBadge from './CategoryBadge';

const FILTERS = [
  { key: 'all',     label: 'Tümü' },
  { key: 'income',  label: 'Gelir' },
  { key: 'expense', label: 'Gider' },
];

export default function TransactionList({ transactions, onDelete }) {
  const [filter, setFilter] = useState('all');
  const [search,  setSearch]  = useState('');

  const sorted = [...transactions].sort((a, b) => b.date.localeCompare(a.date));

  const filtered = sorted.filter((t) => {
    const matchType   = filter === 'all' || t.type === filter;
    const matchSearch = t.description.toLowerCase().includes(search.toLowerCase());
    return matchType && matchSearch;
  });

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card rounded-2xl p-6 flex flex-col h-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-slate-100 font-semibold text-sm">İşlem Geçmişi</h2>
          <p className="text-slate-500 text-xs mt-0.5">{filtered.length} kayıt</p>
        </div>
        <SlidersHorizontal className="w-4 h-4 text-slate-600" />
      </div>

      {/* Controls */}
      <div className="flex flex-col gap-3 mb-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-600" />
          <input
            type="text"
            placeholder="İşlem ara..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-field pl-9 py-2.5 text-sm"
          />
        </div>

        {/* Filter tabs */}
        <div className="flex bg-bg border border-border rounded-xl p-1 gap-1">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`relative flex-1 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                filter === f.key ? 'text-white' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {filter === f.key && (
                <motion.div
                  layoutId="filter-bg"
                  className="absolute inset-0 rounded-lg bg-primary-500/20 border border-primary-500/30"
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.3 }}
                />
              )}
              <span className={`relative ${filter === f.key ? 'text-primary-400' : ''}`}>{f.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* List */}
      <div className="flex-1 overflow-y-auto scrollbar-premium space-y-1 -mx-1 px-1">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-32 gap-3 text-slate-600">
            <Search className="w-8 h-8 opacity-30" />
            <p className="text-sm">İşlem bulunamadı</p>
          </div>
        ) : (
          <AnimatePresence initial={false}>
            {filtered.map((t, i) => {
              const cat = getCategoryById(t.category);
              const isIncome = t.type === 'income';
              return (
                <motion.div
                  key={t.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 10, height: 0, marginBottom: 0 }}
                  transition={{ delay: i * 0.03, duration: 0.25 }}
                  className="group flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-surface2 transition-all duration-150 cursor-default"
                >
                  {/* Icon */}
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-base shrink-0"
                    style={{
                      background: (isIncome ? '#00c896' : '#ff3d5e') + '15',
                      border: `1px solid ${(isIncome ? '#00c896' : '#ff3d5e')}25`,
                    }}
                  >
                    {cat.icon}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-slate-200 font-medium truncate leading-tight">{t.description}</p>
                    <div className="flex items-center gap-1.5 mt-1">
                      <CategoryBadge categoryId={t.category} />
                      <span className="text-slate-600 text-xs">{formatDate(t.date)}</span>
                    </div>
                  </div>

                  {/* Amount */}
                  <div className="text-right shrink-0">
                    <p
                      className="text-sm font-bold tabular-nums"
                      style={{ color: isIncome ? '#00c896' : '#ff3d5e' }}
                    >
                      {isIncome ? '+' : '-'}{formatCurrency(t.amount)}
                    </p>
                  </div>

                  {/* Delete */}
                  <motion.button
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileHover={{ scale: 1.1 }}
                    onClick={() => onDelete(t.id)}
                    className="opacity-0 group-hover:opacity-100 w-7 h-7 rounded-lg flex items-center justify-center text-slate-600 hover:text-expense hover:bg-expense/10 transition-all shrink-0"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </motion.button>
                </motion.div>
              );
            })}
          </AnimatePresence>
        )}
      </div>
    </motion.div>
  );
}
