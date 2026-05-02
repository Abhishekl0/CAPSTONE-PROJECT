function Loading() {
  return (
    <div className="flex min-h-[320px] items-center justify-center rounded-3xl border border-dashed border-slate-800 bg-slate-950 p-10 text-slate-300 shadow-sm">
      <div className="space-y-2 text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-brand-500 border-t-transparent"></div>
        <p>Loading content…</p>
      </div>
    </div>
  );
}

export default Loading;
