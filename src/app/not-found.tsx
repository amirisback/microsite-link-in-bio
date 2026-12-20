import Link from "next/link";
import { getCurrentDictionary } from "@/lib/i18n-server";

export default async function NotFound() {
  const { dict } = await getCurrentDictionary();

  return (
    <div className="microsite-backdrop flex flex-1 items-center justify-center px-4 py-12">
      <main className="w-full max-w-[460px] rounded-3xl border border-border bg-card p-8 text-center shadow-sm">
        <p className="font-mono text-xs font-semibold tracking-widest text-primary uppercase">
          404
        </p>
        <h1 className="mt-2 text-2xl font-bold tracking-tight text-foreground">
          {dict.error.notFound}
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {dict.error.notFoundDescription}
        </p>
        <div className="mt-7 flex flex-col gap-2.5">
          <Link
            href="/"
            className="inline-flex h-12 items-center justify-center rounded-2xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-transform hover:opacity-95 active:scale-[0.98]"
          >
            {dict.error.goHome}
          </Link>
          <Link
            href="/menu"
            className="inline-flex h-11 items-center justify-center rounded-2xl border border-border bg-secondary px-6 text-sm font-medium text-secondary-foreground transition-colors hover:bg-muted active:scale-[0.98]"
          >
            {dict.nav.menu}
          </Link>
        </div>
      </main>
    </div>
  );
}
