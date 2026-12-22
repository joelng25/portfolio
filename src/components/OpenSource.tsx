import { copy, type Lang } from '../content'
import { openSource, openSourceVerifiedOn } from '../openSource'
import { ArrowUpRight } from './icons'

export function OpenSource({ lang }: { lang: Lang }) {
  const d = copy[lang]
  return (
    <section id="open-source" aria-labelledby="open-source-title" className="border-t border-border py-16 md:py-24">
      <h2 id="open-source-title" className="mb-10 text-xs uppercase tracking-widest text-muted-foreground">
        {d.openSource}
      </h2>
      {openSource.map((project) => (
        <article key={project.repository} className="border-t border-border py-8">
          <h3 className="text-2xl font-semibold">
            <a href={project.repository} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 hover:text-primary">
              {project.name} <ArrowUpRight className="h-4 w-4" />
            </a>
          </h3>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted-foreground">{project.description[lang]}</p>
          {project.contributions.length > 0 && (
            <ul className="mt-6 grid max-w-3xl gap-6">
              {project.contributions.map((pr) => (
                <li key={pr.url}>
                  <a
                    href={pr.url}
                    target="_blank"
                    rel="noreferrer"
                    lang="en"
                    className="text-sm underline underline-offset-4 hover:text-primary"
                  >
                    #{pr.number} — {pr.title}
                  </a>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {d.prStatus}: <span lang="en">{pr.status}</span>
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{pr.summary[lang]}</p>
                </li>
              ))}
            </ul>
          )}
        </article>
      ))}
      <p className="mt-4 text-xs text-muted-foreground">
        {d.verifiedOn}:{' '}
        <time dateTime={openSourceVerifiedOn}>{new Date(`${openSourceVerifiedOn}T12:00:00Z`).toLocaleDateString(lang)}</time>
      </p>
    </section>
  )
}
