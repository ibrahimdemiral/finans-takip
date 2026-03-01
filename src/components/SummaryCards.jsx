import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, TrendingDown, Wallet, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { formatCurrency } from '../utils/formatCurrency';

function useCountUp(target, duration = 800) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const start = performance.now();
    const startVal = 0;
    const update = (now) => {
      const elapsed = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      const current = Math.round(startVal + (target - startVal) * eased);
      el.textContent = new Intl.NumberFormat('tr-TR', {
        style: 'currency', currency: 'TRY',
        minimumFractionDigits: 0, maximumFractionDigits: 0,
      }).format(current);
      if (elapsed < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
  }, [target, duration]);
  return ref;
}

function StatCard({ label, amount, icon: Icon, type, subtext, delay = 0 }) {
  const countRef = useCountUp(Math.abs(amount));

  const config = {
    income:  { grad: 'from-emerald-500/10 to-transparent', ring: 'rgba(0,200,150,0.2)',  text: '#00c896', bg: 'rgba(0,200,150,0.06)',  glow: 'stat-glow-income',  arrow: ArrowUpRight },
    expense: { grad: 'from-rose-500/10 to-transparent',    ring: 'rgba(255,61,94,0.2)',  text: '#ff3d5e', bg: 'rgba(255,61,94,0.06)',   glow: 'stat-glow-expense', arrow: ArrowDownRight },
    balance: { grad: 'from-indigo-500/10 to-transparent',  ring: 'rgba(99,102,241,0.2)', text: amount >= 0 ? '#00c896' : '#ff3d5e', bg: 'rgba(99,102,241,0.06)', glow: 'stat-glow-primary', arrow: amount >= 0 ? ArrowUpRight : ArrowDownRight },
  }[type];

  const Arrow = config.arrow;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className={`glass-card ${config.glow} rounded-2xl p-6 flex-1 min-w-0 relative overflow-hidden group cursor-default`}
    >
      {/* Background gradient accent */}
      <div className={`absolute inset-0 bg-gradient-to-br ${config.grad} opacity-60 pointer-events-none`} />

      {/* Decorative circle */}
      <div
        className="absolute -top-6 -right-6 w-28 h-28 rounded-full opacity-10 pointer-events-none"
        style={{ background: `radial-gradient(circle, ${config.text}, transparent)` }}
      />

      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: config.bg, border: `1px solid ${config.ring}` }}
          >
            <Icon className="w-5 h-5" style={{ color: config.text }} />
          </div>
          <div
            className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium"
            style={{ background: config.bg, color: config.text }}
          >
            <Arrow className="w-3 h-3" />
            <span>{subtext}</span>
          </div>
        </div>

        <p className="text-slate-400 text-xs font-medium uppercase tracking-wider mb-1">{label}</p>
        <p
          ref={countRef}
          className="text-2xl font-bold tabular-nums"
          style={{ color: config.text }}
        >
          {formatCurrency(Math.abs(amount))}
        </p>
      </div>
    </motion.div>
  );
}

export default function SummaryCards({ summary }) {
  const { totalIncome, totalExpense, balance } = summary;
  return (
    <div className="flex flex-col sm:flex-row gap-4">
      <StatCard label="Toplam Gelir"  amount={totalIncome}  icon={TrendingUp}   type="income"  subtext="Gelir"  delay={0} />
      <StatCard label="Toplam Gider"  amount={totalExpense} icon={TrendingDown} type="expense" subtext="Gider"  delay={0.05} />
      <StatCard label="Net Bakiye"    amount={balance}      icon={Wallet}       type="balance" subtext={balance >= 0 ? 'Pozitif' : 'Negatif'} delay={0.1} />
    </div>
  );
}
