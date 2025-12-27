import { useEffect, useState } from "react";
import api from "../api/axios";
import PostCard from "../components/PostCard";
import type { BackendPost } from "../types/Post";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const [posts, setPosts] = useState<BackendPost[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchFeed = async () => {
      try {
        setLoading(true);
        const res = await api.get("/feed");

        setPosts(res.data.posts || []);
      } catch (err) {
        setError("Failed to load feed");
      } finally {
        setLoading(false);
      }
    };

    fetchFeed();
  }, []);

  if (loading) {
    return <p className="text-muted">Loading feed...</p>;
  }

  if (error) {
    return <p className="text-red-600">{error}</p>;
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">
          Home Feed
        </h2>
        <p className="text-muted mt-1">
          Discover thoughts, ideas, and stories from the community.
        </p>
      </div>

      {/* Feed */}
      <div className="space-y-6">
        {posts.map((post) => (
          <PostCard
            key={post._id}
            postId={post._id}
            title={post.title}
            excerpt={post.content}
            author={post.author}
            date={new Date(post.createdAt).toLocaleDateString()}
            tags={post.tags}
            categories={post.categories}
            upvotes={post.upvotes}
            downvotes={post.downvotes}
            comments={post.commentsCount}
            appearance={post.appearance}
            onVoteUpdate={(up, down) => {
              setPosts((prev) =>
                prev.map((p) =>
                  p._id === post._id
                    ? { ...p, upvotes: up, downvotes: down }
                    : p
                )
              );
            }}
            onOpenComments={() =>
              navigate(`/post/${post._id}`)
            }
          />
        ))}
      </div>
    </div>
  );
}
