"use client";

import { useEffect, useState } from 'react';
import { listenToExpenses } from '../lib/firestore';
import { Trip } from '../lib/types';

export const useTripSummaries = (ownerId: string | undefined, trips: Trip[]) => {
  const [totalsByTrip, setTotalsByTrip] = useState<Record<string, number>>({});

  useEffect(() => {
    if (!ownerId) {
      setTotalsByTrip({});
      return;
    }

    const unsubscribers = trips.map((trip) =>
      listenToExpenses(
        ownerId,
        trip.id,
        (expenses) => {
          setTotalsByTrip((prev) => ({
            ...prev,
            [trip.id]: expenses.reduce((sum, expense) => sum + expense.amount, 0)
          }));
        },
        () => {}
      )
    );

    return () => {
      unsubscribers.forEach((unsubscribe) => unsubscribe());
    };
  }, [ownerId, trips]);

  return totalsByTrip;
};
