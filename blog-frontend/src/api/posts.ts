import api from "./axios";

export const PostAPI = {
  create: (data: FormData | object) =>
    api.post("/posts", data),

  update: (postId: string, data: object) =>
    api.put(`/posts/${postId}`, data),

  delete: (postId: string) =>
    api.delete(`/posts/${postId}`),

  publish: (postId: string) =>
    api.put(`/posts/${postId}/publish`),

  upvote: (postId: string) =>
    api.put(`/posts/${postId}/upvote`),

  downvote: (postId: string) =>
    api.put(`/posts/${postId}/downvote`),

  myPosts: () =>
    api.get("/posts/me"),

  myDrafts: () =>
    api.get("/posts/me/drafts"),



};
