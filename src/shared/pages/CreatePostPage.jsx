import { Loader2 } from "lucide-react";
import BackButton from "../components/BackButton.jsx";
import { useCreatePost } from "../hooks.js";
import { useRouting } from "../routing.jsx";

const FIELDS = [
  { name: "title", label: "Title", required: true, maxLength: 500 },
  { name: "excerpt", label: "Short excerpt", as: "textarea", rows: 2, hint: "Shown on the home page card. Leave blank to use the start of your post." },
  { name: "content", label: "Content", required: true, as: "textarea", rows: 10, hint: "Leave a blank line between paragraphs." },
  { name: "author", label: "Author" },
  { name: "category", label: "Category" },
  { name: "tags", label: "Tags", hint: "Separate with commas." },
  { name: "featuredImage", label: "Featured image URL", type: "url" },
];

export default function CreatePostPage() {
  const navigate = useRouting().useAppNavigate();
  const { mutate, isPending, error } = useCreatePost();

  function handleSubmit(event) {
    event.preventDefault();
    // Trim every value and leave out empty ones, so optional fields are not sent as "".
    const entries = [...new FormData(event.currentTarget)].map(([key, value]) => [key, value.trim()]);
    const payload = Object.fromEntries(entries.filter(([, value]) => value !== ""));
    mutate(payload, { onSuccess: (post) => navigate(`/posts/${post.id}`) });
  }

  return (
    <section aria-labelledby="create-heading" className="mx-auto max-w-2xl space-y-6">
      <BackButton />
      <h1 id="create-heading" className="text-4xl font-bold">
        Write a post
      </h1>
      <p className="text-zinc-700">Posts are saved to a shared public API, so everyone can see what you publish.</p>

      <form onSubmit={handleSubmit} className="space-y-5 rounded-xl bg-white p-6 ring-1 ring-zinc-200">
        {FIELDS.map(({ name, label, as: Tag = "input", hint, required, ...rest }) => (
          <div key={name}>
            <label htmlFor={`field-${name}`} className="mb-1 block text-sm font-semibold">
              {label}
              {required && <span className="text-red-800"> (required)</span>}
            </label>
            <Tag id={`field-${name}`} name={name} required={required} aria-describedby={hint ? `hint-${name}` : undefined} className="input" {...rest} />
            {hint && (
              <p id={`hint-${name}`} className="mt-1 text-sm text-zinc-700">
                {hint}
              </p>
            )}
          </div>
        ))}

        <div>
          <label htmlFor="field-status" className="mb-1 block text-sm font-semibold">
            Status
          </label>
          <select id="field-status" name="status" defaultValue="PUBLISHED" className="input">
            <option value="PUBLISHED">Published</option>
            <option value="DRAFT">Draft</option>
          </select>
        </div>

        {error && (
          <p role="alert" className="rounded-md bg-red-50 p-3 text-sm font-semibold text-red-900">
            Could not save your post. {error.message}
          </p>
        )}

        <button type="submit" className="btn btn-primary" disabled={isPending}>
          {isPending && <Loader2 className="animate-spin" size={16} aria-hidden="true" />}
          {isPending ? "Publishing…" : "Publish post"}
        </button>
      </form>
    </section>
  );
}
