import BackButton from "../components/BackButton.jsx";
import { usePost } from "../hooks.js";
import { AppLink } from "../routing.jsx";
import { formatDate, joinMeta, readingTime, splitParagraphs, splitTags } from "../utils.js";

export default function PostDetailPage({ id }) {
  const { data: post } = usePost(id);
  const meta = joinMeta(post.author, formatDate(post.publishedAt ?? post.createdAt), `${readingTime(post.content)} min read`);

  return (
    <article aria-labelledby="post-title" className="mx-auto max-w-2xl space-y-6">
      <div className="flex flex-wrap gap-3">
        <BackButton />
        <AppLink to="/" className="btn btn-secondary">
          All posts
        </AppLink>
      </div>

      <header className="space-y-3">
        {post.category && <p className="text-sm font-semibold text-indigo-800">{post.category}</p>}
        <h1 id="post-title" className="text-4xl font-bold leading-tight">
          {post.title}
        </h1>
        <p className="text-sm text-zinc-700">{meta}</p>
      </header>

      {post.featuredImage && <img src={post.featuredImage} alt="" className="w-full rounded-xl object-cover" />}

      {/* The post text is split into paragraphs at every blank line */}
      <div className="space-y-5 font-serif text-lg leading-8">
        {splitParagraphs(post.content).map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      {splitTags(post.tags).length > 0 && (
        <ul aria-label="Tags" className="flex flex-wrap gap-2">
          {splitTags(post.tags).map((tag) => (
            <li key={tag} className="rounded-full bg-indigo-100 px-3 py-1 text-sm font-semibold text-indigo-900">
              {tag}
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}
