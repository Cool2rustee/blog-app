import { AppLink } from "../routing.jsx";
import { formatDate, joinMeta, makeExcerpt, readingTime } from "../utils.js";

export default function PostCard({ post }) {
  const meta = joinMeta(post.author, formatDate(post.createdAt), `${readingTime(post.content)} min read`);
  return (
    <article className="relative flex flex-col gap-3 rounded-xl bg-white p-6 ring-1 ring-zinc-200 transition hover:-translate-y-0.5 hover:shadow-md focus-within:ring-2 focus-within:ring-indigo-800 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {(post.category || post.status !== "PUBLISHED") && (
        <p className="text-sm font-semibold text-indigo-800">
          {post.category}
          {post.status !== "PUBLISHED" && <span className="ml-2 rounded bg-amber-100 px-2 py-0.5 text-amber-900">{post.status}</span>}
        </p>
      )}
      <h2 className="text-xl font-bold leading-snug">
        {/* The ::after makes the whole card clickable while keeping one real link for screen readers */}
        <AppLink to={`/posts/${post.id}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
          {post.title}
        </AppLink>
      </h2>
      <p className="line-clamp-3 text-zinc-700">{makeExcerpt(post)}</p>
      <p className="mt-auto pt-2 text-sm text-zinc-700">{meta}</p>
    </article>
  );
}
