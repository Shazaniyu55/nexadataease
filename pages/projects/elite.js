import ProductDetail from "../../components/ProductDetail";

export default function Elite() {
  return (
    <ProductDetail
      accent="green"
      eyebrow="Agro Commodities"
      name="EliteResources And Trade Limited"
      status="Live"
      tagline="We are ready to deliver reliable, efficient and scalable facility management solutions tailored to your needs. Schedule a consultation, request a proposal, visit our office or call our team."
      description="EliteResources And Trade Limited is a leading Nigerian agro commodities firm specializing in the trade and distribution of high-quality agricultural products."
      features={["Seesame Seed", "CashewNut", "Maize", "Rice", "Soybean", "Wheat"]}
      appUrl="https://eliteresourcestrade.com/"
      screenshots={[
        "/images/EliteFlyer.png",
      ]}
    />
  );
}
