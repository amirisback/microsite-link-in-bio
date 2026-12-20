import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { getCurrentDictionary } from "@/lib/i18n-server";
import { generatePageSeo } from "@/lib/seo";
import { cafeProfile, menuCategories, menuItems } from "@/data/cafe-data";
import { ArrowLeftIcon } from "@/app/_components/icons";
import { MenuClient } from "@/app/_components/menu-client";
import { MicrositeFooter } from "@/app/_components/microsite-footer";

export async function generateMetadata(): Promise<Metadata> {
  const { locale, dict } = await getCurrentDictionary();

  return generatePageSeo({
    title: dict.menu.pageTitle,
    description: dict.menu.pageSubtitle,
    locale,
    pathname: "/menu",
  });
}

function getSingleParam(
  value: string | string[] | undefined
): string | undefined {
  if (Array.isArray(value)) return value[0];
  return value;
}

export default async function MenuPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const { dict } = await getCurrentDictionary();
  const resolvedParams = await searchParams;
  const initialCategory = getSingleParam(resolvedParams.kategori);
  const highlightedItemId = getSingleParam(resolvedParams.item);
  const year = new Date().getFullYear().toString();

  return (
    <div className="microsite-backdrop flex flex-1 justify-center sm:px-4 sm:py-8">
      <main className="flex w-full max-w-[460px] flex-col gap-5 bg-background px-4 pt-4 pb-8 sm:rounded-[2rem] sm:border sm:border-border sm:px-5 sm:pt-5 sm:pb-7 sm:shadow-lg sm:shadow-primary/5">
        {/* Sticky compact top bar */}
        <header className="sticky top-0 z-10 -mx-4 flex items-center justify-between gap-3 border-b border-border/70 bg-background/92 px-4 py-3 backdrop-blur-md sm:-mx-5 sm:px-5">
          <Link
            href="/"
            className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-full border border-border bg-card px-3.5 text-xs font-semibold text-foreground shadow-2xs transition-colors hover:bg-secondary active:scale-95"
          >
            <ArrowLeftIcon className="size-4 text-primary" />
            <span>{dict.menu.backToBio}</span>
          </Link>

          <Link href="/" className="flex items-center gap-2">
            <Image
              src={cafeProfile.avatar}
              alt={cafeProfile.name}
              width={28}
              height={28}
              className="size-7 rounded-full border border-border"
            />
            <span className="text-xs font-bold text-foreground">
              {cafeProfile.name}
            </span>
          </Link>
        </header>

        <section className="space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground">
            {dict.menu.pageTitle}
          </h1>
          <p className="text-xs leading-relaxed text-muted-foreground">
            {dict.menu.pageSubtitle}
          </p>
        </section>

        <MenuClient
          categories={menuCategories}
          items={menuItems}
          whatsappNumber={cafeProfile.whatsappNumber}
          initialCategory={initialCategory}
          highlightedItemId={highlightedItemId}
          labels={{
            allCategories: dict.menu.allCategories,
            orderViaWa: dict.menu.orderViaWa,
            emptyState: dict.menu.emptyState,
            priceNote: dict.menu.priceNote,
            askCustom: dict.menu.askCustom,
          }}
        />

        <MicrositeFooter
          copyright={dict.footer.copyright.replace("{year}", year)}
          tagline={dict.footer.madeWith}
        />
      </main>
    </div>
  );
}
