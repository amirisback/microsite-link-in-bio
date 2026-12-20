export default function Loading() {
  return (
    <div className="microsite-backdrop flex flex-1 justify-center px-3 py-4 sm:px-4 sm:py-8">
      <main
        role="status"
        aria-busy="true"
        aria-label="Memuat halaman"
        className="w-full max-w-[460px] space-y-4 rounded-3xl border border-border bg-background p-5 shadow-xs"
      >
        <span className="sr-only">Memuat...</span>
        <div className="flex flex-col items-center gap-3 pt-2">
          <div className="size-24 animate-pulse rounded-full bg-muted" />
          <div className="h-6 w-44 animate-pulse rounded-full bg-muted" />
          <div className="h-4 w-64 animate-pulse rounded-full bg-muted" />
          <div className="h-7 w-36 animate-pulse rounded-full bg-muted" />
        </div>
        <div className="h-28 w-full animate-pulse rounded-2xl bg-muted" />
        <div className="space-y-3">
          <div className="h-16 w-full animate-pulse rounded-2xl bg-muted" />
          <div className="h-16 w-full animate-pulse rounded-2xl bg-muted" />
          <div className="h-16 w-full animate-pulse rounded-2xl bg-muted" />
        </div>
      </main>
    </div>
  );
}
