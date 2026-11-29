/**
 * The path line under a Related link's label: a root-relative href as it is,
 * an external one without its leading `http://` or `https://`.
 */
export default function formatLinkPath(href: string): string {
  if (href.startsWith("/")) return href;
  return href.replace(/^https?:\/\//, "");
}
