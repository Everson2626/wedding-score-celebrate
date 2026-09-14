import type { PaymentRule, PhotoRules } from "@/types";

// Demonstration values only. In the future these come from the backend.

export const photoRules: PhotoRules = {
  photoPoints: 50,
  photoIntervalMinutes: 10,
};

export const tieRules: PaymentRule[] = [
  { id: "tie-1", min: 0, max: 20, points: 100 },
  { id: "tie-2", min: 20.01, max: 50, points: 300 },
  { id: "tie-3", min: 50.01, max: 100, points: 500 },
  { id: "tie-4", min: 100.01, max: null, points: 1000 },
];

export const shoeRules: PaymentRule[] = [
  { id: "shoe-1", min: 0, max: 30, points: 150 },
  { id: "shoe-2", min: 30.01, max: 80, points: 400 },
  { id: "shoe-3", min: 80.01, max: 150, points: 700 },
  { id: "shoe-4", min: 150.01, max: null, points: 1200 },
];
