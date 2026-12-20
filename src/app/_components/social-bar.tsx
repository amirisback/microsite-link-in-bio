import type { SocialIcon, SocialLinkItem } from "@/data/cafe-data";
import {
  InstagramIcon,
  ThreadsIcon,
  TikTokIcon,
  YouTubeIcon,
} from "@/app/_components/icons";

function renderSocialIcon(icon: SocialIcon) {
  switch (icon) {
    case "instagram":
      return <InstagramIcon className="size-5" />;
    case "tiktok":
      return <TikTokIcon className="size-5" />;
    case "youtube":
      return <YouTubeIcon className="size-5" />;
    case "threads":
      return <ThreadsIcon className="size-5" />;
  }
}

export interface SocialBarProps {
  items: SocialLinkItem[];
  heading: string;
}

export function SocialBar({ items, heading }: SocialBarProps) {
  return (
    <section aria-label={heading} className="pt-1 text-center">
      <p className="mb-2.5 text-xs font-semibold text-muted-foreground">
        {heading}
      </p>
      <div className="flex items-center justify-center gap-3">
        {items.map((social) => (
          <a
            key={social.id}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            title={social.label}
            className="inline-flex size-12 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-2xs transition-all duration-150 hover:border-primary/50 hover:bg-accent hover:text-accent-foreground active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
          >
            {renderSocialIcon(social.icon)}
          </a>
        ))}
      </div>
    </section>
  );
}
