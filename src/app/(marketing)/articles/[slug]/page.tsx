import Link from "next/link";
import type { Metadata } from "next";

const articles = [
  {
    slug: "why-primer-matters-more-than-paint",
    title: "Why Primer Matters More Than Paint",
    date: "2026-03-28",
    category: "The Primer Series",
    readTime: "5 min",
  },
  {
    slug: "paint-and-primer-in-one-marketing-vs-reality",
    title: "Paint-and-Primer-in-One: Marketing vs. Reality",
    date: "2026-03-25",
    category: "Why Paint Fails",
    readTime: "6 min",
  },
  {
    slug: "what-your-painter-should-tell-you-before-starting",
    title: "What Your Painter Should Tell You Before Starting",
    date: "2026-03-20",
    category: "Inside the Process",
    readTime: "4 min",
  },
];

export const generateStaticParams = async () => {
  return articles.map((article) => ({
    slug: article.slug,
  }));
};

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> => {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  return {
    title: article?.title || "Article",
    description: `Read ${article?.title || "this article"} from Ideal Painting`,
  };
};

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = articles.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="min-h-screen bg-grey-light py-16 sm:py-24">
        <div className="max-w-3xl mx-auto px-6 sm:px-8">
          <h1 className="text-3xl font-bold text-navy mb-4">Article not found</h1>
          <p className="text-grey text-lg mb-6">The article you're looking for doesn't exist.</p>
          <Link href="/articles" className="text-navy hover:text-orange underline transition-colors font-semibold">
            ← Back to all articles
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-grey-light">
      {/* Article Header */}
      <section className="bg-navy text-white py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-6 sm:px-8">
          <Link
            href="/articles"
            className="inline-block text-grey-light hover:text-orange transition-colors mb-6 font-semibold"
          >
            ← Back to all articles
          </Link>
          <span className="inline-block px-3 py-1 bg-orange text-white text-sm font-semibold rounded mb-4">
            {article.category}
          </span>
          <h1 className="text-3xl sm:text-4xl font-bold mb-6">{article.title}</h1>
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-grey-light">
            <time dateTime={article.date}>
              {new Date(article.date).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
            <span>•</span>
            <span>{article.readTime} read</span>
          </div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-16 sm:py-24">
        <article className="max-w-3xl mx-auto px-6 sm:px-8 prose prose-lg">
          <div className="prose-headings:text-navy prose-a:text-navy prose-a:hover:text-orange prose-strong:text-navy">
            <p className="text-grey text-lg leading-relaxed mb-6">
              <strong>This is a placeholder for the article content.</strong> The actual article MDX file will be loaded here.
              In the meantime, this shows the article layout, styling, and structure.
            </p>
            <h2>What's Coming Next</h2>
            <p>
              The real article content will be written in MDX format and rendered here. This allows us to combine Markdown
              with React components for a rich, interactive reading experience.
            </p>
          </div>
        </article>
      </section>

      {/* CTA Section */}
      <section className="bg-navy text-white py-12 sm:py-16">
        <div className="max-w-3xl mx-auto px-6 sm:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">Ready to talk painting?</h2>
          <p className="text-grey-light text-lg mb-8">
            Get in touch with the Ideal Painting team to discuss your next project.
          </p>
          <Link
            href="/contact"
            className="inline-block px-8 py-3 bg-orange hover:bg-orange-dark transition-colors text-white font-semibold rounded-lg"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </div>
  );
}
