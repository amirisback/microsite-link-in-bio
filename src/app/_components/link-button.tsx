import Link from "next/link";
import type { MainActionLink, MainLinkIcon } from "@/data/cafe-data";
import {
  ChevronRightIcon,
  CoffeeCupIcon,
  DeliveryIcon,
  ExternalLinkIcon,
  MapPinIcon,
  ShoppingBagIcon,
  WhatsAppIcon,
} from "@/app/_components/icons";

function renderLinkIcon(icon: MainLinkIcon) {
  switch (icon) {
    case "whatsapp":
      return <WhatsAppIcon className="size-5" />;
    case "delivery":
      return <DeliveryIcon className="size-5" />;
    case "marketplace":
      return <ShoppingBagIcon className="size-5" />;
    case "menu":
      return <CoffeeCupIcon className="size-5" />;
    case "map":
      return <MapPinIcon className="size-5" />;
  }
}

export interface LinkButtonProps {
  item: MainActionLink;
}

export function LinkButton({ item }: LinkButtonProps) {
  const isPrimary = item.emphasis === "primary";

  const wrapperClass = isPrimary
    ? "group flex min-h-[64px] w-full items-center gap-3.5 rounded-2xl border border-primary bg-primary px-4 py-3 text-primary-foreground shadow-sm transition-all duration-150 hover:brightness-105 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    : "group flex min-h-[64px] w-full items-center gap-3.5 rounded-2xl border border-border bg-card px-4 py-3 text-card-foreground shadow-2xs transition-all duration-150 hover:border-primary/45 hover:bg-secondary/65 active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring";

  const iconTileClass = isPrimary
    ? "flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary-foreground/15 text-primary-foreground"
    : "flex size-11 shrink-0 items-center justify-center rounded-xl bg-accent text-accent-foreground";

  const badgeClass = isPrimary
    ? "shrink-0 rounded-full bg-primary-foreground/20 px-2 py-0.5 text-[10px] font-bold tracking-wide text-primary-foreground"
    : "shrink-0 rounded-full bg-secondary px-2 py-0.5 text-[10px] font-semibold text-secondary-foreground";

  const innerContent = (
    <>
      <span className={iconTileClass}>{renderLinkIcon(item.icon)}</span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-2">
          <span className="truncate text-sm font-bold leading-tight">
            {item.title}
          </span>
          {item.badge ? <span className={badgeClass}>{item.badge}</span> : null}
        </span>
        <span
          className={`mt-0.5 block truncate text-xs ${
            isPrimary ? "text-primary-foreground/85" : "text-muted-foreground"
          }`}
        >
          {item.subtitle}
        </span>
      </span>
      <span
        className={`shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 ${
          isPrimary ? "text-primary-foreground/90" : "text-muted-foreground"
        }`}
      >
        {item.external ? (
          <ExternalLinkIcon className="size-4" />
        ) : (
          <ChevronRightIcon className="size-5" />
        )}
      </span>
    </>
  );

  if (item.external) {
    return (
      <a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        className={wrapperClass}
      >
        {innerContent}
      </a>
    );
  }

  return (
    <Link href={item.href} className={wrapperClass}>
      {innerContent}
    </Link>
  );
}
