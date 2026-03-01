export const CATEGORIES = {
  income: [
    { id: 'salary',     label: 'Maaş',            color: '#10b981', icon: '💼' },
    { id: 'freelance',  label: 'Serbest Çalışma',  color: '#34d399', icon: '💻' },
    { id: 'investment', label: 'Yatırım',           color: '#6ee7b7', icon: '📈' },
    { id: 'other_in',   label: 'Diğer Gelir',       color: '#a7f3d0', icon: '➕' },
  ],
  expense: [
    { id: 'food',      label: 'Yemek & Market', color: '#f43f5e', icon: '🛒' },
    { id: 'transport', label: 'Ulaşım',          color: '#fb923c', icon: '🚗' },
    { id: 'bills',     label: 'Faturalar',        color: '#fbbf24', icon: '🧾' },
    { id: 'health',    label: 'Sağlık',           color: '#a78bfa', icon: '🏥' },
    { id: 'entertain', label: 'Eğlence',          color: '#60a5fa', icon: '🎮' },
    { id: 'shopping',  label: 'Alışveriş',        color: '#f472b6', icon: '🛍️' },
    { id: 'other_ex',  label: 'Diğer Gider',      color: '#94a3b8', icon: '📦' },
  ],
};

export const ALL_CATEGORIES = [...CATEGORIES.income, ...CATEGORIES.expense];

export const getCategoryById = (id) =>
  ALL_CATEGORIES.find((c) => c.id === id) ?? { id, label: id, color: '#94a3b8', icon: '📦' };

export const DUMMY_TRANSACTIONS = [
  { id: '1', type: 'income',  category: 'salary',    amount: 45000, description: 'Ocak Maaşı',       date: '2025-01-05' },
  { id: '2', type: 'income',  category: 'freelance',  amount: 8500,  description: 'Web Projesi',      date: '2025-01-12' },
  { id: '3', type: 'expense', category: 'food',       amount: 3200,  description: 'Haftalık Market',  date: '2025-01-08' },
  { id: '4', type: 'expense', category: 'transport',  amount: 850,   description: 'Akbil & Yakıt',    date: '2025-01-09' },
  { id: '5', type: 'expense', category: 'bills',      amount: 1200,  description: 'Elektrik & Su',    date: '2025-01-10' },
  { id: '6', type: 'expense', category: 'entertain',  amount: 650,   description: 'Netflix + Sinema', date: '2025-01-15' },
  { id: '7', type: 'income',  category: 'investment', amount: 2300,  description: 'Temettü Geliri',   date: '2025-01-18' },
  { id: '8', type: 'expense', category: 'health',     amount: 450,   description: 'Eczane',           date: '2025-01-20' },
  { id: '9', type: 'expense', category: 'shopping',   amount: 2100,  description: 'Giyim',            date: '2025-01-22' },
];
