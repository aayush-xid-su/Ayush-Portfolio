import { BlogPost } from "../types";

/**
 * ============================================================================
 * BLOG POSTS REPOSITORY (MARKDOWN AUTO-LOADER)
 * ============================================================================
 * 
 * OPTION 1 IMPLEMENTED: STANDARD MARKDOWN FILES (.md)
 * 
 * You no longer need to write TypeScript code to add blog posts!
 * Simply create standard Markdown files inside `/src/content/blogs/`.
 * 
 * Each `.md` file automatically gets loaded, parsed, and displayed on the site.
 * See `/src/content/blogs/README.md` for full instructions.
 * ============================================================================
 */

function parseFrontmatter(raw: string): { meta: Record<string, string>; content: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { meta: {}, content: raw };
  const metaLines = match[1].split(/\r?\n/);
  const meta: Record<string, string> = {};
  for (const line of metaLines) {
    const idx = line.indexOf(':');
    if (idx !== -1) {
      const key = line.slice(0, idx).trim();
      const val = line.slice(idx + 1).trim().replace(/^["']|["']$/g, '');
      meta[key] = val;
    }
  }
  return { meta, content: match[2].trim() };
}

// Dynamically load all Markdown files from /src/content/blogs/
const markdownFiles = import.meta.glob('../content/blogs/*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

const loadedPosts: BlogPost[] = Object.entries(markdownFiles)
  .filter(([filepath]) => !filepath.toLowerCase().endsWith('readme.md'))
  .map(([filepath, rawContent]) => {
    const filename = filepath.split('/').pop()?.replace('.md', '') || 'post';
    const { meta, content } = parseFrontmatter(rawContent);

    return {
      id: meta.id || filename,
      title: meta.title || "Untitled Article",
      publishedDate: meta.publishedDate || meta.date || "JUNE 2026",
      readTime: meta.readTime || "5 min read",
      category: meta.category || "GENERAL",
      summary: meta.summary || content.slice(0, 120) + "...",
      content: content,
      order: meta.order !== undefined ? parseInt(meta.order, 10) : 999,
    };
  });

loadedPosts.sort((a, b) => (a.order ?? 999) - (b.order ?? 999));

// Fallback in case no Markdown files are found
const fallbackPosts: BlogPost[] = [
  {
    id: "hmac",
    title: "Understanding HMAC Internals Through Webhook Verification in Go",
    publishedDate: "MAY 20, 2026",
    readTime: "6 min read",
    category: "CRYPTOGRAPHY",
    summary: "Explore the cryptography behind Hash-based Message Authentication Codes (HMAC) and how to implement safe webhook verification in Go.",
    content: "### HMAC Cryptographic Signatures\n\nWhen receiving webhook payloads from third-party services..."
  }
];

export const posts: BlogPost[] = loadedPosts.length > 0 ? loadedPosts : fallbackPosts;
