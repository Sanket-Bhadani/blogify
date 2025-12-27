import { useEffect, useState } from "react";
import { PostAPI } from "../api/posts";
import type { BackendPost } from "../types/Post";
import { useNavigate } from "react-router-dom";

export default function Profile() {
    const navigate = useNavigate();

    const [drafts, setDrafts] = useState<BackendPost[]>([]);
    const [posts, setPosts] = useState<BackendPost[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const [draftRes, postRes] = await Promise.all([
                    PostAPI.myDrafts(),
                    PostAPI.myPosts(),
                ]);

                setDrafts(draftRes.data.posts || draftRes.data);
                setPosts(
                    (postRes.data.posts || postRes.data).map((p: any) => ({
                        ...p,
                        upvotes: Array.isArray(p.upvotes)
                            ? p.upvotes.length
                            : p.upvotes ?? 0,
                        downvotes: Array.isArray(p.downvotes)
                            ? p.downvotes.length
                            : p.downvotes ?? 0,
                    }))
                );
            } catch (err) {
                console.error("Failed to load profile data");
            } finally {
                setLoading(false);
            }
        };

        loadData();
    }, []);

    return (
        <div className="space-y-8">
            {/* Header */}
            <div>
                <h2 className="text-3xl font-bold tracking-tight">
                    My Dashboard
                </h2>
                <p className="text-muted mt-1">
                    Manage your posts, track performance, and view analytics.
                </p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="border border-border rounded-xl p-6">
                    <p className="text-sm text-muted">Total Posts</p>
                    <p className="text-2xl font-bold">{posts.length}</p>
                </div>

                <div className="border border-border rounded-xl p-6">
                    <p className="text-sm text-muted">Total Upvotes</p>
                    <p className="text-2xl font-bold">
                        {posts.reduce((sum, p) => sum + p.upvotes, 0)}
                    </p>
                </div>

                <div className="border border-border rounded-xl p-6">
                    <p className="text-sm text-muted">Total Comments</p>
                    <p className="text-2xl font-bold">
                        {posts.reduce((sum, p) => sum + p.commentsCount, 0)}
                    </p>
                </div>
            </div>

            {/* Drafts */}
            <div>
                <h3 className="text-xl font-semibold mb-4">My Drafts</h3>

                {loading && (
                    <p className="text-sm text-muted">Loading drafts…</p>
                )}

                {!loading && drafts.length === 0 && (
                    <p className="text-sm text-muted">You have no drafts.</p>
                )}

                <div className="space-y-4">
                    {drafts.map((post) => (
                        <div
                            key={post._id}
                            className="border border-border p-4 rounded-md hover:shadow-sm transition"
                        >
                            <p className="font-medium">{post.title}</p>

                            <div className="flex gap-4 mt-2 text-sm">
                                <button
                                    onClick={() =>
                                        navigate(`/edit/${post._id}`)
                                    }
                                    className="text-primary hover:underline"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={async () => {
                                        await PostAPI.publish(post._id);
                                        setDrafts((d) =>
                                            d.filter((p) => p._id !== post._id)
                                        );
                                    }}
                                    className="text-green-600 hover:underline"
                                >
                                    Publish
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Published Posts */}
            <div>
                <h3 className="text-xl font-semibold mb-4">
                    My Published Posts
                </h3>

                {posts.length === 0 && (
                    <p className="text-sm text-muted">
                        You have not published any posts yet.
                    </p>
                )}

                <div className="space-y-4">
                    {posts.map((post) => (
                        <div
                            key={post._id}
                            className="border border-border p-4 rounded-md hover:shadow-sm transition"
                        >
                            <p className="font-medium">{post.title}</p>

                            <div className="flex gap-4 mt-2 text-sm">
                                <button
                                    onClick={() =>
                                        navigate(`/edit/${post._id}`)
                                    }
                                    className="text-primary hover:underline"
                                >
                                    Edit
                                </button>

                                <button
                                    onClick={async () => {
                                        await PostAPI.delete(post._id);
                                        setPosts((p) =>
                                            p.filter((x) => x._id !== post._id)
                                        );
                                    }}
                                    className="text-red-600 hover:underline"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
