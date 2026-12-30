import type { BlogPost } from '../types';

const postTwo: BlogPost = {
  slug: 'post-two',
  title: 'Replace With Your Second Article Title',
  excerpt: 'Add a short summary of your second long-form beauty article.',
  category: 'Skincare',
  image: '/images/shop-2.webp',
  imageAlt: 'Skincare treatment at TRENZA Beauty Center',
  authorName: 'Myla',
  authorAvatar: '/images/team/myla.webp',
  publishedAt: '2026-12-29',
  published: true,
  content: [
    {
      type: 'heading',
      level: 2,
      text: 'Start writing your article here',
    },
    {
      type: 'paragraph',
      text: 'Add your complete article using paragraphs, headings, lists, and tables. Keep this post unpublished until the article contains at least 2,000 words.',
    },
  ],
};

export default postTwo;
