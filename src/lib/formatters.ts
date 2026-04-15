export function formatPrice(price: number): string {
  if (price >= 10_000_000) {
    const cr = price / 10_000_000;
    return `\u20B9${cr % 1 === 0 ? cr.toFixed(0) : cr.toFixed(1)} Cr`;
  }
  if (price >= 100_000) {
    const lac = price / 100_000;
    return `\u20B9${lac % 1 === 0 ? lac.toFixed(0) : lac.toFixed(1)} Lac`;
  }
  return `\u20B9${price.toLocaleString("en-IN")}`;
}

export function formatPriceShort(price: number): string {
  if (price >= 10_000_000) return `${(price / 10_000_000).toFixed(1)}Cr`;
  if (price >= 100_000) return `${(price / 100_000).toFixed(0)}L`;
  return `${(price / 1000).toFixed(0)}K`;
}

export function formatArea(area: number): string {
  return `${area.toLocaleString("en-IN")} sq.ft`;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffDays === 0) return "Today";
  if (diffDays === 1) return "Yesterday";
  if (diffDays < 7) return `${diffDays} days ago`;
  if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
  if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}
