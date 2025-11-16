"use client";

import { useEffect, useState } from 'react';
import { Expense } from '../lib/types';
import { remindIfInactive } from '../lib/utils';

const DEFAULT_INTERVAL_MINUTES = 90;

export const useReminder = (expenses: Expense[]) => {
  const [shouldRemind, setShouldRemind] = useState(false);

  useEffect(() => {
    const lastExpense = expenses[0];
    setShouldRemind(remindIfInactive(lastExpense, DEFAULT_INTERVAL_MINUTES));

    const timer = setInterval(() => {
      const last = expenses[0];
      setShouldRemind(remindIfInactive(last, DEFAULT_INTERVAL_MINUTES));
    }, 1000 * 60 * 5);

    return () => clearInterval(timer);
  }, [expenses]);

  return shouldRemind;
};
