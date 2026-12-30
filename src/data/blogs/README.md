# Adding a blog post

1. Create a new file in `posts/`, for example `posts/my-new-article.ts`.
2. Export a `BlogPost` object using the structure in `types.ts`.
3. Add the post import to the `POSTS` array in `index.ts`.
4. Write the complete article in `content`. Supported blocks are headings,
   paragraphs, quotes, bullet or numbered lists, and tables.
5. Set `published` to `true` when the post should appear on the public blog.

The page and sitemap include published posts automatically. There is no minimum
word-count restriction.
