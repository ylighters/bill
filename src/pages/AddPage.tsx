import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTransactions } from '../hooks/useTransactions';

const INCOME_CATEGORIES = ['工资', '奖金', '投资', '兼职', '其他'] as const;
const EXPENSE_CATEGORIES = ['餐饮', '交通', '购物', '娱乐', '医疗', '教育', '住房', '其他'] as const;

export const AddPage = () => {
  const navigate = useNavigate();
  const { addTransaction } = useTransactions();
  const [type, setType] = useState<'income' | 'expense'>('expense');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amount || !category) return;

    addTransaction({
      id: Date.now().toString(),
      amount: parseFloat(amount),
      type,
      category,
      note,
      date,
    });

    navigate('/');
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      <header style={{ backgroundColor: 'white', boxShadow: '0 1px 2px rgba(0,0,0,0.1)' }}>
        <div style={{ maxWidth: '512px', margin: '0 auto', padding: '16px', display: 'flex', alignItems: 'center' }}>
          <button
            onClick={() => navigate(-1)}
            style={{ color: '#4b5563', fontSize: '14px', background: 'none', border: 'none', cursor: 'pointer' }}
          >
            ← 返回
          </button>
          <h1 style={{ fontSize: '18px', fontWeight: 'bold', color: '#111827', margin: '0 auto' }}>记一笔</h1>
          <div style={{ width: '40px' }} />
        </div>
      </header>

      <main style={{ maxWidth: '512px', margin: '0 auto', padding: '24px 16px' }}>
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              type="button"
              onClick={() => {
                setType('expense');
                setCategory('');
              }}
              style={{
                flex: 1,
                padding: '12px',
                borderRadius: '8px',
                fontWeight: 500,
                border: 'none',
                cursor: 'pointer',
                backgroundColor: type === 'expense' ? '#ef4444' : 'white',
                color: type === 'expense' ? 'white' : '#4b5563'
              }}
            >
              支出
            </button>
            <button
              type="button"
              onClick={() => {
                setType('income');
                setCategory('');
              }}
              style={{
                flex: 1,
                padding: '12px',
                borderRadius: '8px',
                fontWeight: 500,
                border: 'none',
                cursor: 'pointer',
                backgroundColor: type === 'income' ? '#22c55e' : 'white',
                color: type === 'income' ? 'white' : '#4b5563'
              }}
            >
              收入
            </button>
          </div>

          <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>金额</label>
              <input
                type="number"
                step="0.01"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="0.00"
                style={{
                  width: '100%',
                  fontSize: '30px',
                  fontWeight: 'bold',
                  border: 'none',
                  borderBottom: '2px solid #e5e7eb',
                  outline: 'none',
                  padding: '8px 0'
                }}
                autoFocus
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>分类</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '9999px',
                      fontSize: '14px',
                      border: 'none',
                      cursor: 'pointer',
                      backgroundColor: category === cat ? (type === 'income' ? '#22c55e' : '#ef4444') : '#f3f4f6',
                      color: category === cat ? 'white' : '#4b5563'
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>日期</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                style={{
                  width: '100%',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  outline: 'none'
                }}
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: '14px', color: '#6b7280', marginBottom: '8px' }}>
                备注（可选）
              </label>
              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="添加备注..."
                style={{
                  width: '100%',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  padding: '8px 12px',
                  outline: 'none'
                }}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!amount || !category}
            style={{
              width: '100%',
              padding: '16px',
              backgroundColor: !amount || !category ? '#d1d5db' : '#2563eb',
              color: 'white',
              borderRadius: '8px',
              fontWeight: 500,
              border: 'none',
              cursor: !amount || !category ? 'not-allowed' : 'pointer'
            }}
          >
            保存
          </button>
        </form>
      </main>
    </div>
  );
};
