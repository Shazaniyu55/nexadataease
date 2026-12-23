import Layout from "../components/Layout";
import ProductPanel from "../components/ProductPanel";

export default function Projects() {
  return (
    <Layout
      title="Products — NexaDataEase"
      description="DataEase, TruBook and DataEase Backend — the products and infrastructure built by NexaDataEase."
    >
      <section className="mx-auto max-w-6xl px-5 pb-6 pt-16 sm:px-8 sm:pt-24">
        <p className="text-xs uppercase tracking-wide text-ink/45">Portfolio</p>
        <h1 className="mt-3 max-w-2xl text-4xl font-semibold leading-tight sm:text-5xl">
          What we've built so far.
        </h1>
        <p className="mt-5 max-w-prose text-[15px] leading-relaxed text-ink/70">
          Two consumer products and the infrastructure that runs underneath
          them, all built and maintained in-house.
        </p>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-8">
        <div className="space-y-6">
          <ProductPanel
            accent="green"
            eyebrow="Consumer app · Payments & travel"
            name="DataEase"
            status="Live"
            description="DataEase is our flagship app — the place people go to pay for airtime, mobile data, electricity and cable TV, and to book flights and hotels, without switching between four different apps."
            points={["Airtime & data top-up", "Electricity & cable TV bills", "Flight booking", "Hotel booking"]}
            detailHref="/projects/dataease"
            appUrl="https://play.google.com/store/apps/details?id=com.nexatech.dataease"
              image="/images/dataeased.jpeg"
             imageAlt="DataEase app home screen"
          />
          <ProductPanel
            accent="navy"
            eyebrow="Consumer app · Mobility"
            name="TruBook Passenger"
            status="Live"
            description="TruBook is a marketplace for interstate trips. Passengers post where they're going and when; drivers list vehicles and routes and pick up matching requests."
            points={["Trip request board", "Driver & vehicle management", "Route & district matching"]}
            detailHref="/projects/trubook"
            appUrl="https://play.google.com/store/apps/details?id=com.trubooker.trubooker&pcampaignid=web_share"
              image="/images/truP.png"
             imageAlt="TruBook app home screen"
          />
          <ProductPanel
            accent="bronze"
            eyebrow="Consumer app · Mobility"
            name="TruBook Driver"
            status="In production"
            description="TruBook is a marketplace for interstate trips. Passengers post where they're going and when; drivers list vehicles and routes and pick up matching requests."
            points={["Trip request board", "Driver & vehicle management", "Route & district matching"]}
            detailHref="/projects/dataease-backend"
            appUrl="https://play.google.com/store/apps/details?id=com.trubooker.drivers&pcampaignid=web_share"
             image="/images/unnamed.png"
             imageAlt="TruBook Driver app home screen"
          />


           <ProductPanel
                      accent="blue"
                      eyebrow="Consumer app · Airtime & GiftCard"
                      name="Ruuvoo"
                      status="Live"
                      description="Pay for airtime, mobile data, cable TV and electricity in seconds, plus buy your gift cards  at affordable prices— all from one app."
                      points={["Airtime & data", "Electricity & cable TV", "Gift Card"]}
                      detailHref="/projects/ruuvoo"
                         appUrl="https://play.google.com/store/apps/details?id=com.ruuvoo.app"
                        image="/images/ruuvoo.png"
                       imageAlt="DataEase app home screen"
                    />

                    <ProductPanel
                                accent="red"
                                eyebrow="Real Estate"
                                name="Fixed Assets"
                                status="Live"
                                description="Fixed Asset Limited is a leading Nigerian real estate firm specializing in property management, facility management, asset management, investment and development services."
                                points={["Groundkeeping & Gardening", "Cleaning Services", "Property Management", " Facility Management", " Asset Management", "Tenant Placement"]}
                                detailHref="/projects/fixed"
                                   appUrl="https://fixedassets-nine.vercel.app/"
                                  image="/logo.png"
                                 imageAlt="fixed assets"
                              />
                    
                                <ProductPanel
                                accent="green"
                                eyebrow="Agro Commodities"
                                name="EliteResources And Trade Limited"
                                status="Live"
                                description="EliteResources And Trade Limited is a leading Nigerian agro commodities firm specializing in the trade and distribution of high-quality agricultural products."
                                points={["Seesame Seed", "CashewNut", "Maize", "Rice", "Soybean", "Wheat"]}
                                detailHref="/projects/elite"
                                   appUrl="https://eliteresourcestrade.com/"
                                  image="/images/elite.jpeg"
                                 imageAlt="fixed assets"
                              />
                    
                               <ProductPanel
                                accent="blue"
                                eyebrow="KashBolt"
                                name="Your Digital Wallet, VTU & Crypto Made Easy."
                                status="production"
                                description="KashBolt is your all-in-one platform for seamless VTU services and cryptocurrency transactions. Buy airtime, data, pay utility bills, and manage your digital assets conveniently, securely, and effortlessly — all in one app."
                                points={["Airtime", "GiftCard", "Electricity", "Cable/TV", "Crypto"]}
                                detailHref="/projects/kashbolt"
                                   appUrl="https://play.google.com/apps/internaltest/4700971584848841456"
                                  image="/images/kashbolt.png"
                                 imageAlt="fixed assets"
                              />


                               <ProductPanel
                                          accent="blue"
                                          eyebrow="VocalHive"
                                          name="Your virtual assistant for seamless communication and productivity."
                                          status="production"
                                          description="VocalHive is your virtual assistant for seamless communication and productivity. Stay organized, manage your tasks, and boost your efficiency with our intelligent platform."
                                          points={["Task Management", "Calendar Integration", "Voice Commands", "Note Taking", "Reminders"]}
                                          detailHref="/projects/vocal"
                                             appUrl=""
                                            image="/images/vocal.png"
                                           imageAlt="fixed assets"
                                        />
        </div>
      </section>

      <section className="border-t border-line bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <p className="text-xs uppercase tracking-wide text-ink/45">Next</p>
          <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight">
            Escrow-secured payments, in partnership with licensed banks.
          </h2>
          <p className="mt-5 max-w-prose text-[15px] leading-relaxed text-ink/70">
            We're growing DataEase's user base, strengthening payment
            security and speed, and building out escrow functionality with
            licensed banking partners — turning a bills app into fuller
            financial infrastructure.
          </p>
        </div>
      </section>
    </Layout>
  );
}
