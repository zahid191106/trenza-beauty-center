import {
  AboutSection,
  AppointmentSection,
  BlogSection,
  ContactSection,
  FaqSection,
  HeroSlider,
  HomeServiceSection,
  LookbookSection,
  PopularServices,
  PricingSection,
  PromotionSection,
  ReviewsSection,
  ServicesSection,
  TeamSection,
  WhyUsSection,
} from "@/components";
import { getAllBlogs, getBlogReadTime } from "@/data/blogs";
import type { BlogSectionPost } from "@/components/sections/BlogSection";

export default function Home() {
  const blogPosts: BlogSectionPost[] = getAllBlogs()
    .slice(0, 3)
    .map((post) => ({
      slug: post.slug,
      title: post.title,
      excerpt: post.excerpt,
      image: post.image,
      imageAlt: post.imageAlt,
      publishedAt: post.publishedAt,
      readTime: getBlogReadTime(post),
    }));

  return (
    <main>
      <div id="home">
        <HeroSlider />
      </div>
      <AboutSection />
      <ServicesSection />
      <HomeServiceSection />
      <PopularServices />
      <PromotionSection />
      <PricingSection />
      <WhyUsSection />
      <TeamSection />
      <LookbookSection />
      <ReviewsSection />
      <AppointmentSection />
      <BlogSection posts={blogPosts} />
      <FaqSection />
      <ContactSection />
    </main>
  );
}