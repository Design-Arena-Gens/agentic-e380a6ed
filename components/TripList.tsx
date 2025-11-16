"use client";

import { PlusIcon } from '@heroicons/react/24/outline';
import { Fragment } from 'react';
import { Trip } from '../lib/types';
import { formatCurrency } from '../lib/utils';
import { useUIStore } from '../store/useUIStore';

interface TripListProps {
  trips: Trip[];
  totalsByTrip: Record<string, number>;
}

export const TripList = ({ trips, totalsByTrip }: TripListProps) => {
  const { selectTrip, selectedTripId, openTripModal } = useUIStore();
  return (
    <div className="glass-panel gradient-border rounded-3xl p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold text-slate-100">Trips</h2>
        <button
          className="flex items-center gap-2 rounded-full bg-gradient-to-r from-brand to-brand-light px-4 py-2 text-sm font-semibold text-slate-900 transition hover:brightness-110"
          onClick={() => openTripModal()}
        >
          <PlusIcon className="h-4 w-4" />
          New Trip
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {trips.map((trip) => {
          const totalSpent = totalsByTrip[trip.id] || 0;
          const budgetLeft = trip.budget - totalSpent;
          const progress = trip.budget > 0 ? Math.min(totalSpent / trip.budget, 1) : 0;
          const isSelected = selectedTripId === trip.id;
          return (
            <Fragment key={trip.id}>
              <button
                onClick={() => selectTrip(trip.id)}
                className={`group relative flex flex-col rounded-3xl border border-slate-800 bg-slate-900/40 p-5 text-left transition ${
                  isSelected ? 'ring-2 ring-brand' : 'hover:border-brand/60 hover:shadow-lg'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-lg font-semibold text-slate-100">{trip.name}</p>
                    <p className="text-xs uppercase tracking-wide text-slate-400">
                      {trip.destination}
                    </p>
                  </div>
                  <span className="rounded-full bg-brand/20 px-3 py-1 text-xs font-semibold text-brand-light">
                    {trip.currency}
                  </span>
                </div>
                <div className="mt-4 space-y-2 text-sm text-slate-300">
                  <p>
                    {new Date(trip.startDate).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short'
                    })}{' '}
                    -{' '}
                    {new Date(trip.endDate).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short'
                    })}
                  </p>
                  <p>
                    Budget:{' '}
                    <span className="font-semibold text-slate-100">
                      {formatCurrency(trip.budget, trip.currency)}
                    </span>
                  </p>
                  <p>
                    Spent:{' '}
                    <span className="font-semibold text-emerald-300">
                      {formatCurrency(totalSpent, trip.currency)}
                    </span>
                  </p>
                  <p>
                    Left:{' '}
                    <span className={`font-semibold ${budgetLeft < 0 ? 'text-red-400' : 'text-slate-100'}`}>
                      {formatCurrency(budgetLeft, trip.currency)}
                    </span>
                  </p>
                </div>
                <div className="mt-4 h-2 rounded-full bg-slate-800">
                  <div
                    className={`h-2 rounded-full ${
                      progress >= 1 ? 'bg-red-500' : 'bg-gradient-to-r from-brand to-brand-light'
                    }`}
                    style={{ width: `${progress * 100}%` }}
                  />
                </div>
                <div className="mt-4 flex items-center justify-between text-xs text-slate-400">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openTripModal(trip);
                    }}
                    className="rounded-full border border-slate-700 px-3 py-1 text-xs font-medium text-slate-300 transition hover:border-brand hover:text-brand-light"
                  >
                    Manage
                  </button>
                  <span>{new Date(trip.createdAt).toLocaleDateString()}</span>
                </div>
              </button>
            </Fragment>
          );
        })}
        {trips.length === 0 ? (
          <div className="col-span-full rounded-3xl border border-dashed border-slate-700 bg-slate-900/30 p-6 text-center text-sm text-slate-400">
            Start by creating your first trip to keep expenses organised.
          </div>
        ) : null}
      </div>
    </div>
  );
};
