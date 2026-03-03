import { Link } from 'react-router-dom';
import { useTransactions } from '../hooks/useTransactions';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export const HomePage = () => {
  const { transactions, deleteTransaction } = useTransactions();

  const sortedTransactions = [...transactions].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9fafb' }}>
      <header style={{ backgroundColor: 'white', boxShadow: '0 1px 2px rgba(0,0,0,0.1)', position: 'sticky', top: 0 }}>
        <div style={{ maxWidth: '512px', margin: '0 auto', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ fontSize: '20px', fontWeight: 'bold', color: '#111827' }}>记账本</h1>
          <Link to="/stats" style={{ color: '#2563eb', fontSize: '14px', fontWeight: 500, textDecoration: 'none' }}>
            统计
          </Link>
        </div>
      </header>

      <main style={{ maxWidth: '512px', margin: '0 auto', padding: '16px', paddingBottom: '96px' }}>
        {sortedTransactions.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '48px 0', color: '#6b7280' }}>
            暂无记录，点击右下角添加
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {sortedTransactions.map((t) => (
              <div
                key={t.id}
                style={{ backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.1)', padding: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span
                      style={{
                        fontSize: '14px',
                        fontWeight: 500,
                        color: t.type === 'income' ? '#16a34a' : '#dc2626'
                      }}
                    >
                      {t.type === 'income' ? '+' : '-'}¥{t.amount.toFixed(2)}
                    </span>
                    <span style={{ fontSize: '12px', color: '#6b7280', backgroundColor: '#f3f4f6', padding: '2px 8px', borderRadius: '4px' }}>
                      {t.category}
                    </span>
                  </div>
                  {t.note && (
                    <p style={{ fontSize: '14px', color: '#4b5563', marginTop: '4px' }}>{t.note}</p>
                  )}
                  <p style={{ fontSize: '12px', color: '#9ca3af', marginTop: '4px' }}>
                    {format(new Date(t.date), 'yyyy年MM月dd日', { locale: zhCN })}
                  </p>
                </div>
                <button
                  onClick={() => deleteTransaction(t.id)}
                  style={{ color: '#ef4444', fontSize: '14px', padding: '4px 12px', background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  删除
                </button>
              </div>
            ))}
          </div>
        )}
      </main>

      <Link
        to="/add"
        style={{
          position: 'fixed',
          bottom: '24px',
          right: '24px',
          width: '56px',
          height: '56px',
          backgroundColor: '#2563eb',
          color: 'white',
          borderRadius: '50%',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '24px',
          textDecoration: 'none'
        }}
      >
        +
      </Link>
    </div>
  );
};
