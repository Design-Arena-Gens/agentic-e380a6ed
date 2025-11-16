"use client";

import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import { Expense } from '../lib/types';

const icon = L.icon({
  iconUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface ExpenseMapProps {
  expenses: Expense[];
}

export const ExpenseMap = ({ expenses }: ExpenseMapProps) => {
  const expensesWithLocation = expenses.filter((expense) => expense.location);
  if (expensesWithLocation.length === 0) {
    return (
      <div className="flex h-full items-center justify-center text-sm text-slate-400">
        Add locations to your expenses to see them plotted here.
      </div>
    );
  }

  const firstLocation = expensesWithLocation[0].location!;

  return (
    <MapContainer
      center={[firstLocation.lat, firstLocation.lng]}
      zoom={12}
      scrollWheelZoom={false}
      className="h-full min-h-[320px] w-full"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {expensesWithLocation.map((expense) =>
        expense.location ? (
          <Marker
            key={expense.id}
            position={[expense.location.lat, expense.location.lng]}
            icon={icon}
          >
            <Popup>
              <div className="text-sm">
                <p className="font-semibold text-slate-900">{expense.notes || expense.category}</p>
                <p className="text-slate-700">
                  {expense.location.label || `${expense.location.lat}, ${expense.location.lng}`}
                </p>
                <p className="text-xs text-slate-500">
                  {new Date(expense.timestamp).toLocaleString('en-IN')}
                </p>
              </div>
            </Popup>
          </Marker>
        ) : null
      )}
    </MapContainer>
  );
};
