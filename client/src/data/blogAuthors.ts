import { blogPosts } from "./blogPosts";

/* Demo portraits; swap for real photos when available. Authors without one get initials. */
export const AUTHOR_PHOTOS: Record<string, string> = {
  "Rahul Sharma": "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=500",
  "Abhijeet": "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=500",
};

const AVATAR_COLORS = ["#2F5BEA", "#7C3AED", "#FF6B4A", "#1A9A5B"];

export type BlogAuthor = { name: string; role: string; count: number; categories: string[] };

/** Authors from the posts, most articles first. */
export const BLOG_AUTHORS: BlogAuthor[] = (() => {
  const map = new Map<string, BlogAuthor>();
  blogPosts.forEach((p) => {
    const a = map.get(p.author.name) ?? { name: p.author.name, role: p.author.role, count: 0, categories: [] };
    a.count += 1;
    if (!a.categories.includes(p.category)) a.categories.push(p.category);
    map.set(p.author.name, a);
  });
  return Array.from(map.values()).sort((a, b) => b.count - a.count);
})();

export const authorColor = (name: string) =>
  AVATAR_COLORS[Math.max(0, BLOG_AUTHORS.findIndex((a) => a.name === name)) % AVATAR_COLORS.length];

export const authorInitials = (name: string) =>
  name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase();

export const getAuthor = (name: string) => BLOG_AUTHORS.find((a) => a.name === name);
