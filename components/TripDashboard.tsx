"use client";

import dynamic from 'next/dynamic';
import { PlusIcon } from '@heroicons/react/24/outline';
import { Expense, Trip } from '../lib/types';
import { computeTripTotals, formatCurrency, getBudgetDelta, isOverBudget } from '../lib/utils';
import { useUIStore } from '../store/useUIStore';
import { EXPENSE_CATEGORIES } from '../lib/constants';
import { useReminder } from '../hooks/useReminder';

const CategoryChart = dynamic(() => import('./charts/CategoryChart').then((mod) => mod.CategoryChart), {
  ssr: false
});
const DailyChart = dynamic(() => import('./charts/DailyChart').then((mod) => mod.DailyChart), {
  ssr: false
});
const ExpenseMap = dynamic(() => import('./ExpenseMap').then((mod) => mod.ExpenseMap), {
  ssr: false
});

interface TripDashboardProps {
  trip: Trip;
  expenses: Expense[];
}

export const TripDashboard = ({ trip, expenses }: TripDashboardProps) => {
  const totals = computeTripTotals(expenses);
  const overBudget = isOverBudget(trip, totals.total);
  const budgetDelta = getBudgetDelta(trip, totals.total);
  const { openExpenseModal } = useUIStore();
  const shouldRemind = useReminder(expenses);
  const daysCount = Math.max(Object.keys(totals.totalsByDay).length, 1);
  const dailyAverage = totals.total / daysCount;

  return (
    <div className="space-y-6">
      <header className="glass-panel gradient-border rounded-3xl p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-semibold text-slate-100">{trip.name}</h1>
            <p className="text-sm uppercase tracking-wide text-slate-400">{trip.destination}</p>
            <p className="mt-2 text-sm text-slate-300">
              {new Date(trip.startDate).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
              })}{' '}
              –{' '}
              {new Date(trip.endDate).toLocaleDateString('en-IN', {
                day: 'numeric',
                month: 'short',
                year: 'numeric'
              })}
            </p>
          </div>
          <button
            className="flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 px-4 py-2 text-sm font-semibold text-slate-900 transition hover:brightness-110"
            onClick={() => openExpenseModal()}
          >
            <PlusIcon className="h-4 w-4" />
            Add Expense
          </button>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
            <p className="text-xs uppercase text-slate-400">Total Spend</p>
            <p className="mt-2 text-2xl font-semibold text-emerald-300">
              {formatCurrency(totals.total, trip.currency)}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
            <p className="text-xs uppercase text-slate-400">Budget</p>
            <p className="mt-2 text-2xl font-semibold text-slate-100">
              {formatCurrency(trip.budget, trip.currency)}
            </p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-4">
            <p className="text-xs uppercase text-slate-400">Daily Avg</p>
            <p className="mt-2 text-2xl font-semibold text-slate-100">
              {formatCurrency(dailyAverage, trip.currency)}
            </p>
          </div>
          <div
            className={`rounded-2xl border p-4 ${
              overBudget
                ? 'border-red-500/70 bg-red-500/10 text-red-200'
                : 'border-emerald-500/40 bg-emerald-500/5 text-emerald-300'
            }`}
          >
            <p className="text-xs uppercase">
              {overBudget ? 'Over Budget' : 'Budget Remaining'}
            </p>
            <p className="mt-2 text-2xl font-semibold">
              {budgetDelta !== null ? formatCurrency(Math.abs(budgetDelta), trip.currency) : '—'}
            </p>
          </div>
        </div>
      </header>

      {shouldRemind ? (
        <div className="rounded-3xl border border-amber-500/40 bg-amber-500/10 p-5 text-sm text-amber-100">
          Don’t forget to log your recent expenses. Tap “Add Expense” to keep your trip up to date.
        </div>
      ) : null}

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="glass-panel gradient-border rounded-3xl p-6 lg:col-span-2">
          <h2 className="text-lg font-semibold text-slate-100">Category Breakdown</h2>
          <div className="mt-6">
            <CategoryChart data={totals.totalsByCategory} />
          </div>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {EXPENSE_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="flex items-center justify-between rounded-2xl border border-slate-800 bg-slate-900/40 px-4 py-3"
              >
                <p className="text-sm text-slate-300">{category.label}</p>
                <p className="text-sm font-semibold text-slate-100">
                  {formatCurrency(totals.totalsByCategory[category.id] || 0, trip.currency)}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="glass-panel gradient-border rounded-3xl p-6">
          <h2 className="text-lg font-semibold text-slate-100">Daily Spend</h2>
          <div className="mt-6">
            <DailyChart data={totals.totalsByDay} />
          </div>
        </div>
      </div>

      <div className="glass-panel gradient-border grid grid-cols-1 gap-6 rounded-3xl p-6 lg:grid-cols-2">
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-slate-100">Expenses</h2>
          <p className="text-xs uppercase tracking-wide text-slate-500">
            {expenses.length} recorded
          </p>
          <div className="max-h-[520px] overflow-y-auto pr-2">
            <ExpenseList expenses={expenses} currency={trip.currency} />
          </div>
        </div>
        <div className="flex flex-col gap-4">
          <h2 className="text-lg font-semibold text-slate-100">Map View</h2>
          <div className="h-full min-h-[360px] overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/30">
            <ExpenseMap expenses={expenses} />
          </div>
        </div>
      </div>
    </div>
  );
};

const ExpenseList = dynamic(() => import('./ExpenseList').then((mod) => mod.ExpenseList), {
  ssr: false
});
