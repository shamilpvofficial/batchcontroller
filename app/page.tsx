import BatchBoard, { TodayDate } from "@/components/BatchBoard";

export default function Home() {
  return (
    <main className="page-shell">
      <header className="page-header">
        <p className="eyebrow">YOUR DAY, IN RHYTHM</p>
        <h1>Batch Timings</h1>
        <TodayDate />
      </header>
      <BatchBoard />
    </main>
  );
}
