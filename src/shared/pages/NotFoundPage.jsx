import BackButton from "../components/BackButton.jsx";
import { AppLink } from "../routing.jsx";

export default function NotFoundPage() {
  return (
    <section aria-labelledby="not-found-heading" className="mx-auto max-w-md rounded-xl bg-white p-10 text-center ring-1 ring-zinc-200">
      <p className="font-serif text-6xl font-bold text-indigo-800" aria-hidden="true">
        404
      </p>
      <h1 id="not-found-heading" className="mt-2 text-3xl font-bold">
        Page not found
      </h1>
      <p className="mt-2 text-zinc-700">The page you are looking for doesn't exist or has moved.</p>
      <div className="mt-6 flex justify-center gap-3">
        <BackButton />
        <AppLink to="/" className="btn btn-primary">
          Go home
        </AppLink>
      </div>
    </section>
  );
}
