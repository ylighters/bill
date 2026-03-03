export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  amount: number;
  type: TransactionType;
  category: string;
  note: string;
  date: string;
}

export const INCOME_CATEGORIES = ['工资', '奖金', '投资', '兼职', '其他'] as const;
export const EXPENSE_CATEGORIES = ['餐饮', '交通', '购物', '娱乐', '医疗', '教育', '住房', '其他'] as const;

export type IncomeCategory = typeof INCOME_CATEGORIES[number];
export type ExpenseCategory = typeof EXPENSE_CATEGORIES[number];
