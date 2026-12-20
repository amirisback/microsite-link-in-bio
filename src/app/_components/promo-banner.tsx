"use client";

import { useState } from "react";
import type { ActivePromo } from "@/data/cafe-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import {
  CheckIcon,
  CopyIcon,
  TagIcon,
  WhatsAppIcon,
} from "@/app/_components/icons";

export interface PromoBannerProps {
  promo: ActivePromo;
  whatsappNumber: string;
  labels: {
    promoLabel: string;
    copyPromoCode: string;
    promoCopied: string;
    claimViaWa: string;
  };
}

export function PromoBanner({
  promo,
  whatsappNumber,
  labels,
}: PromoBannerProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyCode(): Promise<void> {
    try {
      await navigator.clipboard.writeText(promo.code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  const claimHref = buildWhatsAppUrl(whatsappNumber, promo.whatsappMessage);

  return (
    <section
      aria-label={labels.promoLabel}
      className="relative overflow-hidden rounded-2xl border border-primary/30 bg-gradient-to-br from-promo-surface to-promo-surface-alt p-4 text-promo-foreground shadow-sm"
    >
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-12 -right-12 size-36 rounded-full bg-promo-accent/20 blur-2xl"
      />

      <div className="relative">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-promo-accent/20 px-2.5 py-0.5 text-[11px] font-bold tracking-wide text-promo-accent uppercase">
            <TagIcon className="size-3.5" />
            {labels.promoLabel}
          </span>
          <span className="text-[11px] text-promo-foreground/75">
            s.d. {promo.validUntil}
          </span>
        </div>

        <h2 className="mt-2.5 text-base font-bold leading-snug text-promo-foreground">
          {promo.title}
        </h2>
        <p className="mt-1 text-xs leading-relaxed text-promo-foreground/80">
          {promo.description}
        </p>

        <div className="mt-3.5 flex flex-col gap-2 min-[380px]:flex-row min-[380px]:items-center">
          <button
            type="button"
            onClick={() => {
              void handleCopyCode();
            }}
            className="inline-flex h-11 flex-1 cursor-pointer items-center justify-between gap-2 rounded-xl border border-dashed border-promo-accent/70 bg-black/20 px-3.5 text-left transition-colors hover:bg-black/30 active:scale-[0.98]"
          >
            <span className="font-mono text-sm font-bold tracking-wider text-promo-accent">
              {promo.code}
            </span>
            <span className="inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold text-promo-foreground">
              {copied ? (
                <CheckIcon className="size-3.5 text-promo-accent" />
              ) : (
                <CopyIcon className="size-3.5" />
              )}
              {copied ? labels.promoCopied : labels.copyPromoCode}
            </span>
          </button>

          <a
            href={claimHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-promo-accent px-4 text-xs font-bold text-[#1c1108] transition-transform hover:brightness-105 active:scale-[0.98]"
          >
            <WhatsAppIcon className="size-4" />
            <span>{labels.claimViaWa}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
