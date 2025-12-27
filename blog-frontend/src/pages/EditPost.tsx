import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../api/axios";
import CreatePost from "./CreatePost";
import type { BackendPost } from "../types/Post";

export default function EditPost() {
  const { postId } = useParams();
  const navigate = useNavigate();

  const [post, setPost] = useState<BackendPost | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await api.get(`/posts/${postId}`);
        setPost(res.data.post || res.data);
      } catch (err) {
        console.error("Failed to load post");
        navigate("/profile");
      } finally {
        setLoading(false);
      }
    };

    fetchPost();
  }, [postId, navigate]);

  if (loading) {
    return <p className="text-muted">Loading post…</p>;
  }

  if (!post) return null;

  return (
    <CreatePost
      postId={post._id}
      initialData={post}
    />
  );
}
