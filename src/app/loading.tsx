export default function Loading() {
  return (
    <div className="container section" aria-label="Завантаження сторінки" aria-live="polite">
      <span className="sr-only">Завантаження…</span>
      <div className="animate-pulse">
        <div className="mb-5 h-4 w-28 rounded-full bg-blue-soft" />
        <div className="mb-4 h-14 max-w-3xl rounded-2xl bg-[#e8eef6]" />
        <div className="mb-12 h-5 max-w-2xl rounded-full bg-[#edf2f7]" />
        <div className="grid grid-cols-3 gap-6 max-[1023px]:grid-cols-2 max-[767px]:grid-cols-1">
          {[1, 2, 3].map((item) => (
            <div key={item} className="h-64 rounded-2xl border border-line bg-white" />
          ))}
        </div>
      </div>
    </div>
  );
}
