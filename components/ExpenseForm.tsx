"use client";

import { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import { EXPENSE_CATEGORIES } from '../lib/constants';
import { Expense } from '../lib/types';

export interface ExpenseFormValues {
  amount: number;
  category: string;
  timestamp: string;
  notes?: string;
  locationLabel?: string;
  latitude?: number;
  longitude?: number;
  image?: FileList;
}

interface ExpenseFormProps {
  initialExpense?: Expense;
  onSubmit: (values: ExpenseFormValues, imageFile?: File) => Promise<void>;
  onDelete?: () => Promise<void>;
  submitting: boolean;
  deleting: boolean;
}

export const ExpenseForm = ({
  initialExpense,
  onSubmit,
  onDelete,
  submitting,
  deleting
}: ExpenseFormProps) => {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors }
  } = useForm<ExpenseFormValues>({
    defaultValues: initialExpense
      ? {
          amount: initialExpense.amount,
          category: initialExpense.category,
          timestamp: initialExpense.timestamp.slice(0, 16),
          notes: initialExpense.notes,
          locationLabel: initialExpense.location?.label,
          latitude: initialExpense.location?.lat,
          longitude: initialExpense.location?.lng
        }
      : {
          category: 'food',
          timestamp: new Date().toISOString().slice(0, 16)
        }
  });

  const [gpsLoading, setGpsLoading] = useState(false);
  const latitude = watch('latitude');
  const longitude = watch('longitude');

  const fetchLocation = useCallback(() => {
    if (!navigator.geolocation) return;
    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setValue('latitude', Number(position.coords.latitude.toFixed(6)));
        setValue('longitude', Number(position.coords.longitude.toFixed(6)));
        setGpsLoading(false);
      },
      () => setGpsLoading(false),
      { enableHighAccuracy: true, timeout: 10000 }
    );
  }, [setValue]);

  return (
    <form
      className="grid grid-cols-1 gap-4 md:grid-cols-2"
      onSubmit={handleSubmit(async (values) => {
        const file = values.image?.item(0);
        await onSubmit(values, file || undefined);
      })}
    >
      <label className="flex flex-col gap-2">
        <span className="text-sm text-slate-200">Amount (₹)</span>
        <input
          type="number"
          step="0.01"
          min={0}
          {...register('amount', { required: 'Amount is required', valueAsNumber: true })}
          className="rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-brand focus:outline-none"
          placeholder="850"
        />
        {errors.amount ? (
          <span className="text-xs text-red-400">{errors.amount.message}</span>
        ) : null}
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm text-slate-200">Category</span>
        <select
          {...register('category', { required: 'Category is required' })}
          className="rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-brand focus:outline-none"
        >
          {EXPENSE_CATEGORIES.map((category) => (
            <option key={category.id} value={category.id}>
              {category.label}
            </option>
          ))}
        </select>
        {errors.category ? (
          <span className="text-xs text-red-400">{errors.category.message}</span>
        ) : null}
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm text-slate-200">Date &amp; Time</span>
        <input
          type="datetime-local"
          {...register('timestamp', { required: 'Timestamp is required' })}
          className="rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-brand focus:outline-none"
        />
        {errors.timestamp ? (
          <span className="text-xs text-red-400">{errors.timestamp.message}</span>
        ) : null}
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm text-slate-200">Notes</span>
        <input
          type="text"
          {...register('notes')}
          className="rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-brand focus:outline-none"
          placeholder="Lunch at Cafe Madras"
        />
      </label>

      <div className="col-span-full grid grid-cols-1 gap-4 rounded-3xl border border-slate-800 bg-slate-900/40 p-4 md:grid-cols-3">
        <div className="md:col-span-3">
          <span className="text-sm font-medium text-slate-200">Location</span>
        </div>
        <label className="flex flex-col gap-2">
          <span className="text-xs text-slate-400">Latitude</span>
          <input
            type="number"
            step="0.000001"
            {...register('latitude', { valueAsNumber: true })}
            className="rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-brand focus:outline-none"
            placeholder="12.9716"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-xs text-slate-400">Longitude</span>
          <input
            type="number"
            step="0.000001"
            {...register('longitude', { valueAsNumber: true })}
            className="rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-brand focus:outline-none"
            placeholder="77.5946"
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className="text-xs text-slate-400">Label</span>
          <input
            type="text"
            {...register('locationLabel')}
            className="rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-brand focus:outline-none"
            placeholder="Bangalore - MG Road"
          />
        </label>
        <div className="md:col-span-3 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={fetchLocation}
            disabled={gpsLoading}
            className="rounded-full border border-brand-light/60 px-4 py-2 text-xs font-semibold text-brand-light transition hover:bg-brand-light/10 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {gpsLoading ? 'Fetching location...' : 'Use GPS'}
          </button>
          {latitude && longitude ? (
            <span className="text-xs text-emerald-300">
              Captured: {latitude.toFixed(4)}, {longitude.toFixed(4)}
            </span>
          ) : null}
        </div>
      </div>

      <label className="col-span-full flex flex-col gap-2">
        <span className="text-sm text-slate-200">Receipt / Photo</span>
        <input
          type="file"
          accept="image/*"
          {...register('image')}
          className="rounded-2xl border border-dashed border-slate-700 bg-slate-900/40 px-4 py-3 text-slate-100 focus:border-brand focus:outline-none"
        />
      </label>

      <div className="col-span-full flex flex-wrap gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-400 px-6 py-3 text-sm font-semibold text-slate-900 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Saving...' : initialExpense ? 'Update Expense' : 'Add Expense'}
        </button>
        {initialExpense && onDelete ? (
          <button
            type="button"
            disabled={deleting}
            onClick={async () => {
              await onDelete();
            }}
            className="rounded-full border border-red-500/70 px-6 py-3 text-sm font-semibold text-red-300 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {deleting ? 'Removing...' : 'Delete Expense'}
          </button>
        ) : null}
      </div>
    </form>
  );
};
