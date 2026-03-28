import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Articles & Insights",
  description: "Learn about painting techniques, primer selection, surface preparation, and interior design from the Ideal Painting team.",
};

const articles = [
  {
    slug: "why-primer-matters-more-than-paint",
    title: "Why Primer Matters More Than Paint",
    excerpt: "Most paint failures start with the wrong primer — or no primer at all. Here's what actually happens when you skip this step.",
    date: "2026-03-28",
    category: "The Primer Series",
    readTime: "5 min",
  },
  {
    slug: "paint-and-primer-in-one-marketing-vs-reality",
    title: "Paint-and-Primer-in-One: Marketing vs. Reality",
    excerpt: "Self-priming paint is a manufacturer marketing claim, not a prep strategy. Here's when it works, when it doesn't, and what we use instead.",
    date: "2026-03-25",
    category: "Why Paint Fails",
    readTime: "6 min",
  },
  {
    slug: "what-your-painter-should-tell-you-before-starting",
    title: "What Your Painter Should Tell You Before Starting",
    excerpt: "If your painter can't explain the prep process, the products they're using, and why — that tells you something.",
    date: "2026-03-20",
    category: "Inside the Process",
    readTime: "4 min",
  },
];

export default function ArticlesPage() {
  return (
    <div className="min-h-screen bg-grey-light">
      {/* Hero Section */}
      <section className="bg-navy text-white py-16 sm:py-24">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">Articles & Insights</h1>
          <p className="text-xl text-grey-light leading-relaxed">
            Learn the real story behind residential painting — from surface prep and primer selection to why certain finishes fail and what actually works.
          </p>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="max-w-4xl mx-auto px-6 sm:px-8 py-16 sm:py-24">
        <div className="grid gap-8 sm:gap-10">
          {articles.map((article) => (
            <article
              key={article.slug}
              className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow border border-grey-light overflow-hidden"
            >
              <Link href={`/articles/${article.slug}`}>
                <div className="p-8 sm:p-10 hover:bg-grey-light transition-colors cursor-pointer h-full">
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                    <div>
                      <span className="inline-block px-3 py-1 bg-orange text-white text-sm font-semibold rounded mb-3">
                        {article.category}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-bold text-navy mb-4 hover:text-orange transition-colors">
                        {article.title}
                      </h2>
                    </div>
                  </div>

                  <p className="text-grey text-lg leading-relaxed mb-6">{article.excerpt}</p>

                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-grey">
                    <time dateTime={article.date} className="text-grey">
                      {new Date(article.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </time>
                    <span className="mt-2 sm:mt-0">{article.readTime} read</span>
                  </div>
                </div>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
