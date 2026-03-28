import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Ideal Painting — real painters who know the trade front to back. Serving Greater Alpena, MI with expert residential painting for over 20 years.",
};

const values = [
  {
    title: "Prep Determines the Outcome",
    description:
      "Surface assessment and preparation are the most critical decisions on any repaint. We evaluate substrate condition and select the right primer system before any topcoat goes on. This is where most contractors cut corners — and where most paint failures start.",
  },
  {
    title: "The Right System for Every Surface",
    description:
      "Wood, fiber cement, masonry, metal — each requires a different primer and coating system. We specify these intentionally, matching products to the substrate and condition, not defaulting to whatever is convenient.",
  },
  {
    title: "Your Property, Respected",
    description:
      "No paint in the grass, no trampled landscaping, no mess left behind. Protection of landscape, hardscape, fixtures, and surroundings is part of the scope — not an afterthought.",
  },
];

const stats = [
  { number: "20+", label: "Years Experience" },
  { number: "2,500+", label: "Projects Completed" },
  { number: "100%", label: "Satisfaction Rate" },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-navy py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-orange font-medium tracking-wide uppercase text-sm mb-4">
            Our Story
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">
            About Ideal Painting
          </h1>
          <p className="mt-4 text-gray-300 text-lg max-w-2xl">
            Real painters who know the trade front to back — and can show it.
          </p>
        </div>
      </section>

      {/* About Intro */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <img
              src="/images/features/big-picture-painting.jpg"
              alt="Ideal Painting team at work on a residential project"
              className="rounded-lg h-96 w-full object-cover"
              loading="lazy"
            />
            <div>
              <p className="text-orange font-medium tracking-wide uppercase text-sm mb-2">
                Who We Are
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold text-navy mb-4">
                Built on Trade Knowledge
              </h2>
              <div className="w-16 h-1 bg-orange mb-6" />
              <p className="text-gray-700 leading-relaxed mb-4">
                Ideal Painting was founded on a principle that sounds simple but
                most contractors don&apos;t follow: know your trade front to
                back, document your processes, and communicate clearly with the
                people trusting you with their home.
              </p>
              <p className="text-gray-700 leading-relaxed mb-4">
                Over two decades, we&apos;ve developed systematic approaches to
                every type of residential repaint — from assessing substrate
                conditions and selecting the right primer systems, to matching
                climate-appropriate topcoats and executing proper application
                techniques.
              </p>
              <p className="text-gray-700 leading-relaxed">
                We don&apos;t just show up and paint. We evaluate, plan,
                specify, and execute — then we communicate every step through
                detailed proposals, a project portal, and a schedule you can
                count on. That&apos;s the difference between a painter and a
                painting contractor who knows what they&apos;re doing.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-grey-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-orange font-medium tracking-wide uppercase text-sm mb-2">
              What Drives Us
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-navy">
              Our Approach
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value) => (
              <div
                key={value.title}
                className="bg-white rounded-lg p-8 shadow-sm"
              >
                <div className="w-12 h-12 bg-navy rounded-lg flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6 text-orange"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
                    />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </div>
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

      {/* Service Area */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-orange font-medium tracking-wide uppercase text-sm mb-2">
            Where We Work
          </p>
          <h2 className="text-3xl font-bold text-navy mb-4">
            Serving Greater Alpena, MI
          </h2>
          <div className="w-16 h-1 bg-orange mx-auto mb-6" />
          <p className="text-gray-700 text-lg leading-relaxed max-w-2xl mx-auto mb-8">
            Ideal Painting serves residential clients throughout the Greater
            Alpena area, including Hubbard Lake, Presque Isle, and Long Lake
            communities. Whether you&apos;re along the lakeshore or in town,
            we&apos;re ready to help.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-navy hover:bg-navy-light text-white px-8 py-3 rounded-sm font-medium transition-colors"
          >
            Get In Touch
          </Link>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gray-900 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-orange font-medium tracking-wide uppercase text-sm mb-4">
            Work With Us
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            We&apos;ll Get You Taken Care Of
          </h2>
          <p className="text-gray-400 text-lg mb-10">
            Discover why homeowners in the Alpena area trust Ideal Painting.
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
