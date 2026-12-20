"use client";

import { useState } from "react";
import Image from "next/image";
import {
  formatRupiah,
  type MenuCategory,
  type MenuCategoryId,
  type MenuItem,
} from "@/data/cafe-data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/app/_components/icons";

export interface MenuClientProps {
  categories: MenuCategory[];
  items: MenuItem[];
  whatsappNumber: string;
  initialCategory?: string;
  highlightedItemId?: string;
  labels: {
    allCategories: string;
    orderViaWa: string;
    emptyState: string;
    priceNote: string;
    askCustom: string;
  };
}

type CategoryFilter = "all" | MenuCategoryId;

function isCategoryId(
  value: string | undefined,
  categories: MenuCategory[]
): value is MenuCategoryId {
  if (!value) return false;
  return categories.some((category) => category.id === value);
}

export function MenuClient({
  categories,
  items,
  whatsappNumber,
  initialCategory,
  highlightedItemId,
  labels,
}: MenuClientProps) {
  const defaultFilter: CategoryFilter = isCategoryId(
    initialCategory,
    categories
  )
    ? initialCategory
    : "all";

  const [activeCategory, setActiveCategory] =
    useState<CategoryFilter>(defaultFilter);

  const visibleItems =
    activeCategory === "all"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const customWaHref = buildWhatsAppUrl(
    whatsappNumber,
    "Halo Kedai Kopi Senja, saya mau tanya rekomendasi menu atau request tingkat manis/es."
  );

  return (
    <div className="space-y-4">
      {/* Category tabs */}
      <div
        role="tablist"
        aria-label="Kategori menu"
        className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeCategory === "all"}
          onClick={() => setActiveCategory("all")}
          className={`inline-flex h-10 shrink-0 cursor-pointer items-center rounded-full border px-4 text-xs font-semibold transition-all active:scale-95 ${
            activeCategory === "all"
              ? "border-primary bg-primary text-primary-foreground shadow-2xs"
              : "border-border bg-card text-foreground hover:bg-secondary"
          }`}
        >
          {labels.allCategories}
        </button>

        {categories.map((category) => {
          const isSelected = activeCategory === category.id;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveCategory(category.id)}
              className={`inline-flex h-10 shrink-0 cursor-pointer items-center rounded-full border px-4 text-xs font-semibold transition-all active:scale-95 ${
                isSelected
                  ? "border-primary bg-primary text-primary-foreground shadow-2xs"
                  : "border-border bg-card text-foreground hover:bg-secondary"
              }`}
            >
              {category.label}
            </button>
          );
        })}
      </div>

      {/* Menu items list */}
      {visibleItems.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border bg-card p-8 text-center text-sm text-muted-foreground">
          {labels.emptyState}
        </div>
      ) : (
        <div className="space-y-3">
          {visibleItems.map((item) => {
            const isHighlighted = item.id === highlightedItemId;
            const waOrderHref = buildWhatsAppUrl(
              whatsappNumber,
              `Halo Kedai Kopi Senja, saya mau pesan *${item.name}* (${formatRupiah(item.price)}). Bisa pick-up kapan?`
            );

            return (
              <article
                key={item.id}
                id={item.id}
                className={`flex gap-3 rounded-2xl border p-3 shadow-2xs transition-colors ${
                  isHighlighted
                    ? "border-primary bg-accent/45 ring-2 ring-primary/25"
                    : "border-border bg-card"
                }`}
              >
                <div className="relative size-24 shrink-0 overflow-hidden rounded-xl bg-secondary">
                  <Image
                    src={item.image}
                    alt={item.name}
                    width={192}
                    height={192}
                    className="size-full object-cover"
                  />
                  {item.tag ? (
                    <span className="absolute top-1.5 left-1.5 rounded-full bg-promo-surface/90 px-2 py-0.5 text-[10px] font-bold text-promo-accent">
                      {item.tag}
                    </span>
                  ) : null}
                </div>

                <div className="flex min-w-0 flex-1 flex-col justify-between">
                  <div>
                    <h2 className="text-sm font-bold leading-snug text-card-foreground">
                      {item.name}
                    </h2>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-2.5 flex items-center justify-between gap-2">
                    <span className="font-mono text-sm font-bold text-primary">
                      {formatRupiah(item.price)}
                    </span>
                    <a
                      href={waOrderHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl bg-primary px-3 text-xs font-semibold text-primary-foreground transition-transform hover:brightness-105 active:scale-95"
                    >
                      <WhatsAppIcon className="size-3.5" />
                      <span>{labels.orderViaWa}</span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Note & custom request button */}
      <div className="space-y-3 rounded-2xl border border-border bg-card p-4 text-center">
        <p className="text-xs leading-relaxed text-muted-foreground">
          {labels.priceNote}
        </p>
        <a
          href={customWaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-xl border border-primary/35 bg-accent px-4 text-xs font-bold text-accent-foreground transition-colors hover:bg-primary hover:text-primary-foreground active:scale-[0.98]"
        >
          <WhatsAppIcon className="size-4" />
          <span>{labels.askCustom}</span>
        </a>
      </div>
    </div>
  );
}
