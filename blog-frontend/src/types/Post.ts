export type BackendPost = {
    _id: string;
    title: string;
    content: string;

    categories: string[];
    tags: string[];

    author: string;

    appearance?: {
        preset?: "light" | "dark" | "blog";
        custom?: {
            fontSize?: number;
            fontColor?: string;
            backgroundColor?: string;
            textAlign?: "left" | "center" | "right" | "justify";
            lineHeight?: number;
        };
    };

    status: "draft" | "published" | "scheduled";
    media: { type: string; url: string }[];

    upvotes: number;
    downvotes: number;

    commentsCount: number;

    publishedAt?: string;
    createdAt: string;
    updatedAt: string;
};
