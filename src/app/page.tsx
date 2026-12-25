import {
  AboutSection,
  AppointmentSection,
  BlogSection,
  ContactSection,
  HeroSlider,
  HomeServiceSection,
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
      <ReviewsSection />
      <AppointmentSection />
      <BlogSection />
      <ContactSection />
    </main>
  );
}