import type { Category, CategorySummary } from "./category";

export const TransactionType = {
  INCOME: 'INCOME',
  EXPENSE: 'EXPENSE',
} as const;

export type TransactionType = typeof TransactionType[keyof typeof TransactionType];

export interface Transactions {
  id: string;
  userId: string;
  description: string;
  amount: number;
  date: string | Date
  categoryId: string;
  category: Category
  type: TransactionType;
  updatedAt: string | Date;
  createdAt: string | Date;
}

export interface CreateTransactionDTO {
  description: string;
  amount: number;
  date: string | Date
  categoryId: string;
  type: TransactionType;
}

export interface TransactionFilter {
  month: number;
  year: number;
  categoryId?: string;
  type?: TransactionType;
}

export interface TransactionSummary {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  expensesByCategory: CategorySummary[]
}

export interface MonthlyItem {
  name: string;
  expenses: number;
  income: number;
}