import { useNavigate } from 'react-router-dom';
import { useTransactions } from '../hooks/useTransactions';
import { format, startOfMonth, endOfMonth, isWithinInterval } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { useState, useMemo } from 'react';

export const StatsPage = () => {
  const navigate = useNavigate();
  const { transactions } = useTransactions();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(currentMonth);

  const monthTransactions = useMemo(() => {
    return transactions.filter((t) =>
      isWithinInterval(new Date(t.date), { start: monthStart, end: monthEnd })
    );
  }, [transactions, monthStart, monthEnd]);

  const income = monthTransactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const expense = monthTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = income - expense;

  const prevMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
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
          <h1 style={{ fontSize: '18px', fontWeight: 'bold', color: '#111827', margin: '0 auto' }}>月度统计</h1>
          <div style={{ width: '40px' }} />
        </div>
      </header>

      <main style={{ maxWidth: '512px', margin: '0 auto', padding: '24px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
          <button
            onClick={prevMonth}
            style={{ padding: '8px', color: '#4b5563', background: 'none', border: 'none', cursor: 'pointer', borderRadius: '8px' }}
          >
            ←
          </button>
          <h2 style={{ fontSize: '18px', fontWeight: 500 }}>
            {format(currentMonth, 'yyyy年MM月', { locale: zhCN })}
          </h2>
          <button
            onClick={nextMonth}
            style={{ padding: '8px', color: '#4b5563', background: 'none', border: 'none', cursor: 'pointer', borderRadius: '8px' }}
          >
            →
          </button>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '16px', marginBottom: '24px' }}>
          <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '16px', textAlign: 'center' }}>
            <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>收入</p>
            <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#16a34a' }}>
              ¥{income.toFixed(2)}
            </p>
          </div>
          <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '16px', textAlign: 'center' }}>
            <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>支出</p>
            <p style={{ fontSize: '18px', fontWeight: 'bold', color: '#dc2626' }}>
              ¥{expense.toFixed(2)}
            </p>
          </div>
          <div style={{ backgroundColor: 'white', borderRadius: '8px', padding: '16px', textAlign: 'center' }}>
            <p style={{ fontSize: '12px', color: '#6b7280', marginBottom: '4px' }}>结余</p>
            <p style={{ fontSize: '18px', fontWeight: 'bold', color: balance >= 0 ? '#16a34a' : '#dc2626' }}>
              ¥{balance.toFixed(2)}
            </p>
          </div>
        </div>

        {monthTransactions.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 0', color: '#6b7280', backgroundColor: 'white', borderRadius: '8px' }}>
            本月暂无记录
          </div>
        ) : (
          <div style={{ backgroundColor: 'white', borderRadius: '8px', overflow: 'hidden' }}>
            <div style={{ padding: '12px 16px', borderBottom: '1px solid #f3f4f6' }}>
              <h3 style={{ fontWeight: 500, color: '#111827' }}>本月明细</h3>
            </div>
            <div>
              {monthTransactions
                .sort(
                  (a, b) =>
                    new Date(b.date).getTime() - new Date(a.date).getTime()
                )
                .map((t) => (
                  <div key={t.id} style={{ padding: '12px 16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f3f4f6' }}>
                    <div>
                      <span style={{ fontSize: '14px', color: '#4b5563' }}>{t.category}</span>
                      {t.note && (
                        <span style={{ fontSize: '12px', color: '#9ca3af', marginLeft: '8px' }}>{t.note}</span>
                      )}
                    </div>
                    <span style={{ fontWeight: 500, color: t.type === 'income' ? '#16a34a' : '#dc2626' }}>
                      {t.type === 'income' ? '+' : '-'}¥{t.amount.toFixed(2)}
                    </span>
                  </div>
                ))}
            </div>
          </div>
        )}
      </main>
    </div>
  );
};
