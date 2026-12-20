import { getCurrentDictionary } from "@/lib/i18n-server";
import { generateWebsiteJsonLd } from "@/lib/seo";
import {
  bestSellerItems,
  cafeProfile,
  mainActionLinks,
  socialLinks,
} from "@/data/cafe-data";
import { getStoreStatus } from "@/lib/operating-hours";
import { ProfileHeader } from "@/app/_components/profile-header";
import { PromoBanner } from "@/app/_components/promo-banner";
import { LinkButton } from "@/app/_components/link-button";
import { BestsellerCarousel } from "@/app/_components/bestseller-carousel";
import { LocationCard } from "@/app/_components/location-card";
import { SocialBar } from "@/app/_components/social-bar";
import { MicrositeFooter } from "@/app/_components/microsite-footer";

export default async function Home() {
  const { locale, dict } = await getCurrentDictionary();
  const websiteJsonLd = generateWebsiteJsonLd(locale);
  const initialStatus = getStoreStatus(cafeProfile.operatingHours, new Date());
  const year = new Date().getFullYear().toString();

  return (
    <div className="microsite-backdrop flex flex-1 justify-center sm:px-4 sm:py-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(websiteJsonLd),
        }}
      />

      <main className="flex w-full max-w-[460px] flex-col gap-5 bg-background px-4 pt-4 pb-8 sm:rounded-[2rem] sm:border sm:border-border sm:px-5 sm:pt-5 sm:pb-7 sm:shadow-lg sm:shadow-primary/5">
        <ProfileHeader
          profile={cafeProfile}
          initialStatus={initialStatus}
          labels={{
            verifiedLabel: dict.microsite.verifiedLabel,
            shareButton: dict.microsite.shareButton,
            qrButton: dict.microsite.qrButton,
            linkCopied: dict.microsite.linkCopied,
            openNow: dict.microsite.openNow,
            closingSoon: dict.microsite.closingSoon,
            closedNow: dict.microsite.closedNow,
            until: dict.microsite.until,
            opensAt: dict.microsite.opensAt,
            wibSuffix: dict.microsite.wibSuffix,
            qrModalTitle: dict.microsite.qrModalTitle,
            qrModalDesc: dict.microsite.qrModalDesc,
            qrCopyLink: dict.microsite.qrCopyLink,
            qrPrint: dict.microsite.qrPrint,
            qrNativeShare: dict.microsite.qrNativeShare,
            closeModal: dict.microsite.closeModal,
            days: dict.microsite.days,
          }}
        />

        <PromoBanner
          promo={cafeProfile.activePromo}
          whatsappNumber={cafeProfile.whatsappNumber}
          labels={{
            promoLabel: dict.microsite.promoLabel,
            copyPromoCode: dict.microsite.copyPromoCode,
            promoCopied: dict.microsite.promoCopied,
            claimViaWa: dict.microsite.claimViaWa,
          }}
        />

        <section aria-labelledby="links-heading" className="space-y-2.5">
          <h2 id="links-heading" className="sr-only">
            {dict.microsite.linksHeading}
          </h2>
          {mainActionLinks.map((item) => (
            <LinkButton key={item.id} item={item} />
          ))}
        </section>

        <BestsellerCarousel
          items={bestSellerItems}
          labels={{
            heading: dict.microsite.bestSellersHeading,
            seeAll: dict.microsite.seeAllMenu,
          }}
        />

        <LocationCard
          brandName={cafeProfile.name}
          location={cafeProfile.location}
          operatingHours={cafeProfile.operatingHours}
          currentDayKey={initialStatus.currentDayKey}
          labels={{
            heading: dict.microsite.locationHeading,
            todayLabel: dict.microsite.todayLabel,
            copyAddress: dict.microsite.copyAddress,
            addressCopied: dict.microsite.addressCopied,
            openInMaps: dict.microsite.openInMaps,
            wibSuffix: dict.microsite.wibSuffix,
            days: dict.microsite.days,
          }}
        />

        <SocialBar
          items={socialLinks}
          heading={dict.microsite.socialsHeading}
        />

        <MicrositeFooter
          copyright={dict.footer.copyright.replace("{year}", year)}
          tagline={dict.footer.madeWith}
        />
      </main>
    </div>
  );
}
