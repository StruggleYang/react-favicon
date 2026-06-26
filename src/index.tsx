import { type ImgHTMLAttributes } from "react";

export const FAVICON_RUN_BASE = "https://favicon.run";

/**
 * Build a favicon.run embed URL for a domain.
 *
 * @param domain site domain (e.g. "github.com"); a full URL is accepted and the host is used
 * @param size   square pixel size, clamped to the proxy's supported [16, 512] range; default 32
 */
export function faviconUrl(domain: string, size: number = 32): string {
  const host = String(domain ?? "")
    .trim()
    .replace(/^https?:\/\//i, "")
    .split("/")[0]
    .toLowerCase();
  const sz = Math.min(512, Math.max(16, Math.trunc(size) || 32));
  return `${FAVICON_RUN_BASE}/favicon?domain=${encodeURIComponent(host)}&sz=${sz}`;
}

export type FaviconProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src"> & {
  /** Site domain, e.g. "github.com". A full URL is accepted; the host is used. */
  domain: string;
  /** Square pixel size, clamped to 16–512. Also sets width/height. Default 32. */
  size?: number;
  /** Alt text. Defaults to `${domain} favicon`. */
  alt?: string;
};

/**
 * Render any website's favicon as an `<img>`, backed by the favicon.run CDN proxy.
 *
 * SSR-safe and framework-agnostic — works in Next.js, Vite, Remix, CRA, etc.
 * No API key, no setup: the icon is served from
 * `https://favicon.run/favicon?domain=…&sz=…` (edge-cached, CORS-open).
 */
export function Favicon({ domain, size = 32, alt, ...rest }: FaviconProps) {
  return (
    <img
      src={faviconUrl(domain, size)}
      alt={alt ?? `${domain} favicon`}
      width={size}
      height={size}
      loading="lazy"
      {...rest}
    />
  );
}
