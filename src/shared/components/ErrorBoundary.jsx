import { Component } from "react";
import { TriangleAlert } from "lucide-react";
import { AppLink } from "../routing.jsx";

export function ErrorFallback({ error, onRetry }) {
  const notFound = error?.status === 404;
  return (
    <div role="alert" className="rounded-xl bg-white p-6 ring-1 ring-red-300">
      <h1 className="flex items-center gap-2 text-2xl font-bold text-red-800">
        <TriangleAlert aria-hidden="true" /> {notFound ? "Post not found" : "Something went wrong"}
      </h1>
      <p className="mt-2 text-zinc-700">{error?.message ?? "An unexpected error happened."}</p>
      <div className="mt-4 flex flex-wrap gap-3">
        {!notFound && (
          <button type="button" className="btn btn-primary" onClick={onRetry}>
            Try again
          </button>
        )}
        <AppLink to="/" className="btn btn-secondary">
          Back to home
        </AppLink>
      </div>
    </div>
  );
}

// Error boundaries must be class components. It catches errors thrown while rendering
// (including failed data loads) and shows ErrorFallback instead of a blank page.
export default class ErrorBoundary extends Component {
  state = { error: null };

  static getDerivedStateFromError(error) {
    return { error };
  }

  componentDidUpdate(prevProps) {
    // Clear the error when the visitor navigates to another page.
    if (this.state.error && prevProps.resetKey !== this.props.resetKey) this.reset();
  }

  reset = () => {
    this.props.onReset?.();
    this.setState({ error: null });
  };

  render() {
    return this.state.error ? <ErrorFallback error={this.state.error} onRetry={this.reset} /> : this.props.children;
  }
}
