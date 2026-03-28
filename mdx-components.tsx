import type { MDXComponents } from 'mdx/types';

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h1: ({ children }) => <h1 className="text-3xl sm:text-4xl font-bold text-navy mb-6">{children}</h1>,
    h2: ({ children }) => <h2 className="text-2xl sm:text-3xl font-bold text-navy mt-10 mb-4">{children}</h2>,
    h3: ({ children }) => <h3 className="text-xl font-bold text-navy mt-8 mb-3">{children}</h3>,
    p: ({ children }) => <p className="text-gray-700 leading-relaxed mb-4">{children}</p>,
    ul: ({ children }) => <ul className="list-disc list-inside space-y-2 mb-4 text-gray-700">{children}</ul>,
    ol: ({ children }) => <ol className="list-decimal list-inside space-y-2 mb-4 text-gray-700">{children}</ol>,
    blockquote: ({ children }) => <blockquote className="border-l-4 border-orange pl-6 italic text-gray-600 my-6">{children}</blockquote>,
    a: ({ href, children }) => <a href={href} className="text-navy hover:text-orange underline transition-colors">{children}</a>,
    strong: ({ children }) => <strong className="font-semibold text-navy">{children}</strong>,
    ...components,
  };
}
