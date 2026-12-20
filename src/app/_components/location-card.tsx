"use client";

import { useState } from "react";
import Image from "next/image";
import type { CafeLocation, DayKey, OperatingHourSlot } from "@/data/cafe-data";
import {
  CheckIcon,
  ClockIcon,
  CopyIcon,
  ExternalLinkIcon,
  MapPinIcon,
} from "@/app/_components/icons";

export interface LocationCardProps {
  brandName: string;
  location: CafeLocation;
  operatingHours: OperatingHourSlot[];
  currentDayKey: DayKey;
  labels: {
    heading: string;
    todayLabel: string;
    copyAddress: string;
    addressCopied: string;
    openInMaps: string;
    wibSuffix: string;
    days: Record<DayKey, string>;
  };
}

export function LocationCard({
  brandName,
  location,
  operatingHours,
  currentDayKey,
  labels,
}: LocationCardProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyAddress(): Promise<void> {
    try {
      await navigator.clipboard.writeText(location.address);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <section
      aria-labelledby="location-heading"
      className="overflow-hidden rounded-2xl border border-border bg-card shadow-2xs"
    >
      <div className="flex items-center justify-between gap-2 px-4 pt-4 pb-3">
        <div className="flex items-center gap-2">
          <MapPinIcon className="size-4 text-primary" />
          <h2
            id="location-heading"
            className="text-sm font-bold tracking-tight text-foreground"
          >
            {labels.heading}
          </h2>
        </div>
        <span className="font-mono text-[11px] font-medium text-muted-foreground">
          {labels.wibSuffix}
        </span>
      </div>

      {/* Visual Kotagede map preview */}
      <a
        href={location.mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="group relative mx-4 block overflow-hidden rounded-xl border border-border bg-secondary"
      >
        <Image
          src={location.mapPreviewImage}
          alt={`Peta lokasi ${brandName}`}
          width={420}
          height={200}
          className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </a>

      <div className="space-y-3.5 p-4">
        {/* Address & copy */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs font-semibold leading-relaxed text-card-foreground">
              {location.address}
            </p>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              {location.landmark}
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              void handleCopyAddress();
            }}
            aria-label={copied ? labels.addressCopied : labels.copyAddress}
            className="inline-flex h-10 shrink-0 cursor-pointer items-center gap-1 rounded-xl border border-border bg-secondary px-2.5 text-[11px] font-semibold text-secondary-foreground transition-colors hover:bg-muted active:scale-95"
          >
            {copied ? (
              <CheckIcon className="size-3.5 text-status-open" />
            ) : (
              <CopyIcon className="size-3.5" />
            )}
            <span className="hidden min-[390px]:inline">
              {copied ? labels.addressCopied : labels.copyAddress}
            </span>
          </button>
        </div>

        {/* Operating hours table */}
        <div className="rounded-xl border border-border/80 bg-background/70 p-3">
          <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold tracking-wide text-muted-foreground uppercase">
            <ClockIcon className="size-3.5 text-primary" />
            <span>Jam Operasional</span>
          </div>
          <ul className="divide-y divide-border/60 text-xs">
            {operatingHours.map((slot) => {
              const isToday = slot.day === currentDayKey;
              return (
                <li
                  key={slot.day}
                  className={`flex items-center justify-between py-1.5 ${
                    isToday ? "font-bold text-primary" : "text-foreground/85"
                  }`}
                >
                  <span className="flex items-center gap-1.5">
                    <span>{labels.days[slot.day]}</span>
                    {isToday ? (
                      <span className="rounded-full bg-accent px-1.5 py-0.5 text-[10px] font-bold text-accent-foreground">
                        {labels.todayLabel}
                      </span>
                    ) : null}
                  </span>
                  <span className="font-mono text-[11px]">
                    {slot.open} – {slot.close}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Primary Maps CTA */}
        <a
          href={location.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-2xl bg-primary px-4 text-sm font-bold text-primary-foreground shadow-xs transition-all hover:brightness-105 active:scale-[0.98]"
        >
          <MapPinIcon className="size-4" />
          <span>{labels.openInMaps}</span>
          <ExternalLinkIcon className="size-3.5 opacity-85" />
        </a>
      </div>
    </section>
  );
}
