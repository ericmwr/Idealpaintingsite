import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Interior painting, exterior painting, and specialty finishes in Greater Alpena, MI. Ideal Painting matches the right prep, primers, and paint systems to every surface.",
};

const services = [
  {
    id: "interior",
    label: "Residential & Commercial",
    title: "Interior Painting",
    description:
      "Every surface gets evaluated, prepped for its specific needs, and finished with products selected for the substrate — not whatever happens to be on the shelf. Clean lines, even sheens, and a finish that looks like it was done by professionals.",
    details:
      "We take the time to properly assess every surface, select the right primer system, protect your furnishings, and apply premium coatings that deliver lasting results.",
    image: "/images/showcase/luxury-kitchen.jpg",
    alt: "Luxury kitchen with white cabinets and vaulted ceiling",
    items: [
      "Walls, ceilings, and trim",
      "Cabinet refinishing",
      "Accent walls and color consulting",
      "Vaulted ceilings and high-reach areas",
      "New construction and remodels",
    ],
  },
  {
    id: "exterior",
    label: "Curb Appeal & Protection",
    title: "Exterior Painting",
    description:
      "Your home's exterior is its first line of defense against Michigan weather. We deliver complete exterior repaints that seal substrates from moisture and UV — because color is what you see, but protection is what you're paying for.",
    details:
      "From thorough surface preparation and substrate-specific primer selection to climate-matched topcoats, every step is executed with one goal: a finish that lasts.",
    image: "/images/showcase/craftsman-exterior.jpg",
    alt: "Craftsman lakefront home exterior painted by Ideal Painting",
    items: [
      "Siding — wood, fiber cement, engineered",
      "Trim, fascia, and soffits",
      "Decks, porches, and railings",
      "Power washing and surface prep",
      "Full landscape and hardscape protection",
    ],
  },
  {
    id: "commercial",
    label: "Business Solutions",
    title: "Commercial Painting",
    description:
      "We understand that your business can't afford downtime. Our crews work efficiently around your schedule to deliver professional results that reflect the quality of your brand.",
    details:
      "From retail storefronts to warehouses, we have the equipment and experience to handle projects of any scale.",
    image: "/images/showcase/historic-building.jpg",
    alt: "Historic commercial building restored by Ideal Painting",
    items: [
      "Retail and office spaces",
      "Warehouses and industrial facilities",
      "Restaurants and hospitality",
      "Multi-family and apartment complexes",
      "Historic building restoration",
    ],
  },
  {
    id: "specialty",
    label: "Beyond the Brush",
    title: "Specialty Services",
    description:
      "Some projects call for specialized skills and materials. Our team brings expert knowledge to every specialty finish, from gleaming epoxy floors to meticulously restored architectural details.",
    details:
      "These projects require understanding the specific products and processes that make them work — not just painting skills.",
    image: "/images/showcase/tin-ceiling-detail.jpg",
    alt: "Restored tin ceiling with specialty finish by Ideal Painting",
    items: [
      "Epoxy floor coatings",
      "Tin ceiling painting and restoration",
      "Fine finish millwork",
      "Decorative and faux finishes",
      "Drywall repair and texturing",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-navy py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-orange font-medium tracking-wide uppercase text-sm mb-4">
            What We Offer
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">
            Our Services
          </h1>
          <p className="mt-4 text-gray-300 text-lg max-w-2xl">
            Comprehensive painting services backed by real trade knowledge. The
            right prep, the right products, and the right application for every
            surface.
          </p>
        </div>
      </section>

      {/* Service Sections */}
      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`py-20 ${index % 2 === 1 ? "bg-grey-light" : "bg-white"}`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div className={index % 2 === 1 ? "lg:order-2" : ""}>
                <p className="text-orange font-medium tracking-wide uppercase text-sm mb-2">
                  {service.label}
                </p>
                <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
                  {service.title}
                </h2>
                <div className="w-16 h-1 bg-orange mb-6" />
                <p className="text-gray-700 leading-relaxed mb-4">
                  {service.description}
                </p>
                <p className="text-gray-600 leading-relaxed mb-6">
                  {service.details}
                </p>
                <ul className="space-y-2 mb-8">
                  {service.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-gray-700"
                    >
                      <svg
                        className="w-5 h-5 text-sage mt-0.5 shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/contact"
                  className="inline-block bg-navy hover:bg-navy-light text-white px-6 py-3 rounded-sm font-medium transition-colors"
                >
                  Get In Touch
                </Link>
              </div>
              <div
                className={`${index % 2 === 1 ? "lg:order-1" : ""}`}
              >
                <img
                  src={service.image}
                  alt={service.alt}
                  className="rounded-lg h-80 lg:h-96 w-full object-cover"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="bg-navy py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-orange font-medium tracking-wide uppercase text-sm mb-4">
            Let&apos;s Get Started
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready for Your Next Project?
          </h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
            Reach out and let us walk you through what your project needs.
            We&apos;ll help you understand the process and the options.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              href="/contact"
              className="bg-orange hover:bg-orange-dark text-white px-8 py-3 rounded-sm font-medium transition-colors"
            >
              See What We Do
            </Link>
            <a
              href="tel:9896575446"
              className="border-2 border-white text-white hover:bg-white hover:text-navy px-8 py-3 rounded-sm font-medium transition-colors"
            >
              Call (989) 657-5446
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
