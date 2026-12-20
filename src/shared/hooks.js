import { useMutation, useQueryClient, useSuspenseInfiniteQuery, useSuspenseQuery } from "@tanstack/react-query";
import { createPost, fetchPost, fetchPosts } from "./api.js";

// "Suspense" queries pause rendering while loading, so <Suspense> shows the spinner
// and the Error Boundary catches failures. Components never check isLoading themselves.
export const usePosts = () =>
  useSuspenseInfiniteQuery({
    queryKey: ["posts", "list"],
    queryFn: ({ pageParam }) => fetchPosts(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage) => (lastPage.meta?.hasNextPage ? lastPage.meta.page + 1 : undefined),
  });

export const usePost = (id) =>
  useSuspenseQuery({ queryKey: ["posts", "detail", id], queryFn: () => fetchPost(id) });

export function useCreatePost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: createPost,
    onSuccess: (post) => {
      queryClient.setQueryData(["posts", "detail", post.id], post);
      queryClient.invalidateQueries({ queryKey: ["posts", "list"] });
    },
  });
}
