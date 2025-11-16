"use client";

import { useEffect, useMemo, useState } from 'react';
import { TripDashboard } from './TripDashboard';
import { TripList } from './TripList';
import { useTripData } from '../hooks/useTripData';
import { useExpenseData } from '../hooks/useExpenseData';
import { useTripSummaries } from '../hooks/useTripSummaries';
import { useUIStore } from '../store/useUIStore';
import { Modal } from './Modal';
import { TripForm, TripFormValues } from './TripForm';
import { ExpenseForm, ExpenseFormValues } from './ExpenseForm';
import { useAuth } from '../hooks/useAuth';
import {
  createExpense,
  createTrip,
  deleteExpense,
  deleteTrip,
  updateExpense,
  updateTrip,
  uploadExpenseImage
} from '../lib/firestore';
import { Expense } from '../lib/types';

export const ClientApp = () => {
  const { user, loading: authLoading } = useAuth();
  const ownerId = user?.uid;
  const { trips, loading: tripsLoading } = useTripData(ownerId);
  const totalsByTrip = useTripSummaries(ownerId, trips);

  const {
    selectedTripId,
    selectTrip,
    isTripModalOpen,
    isExpenseModalOpen,
    editingTrip,
    editingExpense,
    closeTripModal,
    openTripModal,
    closeExpenseModal
  } = useUIStore();

  const { expenses, loading: expensesLoading } = useExpenseData(ownerId, selectedTripId);

  const [tripSubmitting, setTripSubmitting] = useState(false);
  const [tripDeleting, setTripDeleting] = useState(false);
  const [expenseSubmitting, setExpenseSubmitting] = useState(false);
  const [expenseDeleting, setExpenseDeleting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!ownerId) return;
    if (!selectedTripId && trips.length > 0) {
      selectTrip(trips[0].id);
    }
  }, [selectedTripId, trips, selectTrip, ownerId]);

  const activeTrip = useMemo(
    () => trips.find((trip) => trip.id === selectedTripId),
    [selectedTripId, trips]
  );

  const handleCreateOrUpdateTrip = async (values: TripFormValues) => {
    if (!ownerId) return;
    setTripSubmitting(true);
    try {
      if (editingTrip) {
        await updateTrip(editingTrip.id, values);
        setStatusMessage('Trip updated successfully.');
      } else {
        const tripId = await createTrip({ ...values, ownerId });
        selectTrip(tripId);
        setStatusMessage('Trip created successfully.');
      }
      closeTripModal();
    } catch (error) {
      console.error(error);
      setStatusMessage('Failed to save trip. Try again.');
    } finally {
      setTripSubmitting(false);
    }
  };

  const handleDeleteTrip = async () => {
    if (!editingTrip) return;
    setTripDeleting(true);
    try {
      await deleteTrip(editingTrip.id);
      if (selectedTripId === editingTrip.id) {
        selectTrip(undefined);
      }
      setStatusMessage('Trip deleted.');
      closeTripModal();
    } catch (error) {
      console.error(error);
      setStatusMessage('Failed to delete trip.');
    } finally {
      setTripDeleting(false);
    }
  };

  const handleCreateOrUpdateExpense = async (values: ExpenseFormValues, imageFile?: File) => {
    if (!ownerId || !selectedTripId) return;
    setExpenseSubmitting(true);
    try {
      const payload: Omit<Expense, 'id' | 'createdAt'> = {
        tripId: selectedTripId,
        amount: values.amount,
        category: values.category as Expense['category'],
        timestamp: new Date(values.timestamp).toISOString(),
        notes: values.notes,
        location:
          values.latitude && values.longitude
            ? {
                lat: values.latitude,
                lng: values.longitude,
                label: values.locationLabel
              }
            : undefined,
        imageUrl: editingExpense?.imageUrl,
        ownerId
      };

      if (editingExpense) {
        await updateExpense(editingExpense.id, payload);
        if (imageFile) {
          const imageUrl = await uploadExpenseImage(
            imageFile,
            selectedTripId,
            editingExpense.id,
            ownerId
          );
          await updateExpense(editingExpense.id, { imageUrl });
        }
        setStatusMessage('Expense updated.');
      } else {
        const expenseId = await createExpense(payload);
        if (imageFile) {
          const imageUrl = await uploadExpenseImage(imageFile, selectedTripId, expenseId, ownerId);
          await updateExpense(expenseId, { imageUrl });
        }
        setStatusMessage('Expense added.');
      }
      closeExpenseModal();
    } catch (error) {
      console.error(error);
      setStatusMessage('Failed to save expense.');
    } finally {
      setExpenseSubmitting(false);
    }
  };

  const handleDeleteExpense = async () => {
    if (!editingExpense) return;
    setExpenseDeleting(true);
    try {
      await deleteExpense(editingExpense.id);
      setStatusMessage('Expense deleted.');
      closeExpenseModal();
    } catch (error) {
      console.error(error);
      setStatusMessage('Failed to delete expense.');
    } finally {
      setExpenseDeleting(false);
    }
  };

  return (
    <main className="space-y-8">
      {authLoading ? (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 text-center text-sm text-slate-400">
          Connecting to secure workspace…
        </div>
      ) : null}
      <section className="glass-panel gradient-border rounded-3xl p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-semibold text-slate-100">Yaatra Ledger</h1>
            <p className="mt-2 text-sm text-slate-300">
              Seamlessly track your Indian travel spend, stay on top of budgets, and never miss an
              expense.
            </p>
          </div>
          <button
            onClick={() => openTripModal()}
            className="rounded-full border border-brand-light/60 px-4 py-2 text-sm font-semibold text-brand-light transition hover:bg-brand-light/10"
          >
            Create Trip
          </button>
        </div>
        {statusMessage ? (
          <div className="mt-4 rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-200">
            {statusMessage}
          </div>
        ) : null}
      </section>

      <TripList trips={trips} totalsByTrip={totalsByTrip} />

      {tripsLoading ? (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 text-center text-sm text-slate-400">
          Loading trips…
        </div>
      ) : null}

      {activeTrip ? (
        <TripDashboard trip={activeTrip} expenses={expenses} />
      ) : (
        <div className="rounded-3xl border border-dashed border-slate-800 bg-slate-900/40 p-6 text-center text-sm text-slate-400">
          Select or create a trip to view detailed analytics.
        </div>
      )}

      {expensesLoading ? (
        <div className="rounded-3xl border border-slate-800 bg-slate-900/40 p-6 text-center text-sm text-slate-400">
          Syncing expenses…
        </div>
      ) : null}

      <Modal
        open={isTripModalOpen}
        onClose={closeTripModal}
        title={editingTrip ? 'Edit trip' : 'Create trip'}
        description="Set up your trip basics, budget, and notes. You can edit these anytime."
      >
        <TripForm
          initialTrip={editingTrip}
          submitting={tripSubmitting}
          deleting={tripDeleting}
          onSubmit={async (values) => {
            await handleCreateOrUpdateTrip(values);
          }}
          onDelete={editingTrip ? handleDeleteTrip : undefined}
        />
      </Modal>

      <Modal
        open={isExpenseModalOpen && Boolean(activeTrip)}
        onClose={closeExpenseModal}
        title={editingExpense ? 'Edit expense' : 'Add expense'}
        description="Capture the details, attach receipts, and keep your travel spend transparent."
      >
        <ExpenseForm
          initialExpense={editingExpense}
          submitting={expenseSubmitting}
          deleting={expenseDeleting}
          onSubmit={async (values, imageFile) => {
            await handleCreateOrUpdateExpense(values, imageFile);
          }}
          onDelete={editingExpense ? handleDeleteExpense : undefined}
        />
      </Modal>
    </main>
  );
};

export default ClientApp;
