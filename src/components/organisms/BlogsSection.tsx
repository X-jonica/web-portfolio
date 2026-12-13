import { SectionTitle } from "@/components/atoms";
import { Doodle, DoodleLayer } from "@/components/molecules/Doodles";
import { useI18n } from "@/i18n";
import { cn } from "@/lib/utils";
import { useMemo, useState } from "react";
import type { BlogPost, BlogBlock } from "@/components/molecules/BlogCard";

/** Organism — articles du blog en mode carrousel « article web » :
 * un article occupe toute la largeur, navigation gauche/droite. */
interface BlogsSectionProps {
  title?: string;
  subtitle?: string;
  posts?: BlogPost[];
  className?: string;
  bgColor?: string;
  accentColor?: string;
}

export function BlogsSection({
  title,
  subtitle,
  posts = [],
  className,
  bgColor = "#000A1F",
  accentColor = "#00C7FF",
}: BlogsSectionProps) {
  const { t } = useI18n();
  const [currentIndex, setCurrentIndex] = useState(0);

  const orderedPosts = useMemo(() => [...posts].reverse(), [posts]);

  if (orderedPosts.length === 0) return null;

  const post = orderedPosts[currentIndex];

  const goTo = (index: number) => {
    setCurrentIndex(((index % orderedPosts.length) + orderedPosts.length) % orderedPosts.length);
  };

  const previous = () => goTo(currentIndex - 1);
  const next = () => goTo(currentIndex + 1);

  return (
    <section
      id="blog"
      className={cn(
        "relative isolate w-full overflow-hidden py-16 md:py-32",
        className,
      )}
      style={{ backgroundColor: bgColor }}
    >
      <DoodleLayer>
        <Doodle
          src="/static/doodles/testimonials/speech.svg"
          position="right-[6%] top-[8%]"
          width={68}
          opacity={0.55}
          delay={0.9}
        />
        <Doodle
          src="/static/doodles/testimonials/underline.svg"
          position="left-[34%] top-[3%]"
          width={96}
          opacity={0.5}
          delay={2.1}
        />
        <Doodle
          src="/static/doodles/testimonials/squiggle2.svg"
          position="left-[4%] bottom-[10%]"
          width={42}
          opacity={0.5}
          delay={3.2}
        />
      </DoodleLayer>

      <div className="relative mx-auto flex max-w-7xl flex-col gap-10 px-5 md:gap-20">
        <div
          data-reveal
          className="flex flex-col justify-between gap-6 md:flex-row md:items-end md:gap-20"
        >
          <SectionTitle
            title={title ?? t("blog.title")}
            className="shrink-0 md:max-w-lg"
            accentColor={accentColor}
          />
          <p className="max-w-md text-base text-gray-300">
            {subtitle ?? t("blog.subtitle")}
          </p>
        </div>

        <div data-reveal className="relative mx-auto max-w-5xl">
          <button
            type="button"
            onClick={previous}
            aria-label={t("blog.previous")}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-[#192742]/80 border border-white/10 text-white hover:bg-[#00C7FF] hover:text-[#000F2E] transition-all"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            type="button"
            onClick={next}
            aria-label={t("blog.next")}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-20 flex h-12 w-12 items-center justify-center rounded-full bg-[#192742]/80 border border-white/10 text-white hover:bg-[#00C7FF] hover:text-[#000F2E] transition-all"
          >
            <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
          <article
            className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#000F2E]/40 backdrop-blur-sm shadow-2xl"
          >
            <div className="relative h-[340px] md:h-[420px] overflow-hidden rounded-t-3xl">
              <img
                src={post.image}
                alt={post.title}
                className="h-full w-full object-cover object-center"
              />
            </div>
            <div className="p-8 md:p-12">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="rounded-full bg-[#00C7FF]/10 px-3 py-1 font-mono text-xs font-bold text-[#00C7FF] uppercase tracking-wider">
                  {post.category}
                </span>
                <span className="font-mono text-xs text-gray-400">{post.date}</span>
                <span className="font-mono text-xs text-gray-400">
                  {post.author} · {post.readTime}
                </span>
              </div>
              <h1 className="mb-6 text-3xl md:text-4xl font-bold text-white leading-tight">
                {post.title}
              </h1>
              <p className="mb-8 text-lg text-gray-300 leading-relaxed">
                {post.excerpt}
              </p>
              <div className="prose prose-invert max-w-none text-gray-300">
                {post.content.map((block, i) => renderBlock(block, i))}
              </div>
              {post.sources && post.sources.length > 0 && (
                <div className="mt-10 pt-8 border-t border-white/10">
                  <h3 className="mb-4 text-lg font-semibold text-white">
                    {t("blog.sources")}
                  </h3>
                  <ul className="space-y-2 text-sm">
                    {post.sources.map((source) => (
                      <li key={source.url}>
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#00C7FF] hover:underline underline-offset-2 transition-colors"
                        >
                          {source.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </article>
          <div className="mt-8 flex items-center justify-center gap-2 text-xs font-mono text-gray-500">
            <span>{currentIndex + 1}</span>
            <span className="text-[#00C7FF]">/</span>
            <span>{orderedPosts.length}</span>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Rend un bloc de contenu d'article (p, h2, h3, ul, ol, code, quote). */
function renderBlock(block: BlogBlock, key: number) {
  switch (block.type) {
    case "p":
      return <p key={key} className="mb-4 leading-relaxed">{block.text}</p>;
    case "h2":
      return (
        <h2 key={key} className="mt-8 mb-3 text-2xl font-bold text-white">
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 key={key} className="mt-6 mb-2 text-xl font-bold text-[#00C7FF]">
          {block.text}
        </h3>
      );
    case "ul":
      return (
        <ul key={key} className="mb-4 list-disc pl-6 space-y-1 text-gray-300 leading-relaxed">
          {block.items.map((item, j) => (
            <li key={j}>{item}</li>
          ))}
        </ul>
      );
    case "ol":
      return (
        <ol key={key} className="mb-4 list-decimal pl-6 space-y-1 text-gray-300 leading-relaxed">
          {block.items.map((item, j) => (
            <li key={j}>{item}</li>
          ))}
        </ol>
      );
    case "code":
      return (
        <div key={key} className="mb-4 rounded-lg border border-[#3E5480] bg-[#000A1F] p-4 font-mono text-sm text-gray-200 overflow-x-auto">
          {block.code}
        </div>
      );
    case "quote":
      return (
        <blockquote key={key} className="mb-6 pl-4 border-l-4 border-[#00C7FF] italic text-gray-300">
          "{block.text}"
        </blockquote>
      );
    default:
      return <p key={key}>{String(block)}</p>;
  }
}