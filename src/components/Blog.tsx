import { blogPosts } from '../blog'
import { copy, GITHUB, type Lang } from '../content'
import { ArrowUpRight } from './icons'

export function Blog({ lang }: { lang: Lang }) {
  const d = copy[lang]

  return (
    <section id="blog" aria-labelledby="blog-title" className="scroll-mt-8 border-t border-border py-16 md:py-24">
      <h2 id="blog-title" className="text-xs uppercase tracking-widest text-muted-foreground">
        {d.blog}
      </h2>
      <p className="mb-10 mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground">{d.blogIntro}</p>
      {blogPosts.map((post) => {
        const text = post.text[lang]
        return (
          <article
            key={post.slug}
            id={`blog-${post.slug}`}
            aria-labelledby={`blog-${post.slug}-title`}
            className="scroll-mt-8 border-t border-border py-8"
          >
            <p className="mb-3 text-xs uppercase tracking-widest text-muted-foreground">{d.draft}</p>
            <h3 id={`blog-${post.slug}-title`} className="max-w-3xl text-2xl font-semibold leading-tight md:text-3xl">
              <a href={`#blog-${post.slug}`} className="transition-colors hover:text-primary">
                {text.title}
              </a>
            </h3>
            <div className="mt-5 max-w-2xl space-y-4 text-sm leading-relaxed">
              {text.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <a
              href={`${GITHUB}/${post.repo}`}
              target="_blank"
              rel="noreferrer"
              aria-label={`${d.code}: ${text.title}`}
              className="mt-6 inline-flex items-center gap-1 text-xs uppercase tracking-widest hover:text-primary"
            >
              {d.code} <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </article>
        )
      })}
    </section>
  )
}
