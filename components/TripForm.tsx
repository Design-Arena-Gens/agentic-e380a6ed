"use client";

import { useForm } from 'react-hook-form';
import { Trip } from '../lib/types';
import { DEFAULT_CURRENCY } from '../lib/constants';

export interface TripFormValues {
  name: string;
  destination: string;
  currency: string;
  startDate: string;
  endDate: string;
  budget: number;
  notes?: string;
}

interface TripFormProps {
  initialTrip?: Trip;
  onSubmit: (values: TripFormValues) => Promise<void>;
  onDelete?: () => Promise<void>;
  submitting: boolean;
  deleting: boolean;
}

export const TripForm = ({ initialTrip, onSubmit, onDelete, submitting, deleting }: TripFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<TripFormValues>({
    defaultValues: initialTrip
      ? {
          name: initialTrip.name,
          destination: initialTrip.destination,
          currency: initialTrip.currency || DEFAULT_CURRENCY,
          startDate: initialTrip.startDate,
          endDate: initialTrip.endDate,
          budget: initialTrip.budget,
          notes: initialTrip.notes
        }
      : {
          currency: DEFAULT_CURRENCY
        }
  });

  return (
    <form
      className="grid grid-cols-1 gap-4 md:grid-cols-2"
      onSubmit={handleSubmit(async (values) => {
        await onSubmit(values);
      })}
    >
      <label className="flex flex-col gap-2">
        <span className="text-sm text-slate-200">Trip Name</span>
        <input
          type="text"
          {...register('name', { required: 'Name is required' })}
          className="rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-brand focus:outline-none"
          placeholder="South India Explorer"
        />
        {errors.name ? <span className="text-xs text-red-400">{errors.name.message}</span> : null}
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm text-slate-200">Destination</span>
        <input
          type="text"
          {...register('destination', { required: 'Destination is required' })}
          className="rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-brand focus:outline-none"
          placeholder="Kerala"
        />
        {errors.destination ? (
          <span className="text-xs text-red-400">{errors.destination.message}</span>
        ) : null}
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm text-slate-200">Currency</span>
        <input
          type="text"
          {...register('currency', { required: 'Currency is required' })}
          className="rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-brand focus:outline-none uppercase"
          placeholder="INR"
        />
        {errors.currency ? (
          <span className="text-xs text-red-400">{errors.currency.message}</span>
        ) : null}
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm text-slate-200">Budget ({DEFAULT_CURRENCY})</span>
        <input
          type="number"
          step="0.01"
          min={0}
          {...register('budget', { required: 'Budget is required', valueAsNumber: true })}
          className="rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-brand focus:outline-none"
          placeholder="40000"
        />
        {errors.budget ? (
          <span className="text-xs text-red-400">{errors.budget.message}</span>
        ) : null}
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm text-slate-200">Start Date</span>
        <input
          type="date"
          {...register('startDate', { required: 'Start date is required' })}
          className="rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-brand focus:outline-none"
        />
        {errors.startDate ? (
          <span className="text-xs text-red-400">{errors.startDate.message}</span>
        ) : null}
      </label>

      <label className="flex flex-col gap-2">
        <span className="text-sm text-slate-200">End Date</span>
        <input
          type="date"
          {...register('endDate', { required: 'End date is required' })}
          className="rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-brand focus:outline-none"
        />
        {errors.endDate ? (
          <span className="text-xs text-red-400">{errors.endDate.message}</span>
        ) : null}
      </label>

      <label className="col-span-full flex flex-col gap-2">
        <span className="text-sm text-slate-200">Notes</span>
        <textarea
          rows={3}
          {...register('notes')}
          className="rounded-2xl border border-slate-700 bg-slate-900/70 px-4 py-3 text-slate-100 focus:border-brand focus:outline-none"
          placeholder="Itinerary, reminders, or packing essentials"
        />
      </label>

      <div className="col-span-full flex flex-wrap gap-3 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-gradient-to-r from-brand to-brand-light px-6 py-3 text-sm font-semibold text-slate-900 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? 'Saving...' : initialTrip ? 'Update Trip' : 'Create Trip'}
        </button>
        {initialTrip && onDelete ? (
          <button
            type="button"
            disabled={deleting}
            onClick={async () => {
              await onDelete();
            }}
            className="rounded-full border border-red-500/70 px-6 py-3 text-sm font-semibold text-red-300 transition hover:bg-red-500/10 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {deleting ? 'Removing...' : 'Delete Trip'}
          </button>
        ) : null}
      </div>
    </form>
  );
};
