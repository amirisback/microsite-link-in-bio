"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import Image from "next/image";
import {
  CheckIcon,
  CloseIcon,
  CopyIcon,
  PrinterIcon,
  ShareIcon,
} from "@/app/_components/icons";

export interface ShareQrModalProps {
  open: boolean;
  onClose: () => void;
  brandName: string;
  handle: string;
  siteUrl: string;
  labels: {
    qrModalTitle: string;
    qrModalDesc: string;
    qrCopyLink: string;
    linkCopied: string;
    qrPrint: string;
    qrNativeShare: string;
    closeModal: string;
  };
}

const emptySubscribe = (): (() => void) => () => {};

export function ShareQrModal({
  open,
  onClose,
  brandName,
  handle,
  siteUrl,
  labels,
}: ShareQrModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copied, setCopied] = useState(false);

  const resolvedUrl = useSyncExternalStore(
    emptySubscribe,
    () => window.location.href || siteUrl,
    () => siteUrl
  );

  const canShare = useSyncExternalStore(
    emptySubscribe,
    () => typeof navigator.share === "function",
    () => false
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    // Declarative light-dismiss attribute applied safely for strict TypeScript
    dialog.setAttribute("closedby", "any");

    const handleClose = (): void => {
      onClose();
    };

    // Fallback for browsers without native <dialog closedby> support (e.g. Safari)
    const handleBackdropClick = (event: MouseEvent): void => {
      if ("closedBy" in HTMLDialogElement.prototype) return;
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      const clickedInside =
        rect.top <= event.clientY &&
        event.clientY <= rect.top + rect.height &&
        rect.left <= event.clientX &&
        event.clientX <= rect.left + rect.width;
      if (!clickedInside) {
        dialog.close();
      }
    };

    dialog.addEventListener("close", handleClose);
    dialog.addEventListener("click", handleBackdropClick);

    return () => {
      dialog.removeEventListener("close", handleClose);
      dialog.removeEventListener("click", handleBackdropClick);
    };
  }, [onClose]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  async function handleCopyLink(): Promise<void> {
    try {
      await navigator.clipboard.writeText(resolvedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  async function handleNativeShare(): Promise<void> {
    if (!navigator.share) return;
    try {
      await navigator.share({
        title: brandName,
        text: `${brandName} (${handle})`,
        url: resolvedUrl,
      });
    } catch {
      // User dismissed share sheet
    }
  }

  function handlePrint(): void {
    window.print();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="qr-modal-title"
      className="qr-print-area m-auto w-[calc(100%-2rem)] max-w-[360px] rounded-3xl border border-border bg-card p-0 text-card-foreground shadow-xl"
    >
      <div className="p-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="qr-modal-title"
              className="text-lg font-bold tracking-tight text-foreground"
            >
              {labels.qrModalTitle}
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
              {labels.qrModalDesc}
            </p>
          </div>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={labels.closeModal}
            className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-secondary text-secondary-foreground transition-colors hover:bg-muted active:scale-95 print:hidden"
          >
            <CloseIcon className="size-4" />
          </button>
        </div>

        <div className="mt-5 flex flex-col items-center rounded-2xl border border-border bg-[#faf6f0] p-5">
          <div className="overflow-hidden rounded-2xl border border-[#e5d7c6] bg-white p-2 shadow-xs">
            <Image
              src="/images/qr-senja.svg"
              alt={`${brandName} QR Code`}
              width={200}
              height={200}
              className="size-[200px]"
            />
          </div>
          <p className="mt-3 text-sm font-bold text-[#23170e]">{brandName}</p>
          <p className="font-mono text-xs text-[#6f5642]">{handle}</p>
        </div>

        <div className="mt-4 rounded-xl border border-border bg-muted/60 px-3 py-2">
          <p className="truncate font-mono text-xs text-muted-foreground">
            {resolvedUrl}
          </p>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-2.5 print:hidden">
          <button
            type="button"
            onClick={() => {
              void handleCopyLink();
            }}
            className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-3 text-xs font-semibold text-primary-foreground transition-transform hover:opacity-95 active:scale-[0.98]"
          >
            {copied ? (
              <CheckIcon className="size-4" />
            ) : (
              <CopyIcon className="size-4" />
            )}
            <span>{copied ? labels.linkCopied : labels.qrCopyLink}</span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-secondary px-3 text-xs font-semibold text-secondary-foreground transition-colors hover:bg-muted active:scale-[0.98]"
          >
            <PrinterIcon className="size-4" />
            <span>{labels.qrPrint}</span>
          </button>
        </div>

        {canShare ? (
          <button
            type="button"
            onClick={() => {
              void handleNativeShare();
            }}
            className="mt-2.5 inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-background px-3 text-xs font-semibold text-foreground transition-colors hover:bg-muted active:scale-[0.98] print:hidden"
          >
            <ShareIcon className="size-4" />
            <span>{labels.qrNativeShare}</span>
          </button>
        ) : null}
      </div>
    </dialog>
  );
}
