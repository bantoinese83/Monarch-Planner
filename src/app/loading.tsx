export default function Loading() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950">
      <div className="glass-panel w-[320px] rounded-3xl p-8 text-center">
        <div className="mx-auto h-12 w-12 animate-spin rounded-full border-2 border-monarch-400 border-t-transparent" />
        <p className="mt-4 text-sm uppercase tracking-[0.3em] text-monarch-300">
          Synchronizing
        </p>
        <p className="mt-2 text-slate-300">Booting up your day plan…</p>
      </div>
    </main>
  );
}
