"use client";

import Image from 'next/image';
import { PencilIcon } from '@heroicons/react/24/outline';
import { Expense } from '../lib/types';
import { EXPENSE_CATEGORIES } from '../lib/constants';
import { formatCurrency } from '../lib/utils';
import { useUIStore } from '../store/useUIStore';

interface ExpenseListProps {
  expenses: Expense[];
  currency: string;
}

export const ExpenseList = ({ expenses, currency }: ExpenseListProps) => {
  const { openExpenseModal } = useUIStore();
  return (
    <div className="space-y-4">
      {expenses.map((expense) => {
        const categoryMeta = EXPENSE_CATEGORIES.find((cat) => cat.id === expense.category);
        return (
          <div
            key={expense.id}
            className="flex flex-col gap-4 rounded-3xl border border-slate-800 bg-slate-900/40 p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex flex-1 items-start gap-4">
              {expense.imageUrl ? (
                <div className="relative h-20 w-20 overflow-hidden rounded-2xl border border-slate-700">
                  <Image
                    src={expense.imageUrl}
                    alt={expense.notes || expense.category}
                    fill
                    className="object-cover"
                  />
                </div>
              ) : null}
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-lg font-semibold text-slate-100">
                    {formatCurrency(expense.amount, currency)}
                  </span>
                  <span
                    className="rounded-full px-3 py-1 text-xs font-semibold"
                    style={{
                      background: `${categoryMeta?.color ?? '#38bdf8'}20`,
                      color: categoryMeta?.color ?? '#38bdf8'
                    }}
                  >
                    {categoryMeta?.label ?? expense.category}
                  </span>
                </div>
                {expense.notes ? (
                  <p className="text-sm text-slate-300">{expense.notes}</p>
                ) : null}
                <p className="text-xs text-slate-400">
                  {new Date(expense.timestamp).toLocaleString('en-IN')}
                </p>
                {expense.location ? (
                  <p className="text-xs text-brand-light">
                    {expense.location.label ||
                      `${expense.location.lat.toFixed(4)}, ${expense.location.lng.toFixed(4)}`}
                  </p>
                ) : null}
              </div>
            </div>
            <button
              onClick={() => openExpenseModal(expense)}
              className="flex items-center gap-2 self-end rounded-full border border-slate-700 px-4 py-2 text-xs font-semibold text-slate-200 transition hover:border-brand hover:text-brand-light sm:self-center"
            >
              <PencilIcon className="h-4 w-4" />
              Edit
            </button>
          </div>
        );
      })}
      {expenses.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-900/30 p-6 text-center text-sm text-slate-400">
          No expenses yet. Add your first expense to track your trip spending.
        </div>
      ) : null}
    </div>
  );
};
