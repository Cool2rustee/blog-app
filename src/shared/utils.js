export function formatDate(value) {
  const date = value ? new Date(value) : null;
  return date && !Number.isNaN(date.getTime())
    ? date.toLocaleDateString(undefined, { dateStyle: "medium" })
    : "";
}

export const readingTime = (text = "") => Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200));

export function makeExcerpt(post, maxLength = 140) {
  if (post.excerpt) return post.excerpt;
  const text = post.content.replace(/\s+/g, " ").trim();
  return text.length > maxLength ? `${text.slice(0, maxLength).trimEnd()}…` : text;
}

export const splitParagraphs = (text = "") => text.split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);

export const splitTags = (tags) => (tags ? tags.split(",").map((tag) => tag.trim()).filter(Boolean) : []);

// "Ada Lovelace" + "2026-01-02" + "5 min read" -> one line, skipping anything missing
export const joinMeta = (...parts) => parts.filter(Boolean).join(" • ");
