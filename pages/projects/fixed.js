import ProductDetail from "../../components/ProductDetail";

export default function Fixed() {
  return (
    <ProductDetail
      accent="red"
      eyebrow="Real Estate"
      name="Fixed Assets"
      status="Live"
      tagline="We are ready to deliver reliable, efficient and scalable facility management solutions tailored to your needs. Schedule a consultation, request a proposal, visit our office or call our team."
      description="Fixed Asset Limited is a leading Nigerian real estate firm specializing in property management, facility management, asset management, investment and development services."
      features={["Groundkeeping & Gardening", "Cleaning Services", "Property Management", " Facility Management", " Asset Management", "Tenant Placement"]}
      appUrl="https://fixedassets-nine.vercel.app/"
      screenshots={[
        "/og-image.jpg",
      ]}
    />
  );
}
