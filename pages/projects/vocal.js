import ProductDetail from "../../components/ProductDetail";

export default function Vocal() {
  return (
    <ProductDetail
      accent="blue"
      eyebrow="Consumer app · Payments"
      name="VocalHive"
      status="Live"
      tagline="Your virtual assistant for seamless communication and productivity."
      description="VocalHive is your virtual assistant for seamless communication and productivity. Stay organized, manage your tasks, and boost your efficiency with our intelligent platform."
      features={[
        "Task management and organization",
        "Smart reminders and notifications",
        "Integration with popular communication tools",
        "AI-powered insights and suggestions",
        "Roadmap: Enhanced AI capabilities and expanded integrations",
      ]}
      appUrl=""
      screenshots={[
        "/images/vocalcomm.png",
        "/images/FeaturedBanner.png",
        "/images/LiveBanner.png",
      ]}
    />
  );
}
