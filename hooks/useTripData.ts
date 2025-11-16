"use client";

import { useEffect, useState } from 'react';
import { listenToTrips } from '../lib/firestore';
import { Trip } from '../lib/types';

export const useTripData = (ownerId?: string) => {
  const [trips, setTrips] = useState<Trip[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    if (!ownerId) {
      setTrips([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    const unsubscribe = listenToTrips(
      ownerId,
      (data) => {
        setTrips(data);
        setLoading(false);
      },
      (err) => {
        setError(err as Error);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, [ownerId]);

  return { trips, loading, error };
};
