import { useEffect, useState } from "react";
import api from "../api/axios";

type Props = {
  tags: string[];
  setTags: (tags: string[]) => void;
};

export default function TagSelect({ tags, setTags }: Props) {
  const [allTags, setAllTags] = useState<string[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    api.get("/tags").then((res) => {
      setAllTags(res.data.tags.map((t: any) => t.name));
    });
  }, []);

  const addTag = (tag: string) => {
    if (tags.includes(tag)) return;
    setTags([...tags, tag]);
    setInput("");
  };

  const removeTag = (tag: string) => {
    setTags(tags.filter((t) => t !== tag));
  };

  return (
    <div>
      <label className="block text-sm font-medium mb-1">Tags</label>

      {/* Selected tags */}
      <div className="flex flex-wrap gap-2 mb-2">
        {tags.map((tag) => (
          <span
            key={tag}
            onClick={() => removeTag(tag)}
            className="px-2 py-1 text-xs bg-primary/10 text-primary rounded cursor-pointer"
          >
            #{tag} ✕
          </span>
        ))}
      </div>

      {/* Input */}
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && input.trim()) {
            e.preventDefault();
            addTag(input.trim());
          }
        }}
        placeholder="Type and press Enter"
        className="w-full border px-3 py-2 rounded-md"
      />

      {/* Suggestions */}
      <div className="flex flex-wrap gap-2 mt-2">
        {allTags
          .filter(
            (t) =>
              t.toLowerCase().includes(input.toLowerCase()) &&
              !tags.includes(t)
          )
          .slice(0, 6)
          .map((tag) => (
            <span
              key={tag}
              onClick={() => addTag(tag)}
              className="px-2 py-1 text-xs border rounded cursor-pointer hover:bg-gray-100"
            >
              #{tag}
            </span>
          ))}
      </div>
    </div>
  );
}
