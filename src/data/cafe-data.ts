import profileJson from "@/data/profile.json";
import linksJson from "@/data/links.json";
import menuJson from "@/data/menu.json";

export type DayKey = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";

export interface OperatingHourSlot {
  day: DayKey;
  open: string;
  close: string;
}

export interface ActivePromo {
  code: string;
  title: string;
  description: string;
  validUntil: string;
  whatsappMessage: string;
}

export interface CafeLocation {
  address: string;
  landmark: string;
  mapsUrl: string;
  mapPreviewImage: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface CafeProfile {
  name: string;
  handle: string;
  bio: string;
  avatar: string;
  whatsappNumber: string;
  siteUrl: string;
  location: CafeLocation;
  operatingHours: OperatingHourSlot[];
  activePromo: ActivePromo;
}

export type MainLinkIcon =
  "whatsapp" | "delivery" | "marketplace" | "menu" | "map";

export type SocialIcon = "instagram" | "tiktok" | "youtube" | "threads";

export interface MainActionLink {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  icon: MainLinkIcon;
  badge?: string;
  emphasis: "primary" | "default";
  external: boolean;
}

export interface SocialLinkItem {
  id: string;
  label: string;
  href: string;
  icon: SocialIcon;
}

export type MenuCategoryId = "kopi-susu" | "non-kopi" | "camilan" | "botolan";

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  price: number;
  image: string;
  description: string;
  tag?: string;
  bestSeller: boolean;
}

export const cafeProfile: CafeProfile = profileJson as CafeProfile;

export const mainActionLinks: MainActionLink[] =
  linksJson.mainLinks as MainActionLink[];

export const socialLinks: SocialLinkItem[] =
  linksJson.socialLinks as SocialLinkItem[];

export const menuCategories: MenuCategory[] =
  menuJson.categories as MenuCategory[];

export const menuItems: MenuItem[] = menuJson.items as MenuItem[];

export const bestSellerItems: MenuItem[] = menuItems.filter(
  (item) => item.bestSeller
);

export function formatRupiah(amount: number): string {
  return `Rp${amount.toLocaleString("id-ID")}`;
}
