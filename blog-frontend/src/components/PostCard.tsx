import { useState } from "react";
import { PostAPI } from "../api/posts";

type Appearance = {
  preset?: "light" | "dark" | "blog";
  custom?: {
    fontSize?: number;
    fontColor?: string;
    backgroundColor?: string;
    textAlign?: "left" | "center" | "right" | "justify";
    lineHeight?: number;
  };
};

type PostCardProps = {
  postId: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  tags: string[];
  categories: string[];
  upvotes: number;
  downvotes: number;
  comments: number;
  image?: string;
  appearance?: Appearance;
  onVoteUpdate?: (up: number, down: number) => void;
  onOpenComments?: () => void;
};

const PRESET_WRAPPERS = {
  light: "bg-white text-gray-900",
  dark: "bg-[#0b0b0b] text-gray-100",
  blog: "bg-gray-50 text-gray-900",
};

export default function PostCard({
  postId,
  title,
  excerpt,
  author,
  date,
  tags,
  categories,
  upvotes,
  downvotes,
  comments,
  image,
  appearance,
  onVoteUpdate,
  onOpenComments,
}: PostCardProps) {
  const [voting, setVoting] = useState(false);

  const preset = appearance?.preset || "light";

  const imageUrl =
    image || `https://picsum.photos/seed/${postId}/900/450`;

  const handleUpvote = async () => {
    if (voting) return;
    setVoting(true);
    try {
      const res = await PostAPI.upvote(postId);
      onVoteUpdate?.(res.data.upvotes, res.data.downvotes);
    } finally {
      setVoting(false);
    }
  };

  const handleDownvote = async () => {
    if (voting) return;
    setVoting(true);
    try {
      const res = await PostAPI.downvote(postId);
      onVoteUpdate?.(res.data.upvotes, res.data.downvotes);
    } finally {
      setVoting(false);
    }
  };

  return (
    <article
      className={`rounded-xl overflow-hidden border border-border shadow-sm hover:shadow-md transition ${PRESET_WRAPPERS[preset]}`}
    >
      {/* IMAGE HEADER */}
      <div className="relative h-56">
        <img
          src={imageUrl}
          alt={title}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/55" />

        {/* Header Content */}
        <div className="absolute bottom-4 left-4 right-4 text-white">
          <h3 className="text-lg font-semibold leading-snug line-clamp-2">
            {title}
          </h3>
          <p className="text-xs opacity-80 mt-1">
            {author} · {date}
          </p>
        </div>
      </div>

      {/* BODY */}
      <div className="p-5 space-y-4">
        <p
          className="text-sm leading-relaxed line-clamp-3"
          style={{
            fontSize: appearance?.custom?.fontSize,
            textAlign: appearance?.custom?.textAlign,
            lineHeight: appearance?.custom?.lineHeight,
          }}
        >
          {excerpt}
        </p>

        {/* TAGS */}
        {(tags.length > 0 || categories.length > 0) && (
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <span
                key={c}
                className="text-xs px-3 py-1 rounded-full bg-gray-200/60 text-gray-700"
              >
                {c}
              </span>
            ))}
            {tags.map((t) => (
              <span
                key={t}
                className="text-xs px-3 py-1 rounded-full bg-indigo-100 text-indigo-700"
              >
                #{t}
              </span>
            ))}
          </div>
        )}

        {/* ACTION BAR */}
        <div className="pt-3 border-t border-border flex items-center justify-between text-sm text-gray-500">
          <div className="flex gap-6">
            <button onClick={handleUpvote} className="hover:text-green-600">
              ▲ {upvotes}
            </button>
            <button onClick={handleDownvote} className="hover:text-red-600">
              ▼ {downvotes}
            </button>
            <button onClick={onOpenComments} className="hover:text-indigo-600">
              💬 {comments}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
