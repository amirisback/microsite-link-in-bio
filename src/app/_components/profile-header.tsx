"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import type { CafeProfile, DayKey } from "@/data/cafe-data";
import { getStoreStatus, type StoreStatus } from "@/lib/operating-hours";
import {
  CheckIcon,
  QrCodeIcon,
  ShareIcon,
  VerifiedBadgeIcon,
} from "@/app/_components/icons";
import { ShareQrModal } from "@/app/_components/share-qr-modal";

export interface ProfileHeaderProps {
  profile: CafeProfile;
  initialStatus: StoreStatus;
  labels: {
    verifiedLabel: string;
    shareButton: string;
    qrButton: string;
    linkCopied: string;
    openNow: string;
    closingSoon: string;
    closedNow: string;
    until: string;
    opensAt: string;
    wibSuffix: string;
    qrModalTitle: string;
    qrModalDesc: string;
    qrCopyLink: string;
    qrPrint: string;
    qrNativeShare: string;
    closeModal: string;
    days: Record<DayKey, string>;
  };
}

export function ProfileHeader({
  profile,
  initialStatus,
  labels,
}: ProfileHeaderProps) {
  const [status, setStatus] = useState<StoreStatus>(initialStatus);
  const [copied, setCopied] = useState(false);
  const [qrOpen, setQrOpen] = useState(false);

  // Keep open/closed indicator fresh every minute using Asia/Jakarta time
  useEffect(() => {
    const updateStatus = (): void => {
      setStatus(getStoreStatus(profile.operatingHours, new Date()));
    };
    updateStatus();
    const timer = window.setInterval(updateStatus, 60_000);
    return () => window.clearInterval(timer);
  }, [profile.operatingHours]);

  async function handleQuickShare(): Promise<void> {
    const url = window.location.href || profile.siteUrl;
    if (navigator.share) {
      try {
        await navigator.share({
          title: profile.name,
          text: profile.bio,
          url,
        });
        return;
      } catch {
        // Fallback to clipboard copy on cancel/unsupported
      }
    }
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setQrOpen(true);
    }
  }

  const statusText = status.isOpen
    ? status.closingSoon
      ? `${labels.closingSoon} · ${labels.until} ${status.todaySlot?.close ?? ""} ${labels.wibSuffix}`
      : `${labels.openNow} · ${labels.until} ${status.todaySlot?.close ?? ""} ${labels.wibSuffix}`
    : `${labels.closedNow} · ${labels.opensAt} ${
        status.nextOpenDayKey === status.currentDayKey
          ? ""
          : `${labels.days[status.nextOpenDayKey]} `
      }${status.nextOpenTime} ${labels.wibSuffix}`;

  const statusClasses = status.isOpen
    ? status.closingSoon
      ? "bg-status-soon-bg text-status-soon border-status-soon/25"
      : "bg-status-open-bg text-status-open border-status-open/25"
    : "bg-status-closed-bg text-status-closed border-status-closed/25";

  const dotClasses = status.isOpen
    ? status.closingSoon
      ? "bg-status-soon status-dot-live"
      : "bg-status-open status-dot-live"
    : "bg-status-closed";

  return (
    <header className="relative flex flex-col items-center pt-1 text-center">
      {/* Subtle top action row for Share & QR Code */}
      <div className="mb-3 flex w-full items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setQrOpen(true)}
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-xs font-semibold text-foreground shadow-2xs transition-all hover:bg-secondary active:scale-95"
        >
          <QrCodeIcon className="size-4 text-primary" />
          <span>{labels.qrButton}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            void handleQuickShare();
          }}
          className="inline-flex h-10 cursor-pointer items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-xs font-semibold text-foreground shadow-2xs transition-all hover:bg-secondary active:scale-95"
        >
          {copied ? (
            <CheckIcon className="size-4 text-status-open" />
          ) : (
            <ShareIcon className="size-4 text-primary" />
          )}
          <span>{copied ? labels.linkCopied : labels.shareButton}</span>
        </button>
      </div>

      {/* Avatar */}
      <div className="relative rounded-full bg-gradient-to-tr from-primary/35 via-promo-accent/55 to-primary/25 p-[3px] shadow-sm">
        <div className="overflow-hidden rounded-full bg-card ring-2 ring-background">
          <Image
            src={profile.avatar}
            alt={profile.name}
            width={96}
            height={96}
            priority
            className="size-24 object-cover"
          />
        </div>
      </div>

      {/* Name & handle */}
      <div className="mt-3.5 flex items-center justify-center gap-1.5">
        <h1 className="text-[1.45rem] leading-tight font-bold tracking-tight text-foreground">
          {profile.name}
        </h1>
        <span
          className="inline-flex text-primary"
          title={labels.verifiedLabel}
          aria-label={labels.verifiedLabel}
        >
          <VerifiedBadgeIcon className="size-5" />
        </span>
      </div>

      <p className="mt-0.5 font-mono text-xs font-medium text-muted-foreground">
        {profile.handle}
      </p>

      {/* Bio */}
      <p className="mt-2.5 max-w-[36ch] text-sm leading-relaxed text-foreground/85">
        {profile.bio}
      </p>

      {/* Live Open / Closed badge */}
      <div
        role="status"
        aria-live="polite"
        className={`mt-3.5 inline-flex items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold ${statusClasses}`}
      >
        <span className={`size-2 shrink-0 rounded-full ${dotClasses}`} />
        <span>{statusText}</span>
      </div>

      <ShareQrModal
        open={qrOpen}
        onClose={() => setQrOpen(false)}
        brandName={profile.name}
        handle={profile.handle}
        siteUrl={profile.siteUrl}
        labels={{
          qrModalTitle: labels.qrModalTitle,
          qrModalDesc: labels.qrModalDesc,
          qrCopyLink: labels.qrCopyLink,
          linkCopied: labels.linkCopied,
          qrPrint: labels.qrPrint,
          qrNativeShare: labels.qrNativeShare,
          closeModal: labels.closeModal,
        }}
      />
    </header>
  );
}
