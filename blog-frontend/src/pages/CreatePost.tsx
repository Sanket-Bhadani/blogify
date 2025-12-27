import { useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import TagSelect from "../components/TagSelect";
import CategorySelect from "../components/CategorySelect";
import type { BackendPost } from "../types/Post";

type CreatePostProps = {
    postId?: string;
    initialData?: BackendPost;
};

export default function CreatePost({ postId, initialData }: CreatePostProps) {
    const navigate = useNavigate();

    /* ---------------- Form state ---------------- */
    const [title, setTitle] = useState(initialData?.title || "");
    const [content, setContent] = useState(initialData?.content || "");
    const [tags, setTags] = useState<string[]>(initialData?.tags || []);
    const [categories, setCategories] = useState<string[]>(
        initialData?.categories || []
    );

    const [status, setStatus] = useState<"draft" | "published" | "scheduled">(
        initialData?.status || "draft"
    );

    const [scheduleAt, setScheduleAt] = useState(
        initialData?.publishedAt
            ? new Date(initialData.publishedAt).toISOString().slice(0, 16)
            : ""
    );

    /* ---------------- Appearance ---------------- */
    const [preset, setPreset] = useState<"light" | "dark" | "blog">(
        initialData?.appearance?.preset || "light"
    );

    const [custom, setCustom] = useState({
        fontSize: initialData?.appearance?.custom?.fontSize || 16,
        fontColor: initialData?.appearance?.custom?.fontColor || "#000000",
        backgroundColor:
            initialData?.appearance?.custom?.backgroundColor || "#ffffff",
        textAlign: initialData?.appearance?.custom?.textAlign || "left",
        lineHeight: initialData?.appearance?.custom?.lineHeight || 1.6,
    });

    /* ---------------- Submit ---------------- */
    const handleSubmit = async () => {
        console.log("Submit clicked");

        try {
            const payload = {
                title,
                content,
                tags,
                categories,
                status,
                publishedAt:
                    status === "scheduled" && scheduleAt
                        ? scheduleAt
                        : undefined,
                appearance: {
                    preset,
                    custom,
                },
            };

            console.log("PAYLOAD 👉", payload);

            if (postId) {
                await api.put(`/posts/${postId}`, payload);
            } else {
                await api.post("/posts", payload);
            }

            navigate("/profile");
        } catch (err) {
            console.error("Failed to save post", err);
        }
    };

    return (
        <form
            className="max-w-3xl mx-auto space-y-6"
            onSubmit={(e) => {
                e.preventDefault();
                handleSubmit();
            }}
        >
            <h2 className="text-3xl font-bold">
                {postId ? "Edit Post" : "Create Post"}
            </h2>

            {/* Title */}
            <input
                className="w-full border rounded-md px-3 py-2"
                placeholder="Post title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            {/* Content */}
            <textarea
                className="w-full border rounded-md px-3 py-2 min-h-[200px]"
                placeholder="Write your content..."
                value={content}
                onChange={(e) => setContent(e.target.value)}
            />

            {/* Tags */}
            <TagSelect tags={tags} setTags={setTags} />

            {/* Categories */}
            <CategorySelect
                categories={categories}
                setCategories={setCategories}
            />

            {/* Appearance */}
            <div className="border rounded-md p-4 space-y-4">
                <h3 className="font-semibold">Appearance</h3>

                {/* Preset */}
                <div>
                    <label className="text-sm block mb-1">Preset</label>
                    <select
                        value={preset}
                        onChange={(e) => setPreset(e.target.value as any)}
                        className="border px-3 py-2 rounded-md"
                    >
                        <option value="light">Light</option>
                        <option value="dark">Dark</option>
                        <option value="blog">Blog</option>
                    </select>
                </div>

                {/* Custom */}
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="text-sm">Font Size</label>
                        <input
                            type="number"
                            min={12}
                            max={32}
                            value={custom.fontSize}
                            onChange={(e) => {
                                const value = Number(e.target.value);
                                setCustom({
                                    ...custom,
                                    fontSize: Math.min(32, Math.max(12, value)),
                                });
                            }}
                            className="border w-full px-2 py-1 rounded"
                        />
                        <p className="text-xs text-muted">
                            Font size allowed: 12–32px
                        </p>
                    </div>

                    <div>
                        <label className="text-sm">Line Height</label>
                        <input
                            type="number"
                            step="0.1"
                            min={1}
                            max={2.5}
                            value={custom.lineHeight}
                            onChange={(e) => {
                                const value = Number(e.target.value);
                                setCustom({
                                    ...custom,
                                    lineHeight: Math.min(
                                        2.5,
                                        Math.max(1, value)
                                    ),
                                });
                            }}
                            className="border w-full px-2 py-1 rounded"
                        />
                    </div>

                    <div>
                        <label className="text-sm">Text Align</label>
                        <select
                            value={custom.textAlign}
                            onChange={(e) =>
                                setCustom({
                                    ...custom,
                                    textAlign: e.target.value as any,
                                })
                            }
                            className="border w-full px-2 py-1 rounded"
                        >
                            <option value="left">Left</option>
                            <option value="center">Center</option>
                            <option value="right">Right</option>
                            <option value="justify">Justify</option>
                        </select>
                    </div>

                    <div>
                        <label className="text-sm">Font Color</label>
                        <input
                            type="color"
                            value={custom.fontColor}
                            onChange={(e) =>
                                setCustom({
                                    ...custom,
                                    fontColor: e.target.value,
                                })
                            }
                            className="w-full h-9"
                        />
                    </div>

                    <div>
                        <label className="text-sm">Background</label>
                        <input
                            type="color"
                            value={custom.backgroundColor}
                            onChange={(e) =>
                                setCustom({
                                    ...custom,
                                    backgroundColor: e.target.value,
                                })
                            }
                            className="w-full h-9"
                        />
                    </div>
                </div>
            </div>

            {/* Status */}
            <div className="flex gap-4 items-center">
                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as any)}
                    className="border px-3 py-2 rounded-md"
                >
                    <option value="draft">Save as Draft</option>
                    <option value="published">Publish Now</option>
                    <option value="scheduled">Schedule</option>
                </select>

                {status === "scheduled" && (
                    <input
                        type="datetime-local"
                        value={scheduleAt}
                        onChange={(e) => setScheduleAt(e.target.value)}
                        className="border px-3 py-2 rounded-md"
                    />
                )}
            </div>

            {/* Submit */}
            <button
                type="submit"
                className="bg-primary text-white px-6 py-2 rounded-md hover:bg-indigo-600 transition"
            >
                {postId ? "Update Post" : "Save Post"}
            </button>
        </form>
    );
}
