export default function RentalsLoading() {
  return (
    <div className="min-h-screen space-y-7 bg-slate-50 p-6">
      <div className="h-10 w-64 animate-pulse rounded-lg bg-slate-200" />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {Array.from({ length: 4 }).map((_, index) => (
          <div
            key={index}
            className="h-32 animate-pulse rounded-2xl bg-white shadow-sm"
          />
        ))}
      </div>

      <div className="h-20 animate-pulse rounded-2xl bg-white" />

      <div className="space-y-3 rounded-2xl bg-white p-6">
        {Array.from({ length: 7 }).map((_, index) => (
          <div
            key={index}
            className="h-12 animate-pulse rounded-lg bg-slate-100"
          />
        ))}
      </div>
    </div>
  );
}