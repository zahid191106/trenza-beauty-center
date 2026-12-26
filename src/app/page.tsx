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

export default function Home() {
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
      <BlogSection />
      <FaqSection />
      <ContactSection />
    </main>
  );
}