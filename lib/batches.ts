export type Batch = { id: string; name: string; label: string; startHour: number; endHour: number };

export const batches: Batch[] = [
  { id: "A", name: "Morning Batch", label: "A fresh start to your day", startHour: 9, endHour: 12 },
  { id: "B", name: "Afternoon Batch", label: "A steady afternoon session", startHour: 12, endHour: 15 },
  { id: "C", name: "Evening Batch", label: "Finish the day strong", startHour: 15, endHour: 18 },
];
