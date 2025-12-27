import { useEffect, useState } from "react";
import api from "../api/axios";

type Props = {
  categories: string[];
  setCategories: React.Dispatch<React.SetStateAction<string[]>>;
};

export default function CategorySelect({
  categories,
  setCategories,
}: Props) {
  const [allCategories, setAllCategories] = useState<string[]>([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    api.get("/categories").then((res) => {
      setAllCategories(
        (res.data.categories || res.data).map(
          (c: any) => c.name
        )
      );
    });
  }, []);

  const addCategory = (category: string) => {
    if (categories.includes(category)) return;
    setCategories([...categories, category]);
    setInput("");
  };

  const removeCategory = (category: string) => {
    setCategories(categories.filter((c) => c !== category));
  };

  return (
    <div>
      <label className="block text-sm font-medium mb-1">
        Categories
      </label>

      {/* Selected categories */}
      <div className="flex flex-wrap gap-2 mb-2">
        {categories.map((cat) => (
          <span
            key={cat}
            onClick={() => removeCategory(cat)}
            className="px-2 py-1 text-xs bg-secondary/10 text-secondary rounded cursor-pointer"
          >
            {cat} ✕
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
            addCategory(input.trim());
          }
        }}
        placeholder="Type and press Enter"
        className="w-full border px-3 py-2 rounded-md"
      />

      {/* Suggestions */}
      <div className="flex flex-wrap gap-2 mt-2">
        {allCategories
          .filter(
            (c) =>
              c.toLowerCase().includes(input.toLowerCase()) &&
              !categories.includes(c)
          )
          .slice(0, 6)
          .map((cat) => (
            <span
              key={cat}
              onClick={() => addCategory(cat)}
              className="px-2 py-1 text-xs border rounded cursor-pointer hover:bg-gray-100"
            >
              {cat}
            </span>
          ))}
      </div>
    </div>
  );
}
