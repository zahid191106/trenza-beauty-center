export type BlogContentBlock =
  | {
      type: 'heading';
      level: 2 | 3;
      text: string;
    }
  | {
      type: 'paragraph' | 'quote';
      text: string;
    }
  | {
      type: 'bulletList' | 'numberList';
      items: string[];
    }
  | {
      type: 'table';
      headers: string[];
      rows: string[][];
    };

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  imageAlt: string;
  authorName: string;
  authorAvatar: string;
  publishedAt: string;
  published: boolean;
  content: BlogContentBlock[];
}
