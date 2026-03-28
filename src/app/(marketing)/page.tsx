import Link from "next/link";

const services = [
  {
    title: "Interior Painting",
    description:
      "Walls, ceilings, trim, and cabinets — properly prepped, primed for the substrate, and finished with clean lines and even sheens.",
    href: "/services#interior",
    image: "/images/showcase/luxury-kitchen.jpg",
    alt: "Luxury kitchen with white cabinets and vaulted ceiling",
  },
  {
    title: "Exterior Painting",
    description:
      "Complete exterior repaints that seal and protect against Michigan weather. Right prep, right primers, right paint systems.",
    href: "/services#exterior",
    image: "/images/showcase/craftsman-exterior.jpg",
    alt: "Craftsman lakefront home exterior",
  },
  {
    title: "Specialty Finishes",
    description:
      "Epoxy floors, cabinet refinishing, fine millwork, deck staining, and restoration work — specialized skills for specialized projects.",
    href: "/services#specialty",
    image: "/images/showcase/tin-ceiling-detail.jpg",
    alt: "Restored tin ceiling with specialty finish",
  },
];

const testimonials = [
  {
    quote:
      "Professional. On time. Courteous. Respectful of your belongings. Finished when they said they would. Left no mess. I cannot say enough good things about them.",
  },
  {
    quote:
      "Eric and his team just finished the cottage. The first facelift the place has had in many years and it looks great. They were timely, paid attention to detail and great communication! 5 stars and thumbs up!",
  },
  {
    quote:
      "As soon as I met him, I couldn't help but like and trust him. He was warm and friendly, his prices were very reasonable and he obviously knew his stuff!",
  },
];

const stats = [
  { number: "20+", label: "Years Experience" },
  { number: "2,500+", label: "Projects Completed" },
  { number: "100%", label: "Satisfaction Rate" },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-navy min-h-[600px] flex items-center">
        <img
          src="/images/showcase/lakehouse-cathedral-hero.jpg"
          alt="Stunning lakefront home with cathedral ceiling and wood beams"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/70" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <p className="text-orange font-medium tracking-wide uppercase text-sm mb-4">
            Greater Alpena, MI
          </p>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white max-w-3xl leading-tight">
            The Right Prep. The Right Products.{" "}
            <span className="text-orange">The Right Results.</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-gray-300 max-w-2xl leading-relaxed">
            Ideal Painting delivers expert residential painting backed by real
            trade knowledge, detailed planning, and paint systems matched to
            every surface.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/services"
              className="bg-orange hover:bg-orange-dark text-white px-8 py-3 rounded-sm font-medium transition-colors"
            >
              See What We Do
            </Link>
            <Link
              href="/gallery"
              className="border-2 border-white text-white hover:bg-white hover:text-navy px-8 py-3 rounded-sm font-medium transition-colors"
            >
              View Our Work
            </Link>
          </div>
          <p className="mt-8 text-gray-400">
            Call us:{" "}
            <a
              href="tel:9896575446"
              className="text-white font-semibold hover:text-orange transition-colors"
            >
              (989) 657-5446
            </a>
          </p>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-20 bg-grey-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-orange font-medium tracking-wide uppercase text-sm mb-2">
              What We Do
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy">
              Our Services
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service) => (
              <Link
                key={service.title}
                href={service.href}
                className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="h-56 overflow-hidden">
                  <img src={service.image} alt={service.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-navy group-hover:text-orange transition-colors">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-gray-600 leading-relaxed">
                    {service.description}
                  </p>
                  <span className="mt-4 inline-flex items-center text-orange font-medium">
                    Learn More
                    <svg
                      className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-navy py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="text-4xl sm:text-5xl font-bold text-orange">
                  {stat.number}
                </p>
                <p className="mt-2 text-grey-light text-lg">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-orange font-medium tracking-wide uppercase text-sm mb-2">
              What Our Clients Say
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy">
              Trusted by Homeowners
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="bg-grey-light rounded-lg p-8 border-l-4 border-orange"
              >
                <svg
                  className="w-8 h-8 text-orange/40 mb-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-gray-700 leading-relaxed italic">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gray-900 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-orange font-medium tracking-wide uppercase text-sm mb-4">
            Ready to Start?
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Let Us Walk You Through Your Project
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto">
            Reach out and we&apos;ll help you understand what your project needs
            — the prep, the products, and the process. No pressure, just a
            conversation.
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
              className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-3 rounded-sm font-medium transition-colors"
            >
              Call (989) 657-5446
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
