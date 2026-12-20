"use client";

import { ErrorFallback } from "./_components/error-fallback";

export default function Error({
  error,
  retry,
}: {
  error: unknown;
  retry: () => void;
}) {
  return (
    <ErrorFallback
      error={error}
      retry={retry}
      title="Sedang Ada Kendala"
      description="Maaf, halaman Kedai Kopi Senja gagal dimuat sementara. Silakan coba muat ulang atau kembali ke beranda."
      logLabel="[Route Error Boundary]:"
    />
  );
}
