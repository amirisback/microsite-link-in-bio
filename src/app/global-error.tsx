"use client";

import { ErrorFallback } from "./_components/error-fallback";
import "./globals.css";

export default function GlobalError({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <html lang="id" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <title>Kendala Aplikasi — Kedai Kopi Senja</title>
        <ErrorFallback
          error={error}
          retry={retry}
          title="Kendala Sistem"
          description="Terjadi kendala pada aplikasi Kedai Kopi Senja. Silakan coba lagi atau kembali ke beranda."
          logLabel="[Global Error Boundary]:"
        />
      </body>
    </html>
  );
}
