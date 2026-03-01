import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
} from 'recharts';
import { formatCurrency } from '../utils/formatCurrency';

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null;
  const { name, value, payload: p } = payload[0];
  const total = p.total;
  const pct = total > 0 ? ((value / total) * 100).toFixed(1) : 0;
  return (
    <div className="glass-card rounded-xl px-4 py-3 shadow-2xl border border-white/5">
      <p className="text-sm font-semibold text-slate-100 mb-1">{p.icon} {name}</p>
      <p className="text-base font-bold" style={{ color: p.color }}>{formatCurrency(value)}</p>
      <p className="text-xs text-slate-500 mt-0.5">Toplam içinden %{pct}</p>
    </div>
  );
};

const RADIAN = Math.PI / 180;
const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent }) => {
  if (percent < 0.06) return null;
  const r = innerRadius + (outerRadius - innerRadius) * 0.5;
  const x = cx + r * Math.cos(-midAngle * RADIAN);
  const y = cy + r * Math.sin(-midAngle * RADIAN);
  return (
    <text x={x} y={y} fill="white" textAnchor="middle" dominantBaseline="central"
      fontSize={11} fontWeight={600} opacity={0.9}>
      {(percent * 100).toFixed(0)}%
    </text>
  );
};

function CenterLabel({ total, label }) {
  return (
    <g>
      <text x="50%" y="46%" textAnchor="middle" dominantBaseline="middle"
        fill="#94a3b8" fontSize={11} letterSpacing="0.05em" fontWeight={500}>
        {label.toUpperCase()}
      </text>
      <text x="50%" y="58%" textAnchor="middle" dominantBaseline="middle"
        fill="#dde4f0" fontSize={15} fontWeight={700}>
        {new Intl.NumberFormat('tr-TR', { style: 'currency', currency: 'TRY',
          minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(total)}
      </text>
    </g>
  );
}

export default function PieChartPanel({ pieDataExpense, pieDataIncome }) {
  const [tab, setTab] = useState('expense');
  const rawData = tab === 'expense' ? pieDataExpense : pieDataIncome;
  const total = rawData.reduce((s, d) => s + d.value, 0);
  const data = rawData.map((d) => ({ ...d, total }));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="glass-card rounded-2xl p-6 flex flex-col h-full"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-slate-100 font-semibold text-sm">Harcama Dağılımı</h2>
          <p className="text-slate-500 text-xs mt-0.5">Kategori bazlı analiz</p>
        </div>
        <div className="flex bg-bg rounded-xl p-1 gap-1 border border-border">
          {[
            { key: 'expense', label: 'Gider', color: '#ff3d5e' },
            { key: 'income',  label: 'Gelir', color: '#00c896' },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`relative px-4 py-1.5 rounded-lg text-xs font-medium transition-all duration-200 ${
                tab === t.key ? 'text-white' : 'text-slate-500 hover:text-slate-300'
              }`}
            >
              {tab === t.key && (
                <motion.div
                  layoutId="tab-bg"
                  className="absolute inset-0 rounded-lg"
                  style={{ background: t.color + '22', border: `1px solid ${t.color}44` }}
                  transition={{ type: 'spring', bounce: 0.2, duration: 0.3 }}
                />
              )}
              <span className="relative" style={tab === t.key ? { color: t.color } : {}}>
                {t.label}
              </span>
            </button>
          ))}
        </div>
      </div>

      {data.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-3 text-slate-600">
          <div className="w-16 h-16 rounded-2xl border border-border flex items-center justify-center text-2xl">
            📊
          </div>
          <p className="text-sm">Henüz işlem yok</p>
        </div>
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.2 }}
          >
            {/* Pie */}
            <div className="h-52">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data}
                    cx="50%" cy="50%"
                    innerRadius={62} outerRadius={96}
                    paddingAngle={2}
                    dataKey="value"
                    labelLine={false}
                    label={renderCustomLabel}
                    isAnimationActive
                    animationBegin={0}
                    animationDuration={600}
                    animationEasing="ease-out"
                  >
                    {data.map((entry) => (
                      <Cell key={entry.name} fill={entry.color}
                        stroke="transparent"
                        style={{ filter: `drop-shadow(0 0 6px ${entry.color}55)` }}
                      />
                    ))}
                    <CenterLabel total={total} label={tab === 'expense' ? 'Gider' : 'Gelir'} />
                  </Pie>
                  <Tooltip content={<CustomTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Legend */}
            <div className="mt-4 space-y-2">
              {data.map((d) => {
                const pct = total > 0 ? ((d.value / total) * 100).toFixed(1) : 0;
                return (
                  <div key={d.name} className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full shrink-0" style={{ background: d.color, boxShadow: `0 0 6px ${d.color}88` }} />
                    <span className="text-slate-400 text-xs flex-1 truncate">{d.icon} {d.name}</span>
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1 rounded-full bg-border overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${pct}%` }}
                          transition={{ duration: 0.5, delay: 0.1 }}
                          className="h-full rounded-full"
                          style={{ background: d.color }}
                        />
                      </div>
                      <span className="text-slate-300 text-xs font-medium w-14 text-right tabular-nums">
                        {formatCurrency(d.value)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      )}
    </motion.div>
  );
}
