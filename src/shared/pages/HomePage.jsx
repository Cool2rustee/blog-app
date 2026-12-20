import { Loader2 } from "lucide-react";
import PostCard from "../components/PostCard.jsx";
import { usePosts } from "../hooks.js";
import { AppLink } from "../routing.jsx";

export default function HomePage() {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage } = usePosts();
  const posts = data.pages.flatMap((page) => page.data);

  return (
    <section aria-labelledby="home-heading" className="space-y-8">
      <div>
        <h1 id="home-heading" className="text-4xl font-bold">
          Latest posts
        </h1>
        <p className="mt-2 text-zinc-700">Stories and ideas from our writers.</p>
      </div>

      {posts.length === 0 ? (
        <p className="rounded-xl bg-white p-6 ring-1 ring-zinc-200">
          No posts yet. <AppLink to="/posts/new" className="font-semibold text-indigo-900 underline">Write the first one.</AppLink>
        </p>
      ) : (
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <li key={post.id} className="flex">
              <div className="flex-1 [&>article]:h-full">
                <PostCard post={post} />
              </div>
            </li>
          ))}
        </ul>
      )}

      {hasNextPage && (
        <div className="text-center">
          <button type="button" className="btn btn-secondary" onClick={() => fetchNextPage()} disabled={isFetchingNextPage}>
            {isFetchingNextPage && <Loader2 className="animate-spin" size={16} aria-hidden="true" />}
            {isFetchingNextPage ? "Loading…" : "Load more posts"}
          </button>
        </div>
      )}
    </section>
  );
}
