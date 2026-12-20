import Image from "next/image";
import Link from "next/link";
import { formatRupiah, type MenuItem } from "@/data/cafe-data";
import { ChevronRightIcon } from "@/app/_components/icons";

export interface BestsellerCarouselProps {
  items: MenuItem[];
  labels: {
    heading: string;
    seeAll: string;
  };
}

export function BestsellerCarousel({ items, labels }: BestsellerCarouselProps) {
  return (
    <section aria-labelledby="bestseller-heading" className="space-y-3">
      <div className="flex items-center justify-between gap-2 px-0.5">
        <h2
          id="bestseller-heading"
          className="text-sm font-bold tracking-tight text-foreground"
        >
          {labels.heading}
        </h2>
        <Link
          href="/menu"
          className="inline-flex items-center gap-0.5 text-xs font-semibold text-primary transition-opacity hover:opacity-80"
        >
          <span>{labels.seeAll}</span>
          <ChevronRightIcon className="size-3.5" />
        </Link>
      </div>

      <div className="no-scrollbar -mx-1 flex snap-x snap-mandatory gap-3 overflow-x-auto px-1 pb-1">
        {items.map((item) => (
          <Link
            key={item.id}
            href={`/menu?item=${encodeURIComponent(item.id)}`}
            className="group flex w-[148px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xs transition-all duration-150 hover:border-primary/45 active:scale-[0.98]"
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
              <Image
                src={item.image}
                alt={item.name}
                width={240}
                height={180}
                className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {item.tag ? (
                <span className="absolute top-2 left-2 rounded-full bg-promo-surface/90 px-2 py-0.5 text-[10px] font-bold text-promo-accent backdrop-blur-xs">
                  {item.tag}
                </span>
              ) : null}
            </div>
            <div className="flex flex-1 flex-col justify-between p-2.5">
              <h3 className="line-clamp-2 text-xs font-bold leading-snug text-card-foreground">
                {item.name}
              </h3>
              <p className="mt-1.5 font-mono text-xs font-bold text-primary">
                {formatRupiah(item.price)}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
