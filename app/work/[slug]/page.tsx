import { notFound } from "next/navigation"
import type { Metadata } from "next"
import Link from "next/link"
import type { ReactNode } from "react"
import { allCaseStudies, getCaseStudy, type Evidence } from "@/content/work"
import { RecallChart, ClaimsWaffle, InjectionChart, CorpusChart } from "@/components/site/charts"
import { DemoFigure } from "@/components/site/demo-figure"
import { Transcript } from "@/components/site/transcript"
import { verdict, GEOCHEM_CORPUS, fmt } from "@/components/site/data"

export function generateStaticParams() {
  return allCaseStudies().map((s) => ({ slug: s.slug }))
}

/**
 * There are exactly as many case studies as `content/work` lists. Without this,
 * an unknown slug was rendered on demand, cached, and served with HTTP 200 —
 * a "not found" page that told a crawler it had found something.
 */
export const dynamicParams = false

// Next 15: params is a Promise.
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) return {}
  return { title: `${study.title} · Viraj Vaghasia`, description: study.summary, alternates: { canonical: `/work/${slug}` } }
}

/** The charts each study draws from its own measured figures. */
const FIGURES: Record<string, ReactNode> = {
  "sqlalchemy-upgrade-agent": (
    <>
      <RecallChart />
      <div className="duo tight">
        <ClaimsWaffle />
        <InjectionChart />
      </div>
    </>
  ),
  "geochem-pipeline": (
    <>
      <CorpusChart />
      <table className="corpus-table">
        <caption>By journal · export {GEOCHEM_CORPUS.asOf}</caption>
        <thead><tr><th scope="col">Journal</th><th scope="col">Classified</th><th scope="col">Model-selected</th></tr></thead>
        <tbody>{GEOCHEM_CORPUS.journals.map((journal) => <tr key={journal.journal}><th scope="row">{journal.journal}</th><td>{fmt(journal.papers)}</td><td>{fmt(journal.relevant)}</td></tr>)}</tbody>
        <tfoot><tr><th scope="row">Total</th><td>{fmt(GEOCHEM_CORPUS.papers)}</td><td>{fmt(GEOCHEM_CORPUS.relevant)}</td></tr></tfoot>
      </table>
    </>
  ),
}

/** One layout for every section: a label on the left, the content on the right. */
function Section({ n, title, children }: { n: string; title: string; children: ReactNode }) {
  return (
    <section className="cs-sec" aria-labelledby={`s${n}`}>
      <h2 id={`s${n}`}>
        <span>{n}</span>
        {title}
      </h2>
      <div className="cs-body">{children}</div>
    </section>
  )
}

function EvidenceList({ items }: { items: Evidence[] }) {
  return (
    <ul className="ev">
      {items.map((e) => (
        <li key={e.claim}>
          <b>{e.value}</b>
          <div>
            <p className="ev-claim">{e.claim}</p>
            <p className="ev-method">
              {e.method}
              {e.asOf ? <span className="ev-date"> As of {e.asOf}.</span> : null}
            </p>
          </div>
        </li>
      ))}
    </ul>
  )
}

export default async function WorkPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const study = getCaseStudy(slug)
  if (!study) notFound()

  const studies = allCaseStudies()
  const next = studies[(studies.findIndex((s) => s.slug === slug) + 1) % studies.length]
  if (study.kind === "overview") {
    return (
      <main id="main" className="cs wrap">
        <p className="back"><Link href="/#work">← All work</Link></p>
        <header className="cs-head"><p className="lab">{study.status} · {study.stack.join(" / ")}</p><h1>{study.title}</h1><p className="cs-sum">{study.summary}</p>{study.links.length > 0 ? <p className="ctas">{study.links.map((link, i) => <a className={i === 0 ? "btn" : "btn line"} href={link.href} key={link.href}>{link.label} ↗</a>)}</p> : null}</header>
        {study.figure ? <DemoFigure figure={study.figure} /> : null}
        <div className="experience-intro serif-stack"><p>{study.introduction}</p></div>
        {study.sections.map((section, i) => <Section key={section.title} n={String(i + 1).padStart(2, "0")} title={section.title}><div className="serif-stack">{section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></Section>)}
        {study.evidence ? <Section n={String(study.sections.length + 1).padStart(2, "0")} title="Results"><EvidenceList items={study.evidence} /></Section> : null}
        <nav className="next" aria-label="Next project"><span className="lab">Next</span><Link href={`/work/${next.slug}`}>{next.title} →</Link></nav>
      </main>
    )
  }
  if (study.kind === "experience") {
    return (
      <main id="main" className="cs wrap">
        <p className="back"><Link href="/#work">← All work</Link></p>
        <header className="cs-head">
          <p className="lab">{study.period} · {study.role}</p>
          <h1>{study.title}</h1>
          <p className="cs-sum">{study.summary}</p>
          <p className="experience-stack">{study.stack.join(" · ")}</p>
        </header>
        <div className="experience-intro serif-stack"><p>{study.introduction}</p></div>
        {study.projects.map((project, i) => (
          <Section key={project.title} n={String(i + 1).padStart(2, "0")} title={project.title}>
            <p className="lab experience-tech">{project.stack}</p>
            <div className="serif-stack">{project.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
          </Section>
        ))}
        <Section n={String(study.projects.length + 1).padStart(2, "0")} title="More products I worked on">
          <ul className="experience-products">{study.additionalWork.map((item) => <li key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></li>)}</ul>
        </Section>
        <Section n={String(study.projects.length + 2).padStart(2, "0")} title="Production work & team leadership">
          <div className="serif-stack">{study.teamwork.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div>
        </Section>
        <p className="experience-note">Company source code and internal screenshots are not published here.</p>
        <nav className="next" aria-label="Next case study"><span className="lab">Next</span><Link href={`/work/${next.slug}`}>{next.title} →</Link></nav>
      </main>
    )
  }
  const live = study.links.find((l) => l.label.toLowerCase().startsWith("live"))
  const sections: [string, ReactNode][] = []

  sections.push([
    "Why I built it",
    <div className="serif-stack" key="p">
      {study.problem.map((p) => (
        <p key={p}>{p}</p>
      ))}
    </div>,
  ])
  sections.push([
    "Implementation",
    <ol className="mech" key="m">
      {study.mechanism.map((m) => (
        <li key={m.step}>
          <h3>{m.step}</h3>
          <p>{m.detail}</p>
        </li>
      ))}
    </ol>,
  ])
  sections.push([
    "Results & verification",
    <div key="e">
      {FIGURES[study.slug] ? <div className="cs-figs">{FIGURES[study.slug]}</div> : null}
      <EvidenceList items={study.evidence} />
    </div>,
  ])
  if (study.rejected && study.rejected.length > 0) {
    sections.push([
      "Decisions & rejected changes",
      <ul className="turned" key="r">
        {study.rejected.map((r) => (
          <li key={r.change}>
            <span className="badge">{verdict(r.outcome)}</span>
            <div>
              <h3>{r.change}</h3>
              <p>{r.outcome}</p>
            </div>
          </li>
        ))}
      </ul>,
    ])
  }
  if (study.transcript) {
    sections.push(["Example response", <Transcript key="t" data={study.transcript} url={live?.href} />])
  }
  sections.push([
    "Limitations & status",
    <ul className="limits" key="l">
      {study.limits.map((l) => (
        <li key={l}>{l}</li>
      ))}
    </ul>,
  ])

  return (
    <main id="main" className="cs wrap">
      <p className="back">
        <Link href="/#work">← All work</Link>
      </p>

      <header className="cs-head">
        <p className="lab">
          {study.period} · {study.stack.join(" / ")}
        </p>
        <h1>{study.title}</h1>
        <p className="cs-sum">{study.summary}</p>
        {study.links.length > 0 ? (
          <p className="ctas">
            {study.links.map((l, i) => (
              <a key={l.href} className={i === 0 ? "btn" : "btn line"} href={l.href}>
                {l.label} ↗
              </a>
            ))}
          </p>
        ) : null}
      </header>

      {study.figure ? <DemoFigure figure={study.figure} /> : null}

      <section className="cs-lead" aria-label="Headline figure">
        <b>{study.headline.value}</b>
        <div>
          <p className="ev-claim">{study.headline.claim}</p>
          <p className="ev-method">{study.headline.basis ?? study.headline.method}</p>
        </div>
      </section>

      {sections.map(([title, body], i) => (
        <Section key={title} n={String(i + 1).padStart(2, "0")} title={title}>
          {body}
        </Section>
      ))}

      <nav className="next" aria-label="Next case study">
        <span className="lab">Next</span>
        <Link href={`/work/${next.slug}`}>{next.title} →</Link>
      </nav>
    </main>
  )
}
