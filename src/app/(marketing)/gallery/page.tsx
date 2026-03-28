import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "See the work Ideal Painting delivers — interior, exterior, and specialty painting projects across Greater Alpena, MI.",
};

const projects = [
  { label: "Lakehouse Interior", category: "Interior", image: "/images/features/lakehouse-cathedral.jpg", alt: "Lakehouse cathedral ceiling interior" },
  { label: "Exterior Repaint", category: "Exterior", image: "/images/features/exterior-repaint.jpg", alt: "Full exterior repaint" },
  { label: "Custom Painting", category: "Specialty", image: "/images/features/custom-painting.jpg", alt: "Custom painting project" },
  { label: "Grand Detail Work", category: "Interior", image: "/images/features/grand-detail.jpg", alt: "Grand interior detail work" },
  { label: "Big Exterior", category: "Exterior", image: "/images/features/big-exteriors.jpg", alt: "Large exterior painting project" },
  { label: "Fine Finish Millwork", category: "Specialty", image: "/images/features/fine-finish-millwork.jpg", alt: "Fine finish millwork detail" },
  { label: "Crisp Interior", category: "Interior", image: "/images/features/crisp-interior.jpg", alt: "Crisp clean interior painting" },
  { label: "Exterior Trim Work", category: "Exterior", image: "/images/features/exterior-trim-work.jpg", alt: "Detailed exterior trim work" },
  { label: "Epoxy Floors", category: "Specialty", image: "/images/features/epoxy-floors.jpg", alt: "Epoxy floor coating" },
  { label: "Custom Stain Grade", category: "Interior", image: "/images/features/custom-stain-grade.jpg", alt: "Custom stain grade woodwork" },
  { label: "Exterior Stain", category: "Exterior", image: "/images/features/exterior-stain.jpg", alt: "Exterior stain application" },
  { label: "Commercial Interior", category: "Commercial", image: "/images/features/commercial-interior.jpg", alt: "Commercial interior painting" },
];

export default function GalleryPage() {
  return (
    <>
      {/* Page Hero */}
      <section className="bg-navy py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-orange font-medium tracking-wide uppercase text-sm mb-4">
            Portfolio
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold text-white">
            Our Work
          </h1>
          <p className="mt-4 text-gray-300 text-lg max-w-2xl">
            Every project shown here reflects the same standard: proper prep,
            the right products, and a professional finish that holds up.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <div
                key={i}
                className="group relative rounded-lg overflow-hidden h-72 cursor-pointer"
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-navy/0 group-hover:bg-navy/60 transition-colors duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block bg-orange/90 text-white text-xs font-medium px-3 py-1 rounded-sm mb-2">
                    {project.category}
                  </span>
                  <h3 className="text-white font-semibold text-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    {project.label}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-grey-light py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-navy mb-6">
            Like What You See?
          </h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Every one of these projects started with a conversation. Reach out
            and let us walk you through what your project needs.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-orange hover:bg-orange-dark text-white px-8 py-3 rounded-sm font-medium transition-colors"
          >
            Start a Conversation
          </Link>
        </div>
      </section>
    </>
  );
}
