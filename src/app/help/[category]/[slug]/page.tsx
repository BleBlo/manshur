"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Card } from "@/components/ui/card";
import {
  ChevronLeft,
  ChevronRight,
  Clock,
  BookOpen,
  ArrowLeft,
} from "lucide-react";
import { getArticle, getCategory, helpArticles, helpCategories } from "@/lib/help-articles";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function HelpArticlePage() {
  const params = useParams();
  const slug = params.slug as string;
  const categorySlug = params.category as string;

  const article = getArticle(slug);
  const category = getCategory(categorySlug);

  // Get next/prev articles in category
  const categoryArticles = category?.articles || [];
  const currentIndex = categoryArticles.findIndex((a) => a.slug === slug);
  const prevArticle = currentIndex > 0 ? categoryArticles[currentIndex - 1] : null;
  const nextArticle =
    currentIndex < categoryArticles.length - 1
      ? categoryArticles[currentIndex + 1]
      : null;

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1 bg-background">
          <div className="container mx-auto px-4 py-16 text-center">
            <h1 className="text-2xl font-bold text-foreground mb-4">Article Not Found</h1>
            <p className="text-muted-foreground mb-8">
              The help article you&apos;re looking for doesn&apos;t exist.
            </p>
            <Link
              href="/help"
              className="inline-flex items-center gap-2 px-6 py-3 bg-white text-black rounded-lg font-medium hover:bg-white/90"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Help Center
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      <main className="flex-1 bg-background">
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-8">
            <Link href="/help" className="hover:text-foreground transition-colors">
              Help Center
            </Link>
            <ChevronRight className="h-4 w-4" />
            <Link
              href={`/help#${categorySlug}`}
              className="hover:text-foreground transition-colors"
            >
              {article.category}
            </Link>
            <ChevronRight className="h-4 w-4" />
            <span className="text-foreground">{article.title}</span>
          </nav>

          {/* Article Header */}
          <header className="mb-8">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
              <BookOpen className="h-4 w-4" />
              <span>{article.category}</span>
              <span className="mx-2">•</span>
              <Clock className="h-4 w-4" />
              <span>
                Updated{" "}
                {new Date(article.lastUpdated).toLocaleDateString("en-US", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-4">{article.title}</h1>
            <p className="text-lg text-muted-foreground">{article.description}</p>
          </header>

          {/* Article Content */}
          <article className="prose prose-invert prose-lg max-w-none mb-12">
            <ReactMarkdown
              remarkPlugins={[remarkGfm]}
              components={{
                h2: ({ children }) => (
                  <h2 className="text-2xl font-bold text-foreground mt-10 mb-4 pb-2 border-b border-border">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="text-xl font-semibold text-foreground mt-8 mb-3">
                    {children}
                  </h3>
                ),
                p: ({ children }) => (
                  <p className="text-muted-foreground leading-relaxed mb-4">{children}</p>
                ),
                ul: ({ children }) => (
                  <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
                    {children}
                  </ul>
                ),
                ol: ({ children }) => (
                  <ol className="list-decimal list-inside space-y-2 text-muted-foreground mb-4">
                    {children}
                  </ol>
                ),
                li: ({ children }) => (
                  <li className="text-muted-foreground">{children}</li>
                ),
                strong: ({ children }) => (
                  <strong className="text-foreground font-semibold">{children}</strong>
                ),
                em: ({ children }) => (
                  <em className="text-foreground italic">{children}</em>
                ),
                a: ({ href, children }) => (
                  <Link
                    href={href || "#"}
                    className="text-white underline hover:text-white/80 transition-colors"
                  >
                    {children}
                  </Link>
                ),
                table: ({ children }) => (
                  <div className="overflow-x-auto my-6">
                    <table className="w-full border-collapse border border-border rounded-lg overflow-hidden">
                      {children}
                    </table>
                  </div>
                ),
                thead: ({ children }) => (
                  <thead className="bg-card">{children}</thead>
                ),
                th: ({ children }) => (
                  <th className="border border-border px-4 py-3 text-left font-semibold text-foreground">
                    {children}
                  </th>
                ),
                td: ({ children }) => (
                  <td className="border border-border px-4 py-3 text-muted-foreground">
                    {children}
                  </td>
                ),
                code: ({ children, className }) => {
                  const isBlock = className?.includes("language-");
                  if (isBlock) {
                    return (
                      <pre className="bg-card rounded-lg p-4 overflow-x-auto my-4">
                        <code className="text-sm font-mono text-foreground">{children}</code>
                      </pre>
                    );
                  }
                  return (
                    <code className="bg-card px-1.5 py-0.5 rounded text-sm font-mono text-foreground">
                      {children}
                    </code>
                  );
                },
                pre: ({ children }) => <>{children}</>,
                blockquote: ({ children }) => (
                  <blockquote className="border-l-4 border-white/30 pl-4 my-4 italic text-muted-foreground">
                    {children}
                  </blockquote>
                ),
                hr: () => <hr className="border-border my-8" />,
              }}
            >
              {article.content}
            </ReactMarkdown>
          </article>

          {/* Related Articles */}
          {article.relatedArticles && article.relatedArticles.length > 0 && (
            <section className="mb-12">
              <h2 className="text-xl font-bold text-foreground mb-4">Related Articles</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {article.relatedArticles.map((relatedSlug) => {
                  const related = helpArticles[relatedSlug];
                  if (!related) return null;
                  return (
                    <Link
                      key={relatedSlug}
                      href={`/help/${related.categorySlug}/${related.slug}`}
                    >
                      <Card className="p-4 border-border/30 bg-card hover:border-border/50 transition-colors h-full">
                        <p className="text-xs text-muted-foreground mb-1">
                          {related.category}
                        </p>
                        <p className="font-medium text-foreground">{related.title}</p>
                      </Card>
                    </Link>
                  );
                })}
              </div>
            </section>
          )}

          {/* Prev/Next Navigation */}
          <nav className="flex items-center justify-between border-t border-border pt-8">
            {prevArticle ? (
              <Link
                href={`/help/${categorySlug}/${prevArticle.slug}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
              >
                <ChevronLeft className="h-5 w-5" />
                <div className="text-left">
                  <p className="text-xs text-muted-foreground">Previous</p>
                  <p className="font-medium">{prevArticle.title}</p>
                </div>
              </Link>
            ) : (
              <div />
            )}

            {nextArticle ? (
              <Link
                href={`/help/${categorySlug}/${nextArticle.slug}`}
                className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors text-right"
              >
                <div>
                  <p className="text-xs text-muted-foreground">Next</p>
                  <p className="font-medium">{nextArticle.title}</p>
                </div>
                <ChevronRight className="h-5 w-5" />
              </Link>
            ) : (
              <div />
            )}
          </nav>

          {/* Back to Help Center */}
          <div className="mt-12 text-center">
            <Link
              href="/help"
              className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Help Center
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
