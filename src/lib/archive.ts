import type { Olympiad, PortfolioTab, Project } from "@/data/portfolio";

/** Tabs of the portfolio in the order they are shown. */
export const PORTFOLIO_TABS: PortfolioTab[] = ["projects", "olympiads", "courses", "experience"];

/** Page with the full list of a portfolio tab. */
export const archiveSlug = (tab: PortfolioTab) => `all-${tab}`;

/** The link to that page on the home page; the way back leads to it. */
export const archiveLinkId = (tab: PortfolioTab) => `${tab}-archive-link`;

export const tabFromSlug = (slug: string) => PORTFOLIO_TABS.find((tab) => archiveSlug(tab) === slug);

/** The tab whose archive the visitor returns from, by the hash of the home page. */
export const tabFromHash = (hash: string) => PORTFOLIO_TABS.find((tab) => `#${archiveLinkId(tab)}` === hash);

/** Thumbnail of an entry: a picture, or a short label when there is none. */
export type Preview = { image?: string; label: string };

export function projectPreview({ media, tags }: Project): Preview {
  return { image: media?.type === "video" ? media.poster : media?.src, label: tags[0] };
}

export function olympiadPreview({ preview, tags }: Olympiad): Preview {
  return { image: preview, label: tags[0] };
}
