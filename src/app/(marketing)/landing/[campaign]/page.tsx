import Link from "next/link";
import type { Metadata } from "next";

const campaigns = [
  {
    slug: "spring-exterior",
    headline: "Spring Exterior Refresh",
    subheadline: "Your home deserves to look as fresh as the season. Expert exterior painting in Greater Alpena.",
    description: "Spring is prime time for exterior work. We'll prep, prime, and paint your home's exterior with precision and care.",
  },
  {
    slug: "interior-refresh",
    headline: "Transform Your Interior",
    subheadline: "Fresh color. Beautiful finishes. A home that feels brand new.",
    description: "Interior painting is about more than color—it's about how your space feels. Let's get it right.",
  },
  {
    slug: "winter-booking",
    headline: "Book Your Spring Project Now",
    subheadline: "Spring slots fill up fast. Secure your painting date before March.",
    description: "Don't wait until May. Schedule your interior or exterior project now and beat the spring rush.",
  },
];

export const generateStaticParams = async () => {
  return campaigns.map((campaign) => ({
    campaign: campaign.slug,
  }));
};

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ campaign: string }>;
}): Promise<Metadata> => {
  const { campaign } = await params;
  const campaignData = campaigns.find((c) => c.slug === campaign);

  return {
    title: campaignData?.headline || "Ideal Painting Campaign",
    description: campaignData?.subheadline || "Expert residential painting in Greater Alpena, MI.",
  };
};

// Testimonials data
const testimonials = [
  {
    name: "Sarah M.",
    location: "Long Rapids, MI",
    text: "The team showed up on time, explained everything they were doing, and the result is exactly what we wanted. No cutting corners, no surprises.",
    service: "Interior refresh",
  },
  {
    name: "Mark T.",
    location: "Alpena, MI",
    text: "We had an exterior job that needed real attention to detail. They did the prep work right, and it shows. Five years later, it still looks perfect.",
    service: "Exterior painting",
  },
  {
    name: "Jennifer D.",
    location: "Spruce, MI",
    text: "Professional, communicative, and they actually know their stuff. You can tell they care about the work they do.",
    service: "Interior + exterior",
  },
];

// Service highlights
const services = [
  {
    title: "Expert Prep Work",
    description: "The foundation of great paint. We don't cut corners on surface preparation.",
  },
  {
    title: "Right Primer for the Job",
    description: "Different surfaces need different primers. We match the primer to what we're painting.",
  },
  {
    title: "Quality Paint Systems",
    description: "We use premium paints and primers chosen for durability and finish quality.",
  },
  {
    title: "Detailed Planning",
    description: "We walk through the scope, timeline, and expectations before we start.",
  },
];

export default async function LandingPage({
  params,
}: {
  params: Promise<{ campaign: string }>;
}) {
  const { campaign } = await params;
  const campaignData = campaigns.find((c) => c.slug === campaign);

  if (!campaignData) {
    return (
      <div className="min-h-screen bg-grey-light py-16">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <h1 className="text-3xl font-bold text-navy mb-4">Campaign not found</h1>
          <Link href="/" className="text-navy hover:text-orange transition-colors font-semibold">
            ← Back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="bg-navy text-white py-20 sm:py-32">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4 leading-tight">{campaignData.headline}</h1>
          <p className="text-xl sm:text-2xl text-grey-light mb-10 leading-relaxed">{campaignData.subheadline}</p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-orange hover:bg-orange-dark transition-colors text-white font-semibold rounded-lg text-center"
            >
              See What We Do
            </Link>
            <a
              href="tel:9896575446"
              className="inline-block px-8 py-4 border-2 border-white hover:bg-white hover:text-navy transition-colors text-white font-semibold rounded-lg text-center"
            >
              Call Us: (989) 657-5446
            </a>
          </div>
        </div>
      </section>

      {/* Campaign Description */}
      <section className="py-12 sm:py-16 bg-grey-light">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 text-center">
          <p className="text-lg text-grey leading-relaxed">{campaignData.description}</p>
        </div>
      </section>

      {/* Service Highlights */}
      <section className="py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-6 sm:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-12 text-center">Why Choose Ideal Painting?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {services.map((service, idx) => (
              <div key={idx} className="bg-grey-light rounded-lg p-8 border border-grey hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold text-navy mb-3">{service.title}</h3>
                <p className="text-grey leading-relaxed">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="bg-navy text-white py-16 sm:py-24">
        <div className="max-w-5xl mx-auto px-6 sm:px-8">
          <h2 className="text-3xl sm:text-4xl font-bold mb-12 text-center">Real Homes. Real Results.</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, idx) => (
              <div key={idx} className="bg-white bg-opacity-10 rounded-lg p-8 border border-white border-opacity-20">
                <p className="text-lg mb-6 leading-relaxed italic">"{testimonial.text}"</p>
                <div>
                  <p className="font-semibold text-lg">{testimonial.name}</p>
                  <p className="text-sm text-grey-light">{testimonial.location}</p>
                  <p className="text-sm text-orange mt-1">{testimonial.service}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-sage text-navy py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">Ready to get started?</h2>
          <p className="text-lg mb-10 leading-relaxed">
            Let's talk about your project. We'll walk through the scope, timeline, and what to expect.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-block px-8 py-4 bg-navy hover:bg-navy-dark transition-colors text-white font-semibold rounded-lg text-center"
            >
              Get in Touch
            </Link>
            <a
              href="tel:9896575446"
              className="inline-block px-8 py-4 border-2 border-navy text-navy hover:bg-navy hover:text-white transition-colors font-semibold rounded-lg text-center"
            >
              (989) 657-5446
            </a>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-grey-light py-12 text-center border-t border-grey">
        <p className="text-grey mb-4">Questions? We're here to help.</p>
        <a href="mailto:info@idealpaintingcompany.com" className="text-navy hover:text-orange font-semibold transition-colors">
          Email us
        </a>
      </section>
    </div>
  );
}
