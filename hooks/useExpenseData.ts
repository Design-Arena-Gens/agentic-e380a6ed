"use client";

import { useEffect, useState } from 'react';
import { listenToExpenses } from '../lib/firestore';
import { Expense } from '../lib/types';

export const useExpenseData = (ownerId?: string, tripId?: string) => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!ownerId || !tripId) {
      setExpenses([]);
      return;
    }

    setLoading(true);
    const unsubscribe = listenToExpenses(
      ownerId,
      tripId,
      (data) => {
        setExpenses(data);
        setLoading(false);
      },
      (err) => {
        setError(err as Error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [ownerId, tripId]);

  return { expenses, loading, error };
};
