import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, DollarSign, Tag, AlignLeft, Calendar, Check } from 'lucide-react';
import { CATEGORIES } from '../data/dummyData';

const today = () => new Date().toISOString().split('T')[0];
const EMPTY = { type: 'expense', category: '', amount: '', description: '', date: today() };

function FieldWrapper({ label, icon: Icon, error, children }) {
  return (
    <div>
      <label className="flex items-center gap-1.5 text-xs font-medium text-slate-400 mb-2">
        <Icon className="w-3.5 h-3.5" />
        {label}
      </label>
      {children}
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            className="text-xs mt-1.5 font-medium"
            style={{ color: '#ff3d5e' }}
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function TransactionForm({ onAdd, onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  const categories = CATEGORIES[form.type];

  const set = (field, value) =>
    setForm((prev) => ({
      ...prev,
      [field]: value,
      ...(field === 'type' ? { category: '' } : {}),
    }));

  const validate = () => {
    const e = {};
    if (!form.category)                       e.category    = 'Kategori seçin';
    if (!form.amount || Number(form.amount) <= 0) e.amount  = 'Geçerli tutar girin';
    if (!form.description.trim())             e.description = 'Açıklama girin';
    if (!form.date)                           e.date        = 'Tarih seçin';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    onAdd({ ...form, amount: Number(form.amount) });
    onClose();
  };

  const isExpense = form.type === 'expense';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
      >
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 bg-black/70 backdrop-blur-md"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ type: 'spring', bounce: 0.2, duration: 0.4 }}
          className="relative glass-card rounded-2xl w-full max-w-md shadow-2xl overflow-hidden"
          style={{ boxShadow: '0 25px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.04)' }}
        >
          {/* Top accent line */}
          <div
            className="absolute top-0 left-0 right-0 h-px"
            style={{
              background: isExpense
                ? 'linear-gradient(90deg, transparent, #ff3d5e88, transparent)'
                : 'linear-gradient(90deg, transparent, #00c89688, transparent)',
            }}
          />

          <div className="p-6">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-slate-100 font-semibold text-base">Yeni İşlem Ekle</h2>
                <p className="text-slate-500 text-xs mt-0.5">Gelir veya gider kaydı oluşturun</p>
              </div>
              <button
                onClick={onClose}
                className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-500 hover:text-slate-200 hover:bg-surface2 transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Tür toggle */}
              <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-bg border border-border">
                {[
                  { key: 'expense', label: 'Gider', color: '#ff3d5e', emoji: '💸' },
                  { key: 'income',  label: 'Gelir', color: '#00c896', emoji: '💰' },
                ].map((t) => (
                  <button
                    key={t.key}
                    type="button"
                    onClick={() => set('type', t.key)}
                    className={`relative py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                      form.type === t.key ? 'text-white' : 'text-slate-500 hover:text-slate-300'
                    }`}
                    style={form.type === t.key ? {
                      background: `linear-gradient(135deg, ${t.color}22, ${t.color}11)`,
                      border: `1px solid ${t.color}44`,
                      boxShadow: `0 0 16px ${t.color}22`,
                      color: t.color,
                    } : {}}
                  >
                    {t.emoji} {t.label}
                  </button>
                ))}
              </div>

              {/* Kategori */}
              <FieldWrapper label="Kategori" icon={Tag} error={errors.category}>
                <select
                  value={form.category}
                  onChange={(e) => set('category', e.target.value)}
                  className="input-field"
                  style={errors.category ? { borderColor: '#ff3d5e' } : {}}
                >
                  <option value="">Kategori seçin...</option>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.icon} {c.label}</option>
                  ))}
                </select>
              </FieldWrapper>

              {/* Tutar */}
              <FieldWrapper label="Tutar (₺)" icon={DollarSign} error={errors.amount}>
                <div className="relative">
                  <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500 text-sm font-medium">₺</span>
                  <input
                    type="number"
                    min="1"
                    value={form.amount}
                    onChange={(e) => set('amount', e.target.value)}
                    placeholder="0"
                    className="input-field pl-8"
                    style={errors.amount ? { borderColor: '#ff3d5e' } : {}}
                  />
                </div>
              </FieldWrapper>

              {/* Açıklama */}
              <FieldWrapper label="Açıklama" icon={AlignLeft} error={errors.description}>
                <input
                  type="text"
                  value={form.description}
                  onChange={(e) => set('description', e.target.value)}
                  placeholder="İşlem açıklaması..."
                  className="input-field"
                  style={errors.description ? { borderColor: '#ff3d5e' } : {}}
                />
              </FieldWrapper>

              {/* Tarih */}
              <FieldWrapper label="Tarih" icon={Calendar} error={errors.date}>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => set('date', e.target.value)}
                  className="input-field"
                  style={errors.date ? { borderColor: '#ff3d5e' } : {}}
                />
              </FieldWrapper>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-3 rounded-xl text-sm font-semibold text-white flex items-center justify-center gap-2 transition-all duration-200 mt-2"
                style={{
                  background: isExpense
                    ? 'linear-gradient(135deg, #ff3d5e, #ff6b35)'
                    : 'linear-gradient(135deg, #00c896, #00a878)',
                  boxShadow: isExpense
                    ? '0 4px 16px rgba(255,61,94,0.35)'
                    : '0 4px 16px rgba(0,200,150,0.35)',
                }}
              >
                <Check className="w-4 h-4" />
                İşlemi Kaydet
              </button>
            </form>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
