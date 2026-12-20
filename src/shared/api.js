// All API code lives here (docs: https://api.oluwasetemi.dev/reference).
const BASE_URL = import.meta.env.VITE_API_URL ?? "https://api.oluwasetemi.dev";
export const POSTS_PER_PAGE = 9;

export class ApiError extends Error {
  constructor(message, status) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

async function readError(response) {
  if (response.status === 404) return "We couldn't find that post.";
  try {
    const body = await response.json();
    const issue = body?.error?.issues?.[0];
    if (issue) return `${issue.path?.join(".") || "Input"}: ${issue.message}`;
    if (body?.message) return body.message;
  } catch {
    // Response had no JSON body; use the generic message below.
  }
  return `The server responded with status ${response.status}.`;
}

// Pass a body to send a POST request; otherwise it is a GET.
async function request(path, body) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, {
      method: body ? "POST" : "GET",
      headers: { Accept: "application/json", ...(body && { "Content-Type": "application/json" }) },
      body: body ? JSON.stringify(body) : undefined,
    });
  } catch {
    throw new ApiError("Network error. Check your internet connection.", 0);
  }
  if (!response.ok) throw new ApiError(await readError(response), response.status);
  return response.json();
}

// GET /posts returns { data: [...], meta: { page, hasNextPage, ... } } (or a bare array).
export async function fetchPosts(page) {
  const payload = await request(`/posts?page=${page}&limit=${POSTS_PER_PAGE}`);
  return Array.isArray(payload) ? { data: payload, meta: { page, hasNextPage: false } } : payload;
}

export const fetchPost = (id) => request(`/posts/${encodeURIComponent(id)}`);

export const createPost = (input) => request("/posts", input);
