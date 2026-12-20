export interface MicrositeFooterProps {
  copyright: string;
  tagline: string;
}

export function MicrositeFooter({ copyright, tagline }: MicrositeFooterProps) {
  return (
    <footer className="mt-2 border-t border-border/70 pt-4 text-center">
      <p className="text-[11px] font-medium text-muted-foreground">{tagline}</p>
      <p className="mt-1 text-[11px] text-muted-foreground/80">{copyright}</p>
    </footer>
  );
}
