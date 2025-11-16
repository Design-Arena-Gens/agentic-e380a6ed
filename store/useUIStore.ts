"use client";

import { create } from 'zustand';
import { Trip, Expense } from '../lib/types';

interface UIState {
  selectedTripId?: string;
  editingTrip?: Trip;
  editingExpense?: Expense;
  isTripModalOpen: boolean;
  isExpenseModalOpen: boolean;
  selectTrip: (tripId?: string) => void;
  openTripModal: (trip?: Trip) => void;
  closeTripModal: () => void;
  openExpenseModal: (expense?: Expense) => void;
  closeExpenseModal: () => void;
}

export const useUIStore = create<UIState>((set) => ({
  selectedTripId: undefined,
  editingTrip: undefined,
  editingExpense: undefined,
  isTripModalOpen: false,
  isExpenseModalOpen: false,
  selectTrip: (selectedTripId) => set({ selectedTripId }),
  openTripModal: (trip) => set({ isTripModalOpen: true, editingTrip: trip }),
  closeTripModal: () => set({ isTripModalOpen: false, editingTrip: undefined }),
  openExpenseModal: (expense) => set({ isExpenseModalOpen: true, editingExpense: expense }),
  closeExpenseModal: () => set({ isExpenseModalOpen: false, editingExpense: undefined })
}));
