import Link from "next/link"
import type { Metadata } from "next"
import { RESUME } from "@/components/site/chrome"
import { PROFILE, EXPERIENCE, EDUCATION, PUBLICATIONS } from "@/content/site"
import { sqlalchemyUpgradeAgent as agent } from "@/content/work/sqlalchemy-upgrade-agent"
import { decimalPointAnalytics as dpa } from "@/content/work/decimal-point-analytics"
import { purelane } from "@/content/work/purelane"
import { danceWithAI } from "@/content/work/dance-with-ai"
import { geochemPipeline as pipe } from "@/content/work/geochem-pipeline"
import { RecallChart, CorpusChart, AGENT_FLOW, PIPE_FLOW } from "@/components/site/charts"
import { DemoFigure } from "@/components/site/demo-figure"
import { LiveWindow } from "@/components/site/live-window"
import { GEOCHEM_CORPUS, fmt } from "@/components/site/data"

export const metadata: Metadata = { alternates: { canonical: "/" } }

function Steps({ steps, label }: { steps: { k: string; t: string }[]; label: string }) {
  return (
    <ol className="steps" aria-label={label}>
      {steps.map((s, i) => (
        <li key={s.k}>
          <span className="n">{String(i + 1).padStart(2, "0")}</span>
          <b>{s.k}</b>
          <span className="t">{s.t}</span>
        </li>
      ))}
    </ol>
  )
}

export default function Home() {
  return (
    <>
      <main id="main">
        <section className="hero wrap">
          <div className="hero-text">
            <p className="status">
              <span className="dot" aria-hidden="true" /> Open to software engineer new-grad roles from May 2027
            </p>
            <h1>
              I build software for analysts, researchers, and <em>developers.</em>
            </h1>
            <p className="hero-summary">{PROFILE.positioning}</p>
            <p className="ctas">
              <a className="btn" href={RESUME} target="_blank" rel="noopener">
                View resume (PDF)
              </a>
              <a className="btn ghost" href={`mailto:${PROFILE.email}`}>Email me</a>
            </p>
          </div>
          <div className="hero-side">
            <img src="/mypic.png" alt="Viraj Vaghasia" width={370} height={314} />
            <dl className="facts">
              <div><dt>Now</dt><dd>M.S. Computer Science, USC · Student worker, USC ISI</dd></div>
              <div><dt>Before</dt><dd>3 years at Decimal Point Analytics · Promoted to Senior Software Engineer</dd></div>
              <div><dt>Based in</dt><dd>{PROFILE.location}</dd></div>
            </dl>
          </div>
        </section>

        <article className="proj wrap" id="work" aria-labelledby="t1">
          <header className="proj-top">
            <span className="no" aria-hidden="true">01</span>
            <div>
              <p className="lab">{agent.period} · {agent.stack.join(" / ")}</p>
              <h2 id="t1">{agent.title}</h2>
              <p className="sum">{agent.summary}</p>
            </div>
          </header>

          <div className="duo">
            <div>
              <p className="cap">
                A recorded answer from the service
                <a href={agent.links[0].href}>Try it ↗</a>
              </p>
              <LiveWindow />
            </div>
            <div>
              <p className="cap">Retrieval, lever by lever</p>
              <RecallChart />
            </div>
          </div>

          <Steps steps={AGENT_FLOW} label="How a question is answered" />

          <p className="links">
            <Link className="btn line" href="/work/sqlalchemy-upgrade-agent">Read the case study →</Link>
            {agent.links.map((l) => (
              <a key={l.href} href={l.href}>{l.label} ↗</a>
            ))}
          </p>
        </article>

        <article className="proj wrap" aria-labelledby="t2">
          <header className="proj-top">
            <span className="no" aria-hidden="true">02</span>
            <div>
              <p className="lab">{pipe.period} · USC ISI · {pipe.stack.join(" / ")}</p>
              <h2 id="t2">Geological literature pipeline</h2>
              <p className="sum">
                I built the acquisition and organisation tooling for a critical-minerals research corpus. It feeds
                the lab’s classifier, whose latest export covers {fmt(GEOCHEM_CORPUS.papers)} papers across {GEOCHEM_CORPUS.journalCount} journals.
              </p>
            </div>
          </header>

          <div className="ledger">
            <CorpusChart />
            <dl className="stats">
              <div><dt>papers in the classified corpus</dt><dd>{fmt(GEOCHEM_CORPUS.papers)}</dd></div>
              <div><dt>journals in the results export</dt><dd>{GEOCHEM_CORPUS.journalCount}</dd></div>
              <div><dt>model-selected candidates for review</dt><dd>{fmt(GEOCHEM_CORPUS.relevant)}</dd></div>
              <div><dt>share selected by the model</dt><dd>{(GEOCHEM_CORPUS.relevant / GEOCHEM_CORPUS.papers * 100).toFixed(1)}%</dd></div>
            </dl>
          </div>

          <Steps steps={PIPE_FLOW} label="How an article is acquired" />

          <div className="duo">
            <p className="serif">
              A DOI points at the publisher&rsquo;s host, but the library licenses the journal through whatever
              platform it has an agreement with. Asking the library catalogue instead of guessing from the DOI made
              European Journal of Mineralogy reachable. The current generator uses Qwen2.5-72B on vLLM to propose
              extraction rules; deterministic checks decide what ships.
            </p>
            <table className="route">
              <caption>European Journal of Mineralogy</caption>
              <tbody>
                <tr><th scope="row">DOI host</th><td>schweizerbart.de</td><td className="bad">not carried</td></tr>
                <tr><th scope="row">Catalogue</th><td>GeoScienceWorld</td><td className="good">licensed</td></tr>
                <tr><th scope="row">Segment</th><td>eurjmin</td><td>not &ldquo;ejm&rdquo;</td></tr>
              </tbody>
            </table>
          </div>

          <p className="links">
            <Link className="btn line" href="/work/geochem-pipeline">Read the case study →</Link>
          </p>
        </article>

        <article className="proj wrap" aria-labelledby="t3">
          <header className="proj-top">
            <span className="no" aria-hidden="true">03</span>
            <div>
              <p className="lab">{purelane.period} · {purelane.stack.join(" / ")}</p>
              <h2 id="t3">{purelane.title}</h2>
              <p className="sum">{purelane.summary}</p>
            </div>
          </header>
          <div className="duo">
            <div>
              <p className="cap">
                One planted line, struck out
                <a href={purelane.links[0].href}>Try it ↗</a>
              </p>
              {purelane.figure ? <DemoFigure figure={purelane.figure} /> : null}
            </div>
            <div>
              <h3>{purelane.sections[0].title}</h3><p>{purelane.sections[0].paragraphs[0]}</p>
              {purelane.evidence ? <ul className="ev">{purelane.evidence.slice(0, 2).map((e) => <li key={e.claim}><b>{e.value}</b><div><p className="ev-claim">{e.claim}</p><p className="ev-method">Locked test set, Llama 3.1 8B, three training runs.</p></div></li>)}</ul> : null}
            </div>
          </div>
          <p className="links"><Link className="btn line" href="/work/purelane">Read the project notes →</Link>{purelane.links.map((l) => <a key={l.href} href={l.href}>{l.label} ↗</a>)}</p>
        </article>

        <article className="proj wrap" aria-labelledby="t4">
          <header className="proj-top">
            <span className="no" aria-hidden="true">04</span>
            <div>
              <p className="lab">{dpa.period} · Production engineering · {dpa.stack.join(" / ")}</p>
              <h2 id="t4">{dpa.title}</h2>
              <p className="sum">{dpa.summary}</p>
            </div>
          </header>
          <div className="duo">
            <div><h3>Financial products, from interface to workflow</h3><p>I built interactive index views in React and FastAPI and a Django maker-checker workflow that blocked unreviewed records from publication. Other shipped work included fund-data collection, startup–investor matchmaking and a news portal.</p></div>
            <div><h3>Product delivery & engineering leadership</h3><p>I led development of the Collateral Management System and the ESG portal, managed two engineers, gathered analyst requirements and onboarded teammates. I also mentored them through Vue.js and Flask training and code reviews.</p></div>
          </div>
          <p className="links"><Link className="btn line" href="/work/decimal-point-analytics">Read the case study →</Link><span>Employer projects · Source private</span></p>
        </article>

        <article className="proj wrap" aria-labelledby="t5">
          <header className="proj-top"><span className="no" aria-hidden="true">05</span><div><p className="lab">{danceWithAI.period} · Academic team project</p><h2 id="t5">{danceWithAI.title}</h2><p className="sum">{danceWithAI.summary}</p></div></header>
          <p className="links"><Link className="btn line" href="/work/dance-with-ai">Read the project notes →</Link><a href={danceWithAI.links[0].href}>Published paper ↗</a></p>
        </article>

        <section className="rec wrap" id="record" aria-label="Experience, education and papers">
          <div>
            <h2>Experience</h2>
            {EXPERIENCE.map((e) => (
              <div className="entry" key={e.org}>
                <p className="when">{e.period}</p>
                <p className="what">{e.role}</p>
                <p className="org">{e.org}</p>
                <p className="note">{e.note}</p>
              </div>
            ))}
          </div>
          <div>
            <h2>Education</h2>
            {EDUCATION.map((e) => (
              <div className="entry" key={e.org}>
                <p className="when">{e.period}</p>
                <p className="what">{e.degree}</p>
                <p className="org">{e.org}</p>
                <p className="note">{e.note}</p>
              </div>
            ))}
          </div>
          <div>
            <h2>Papers</h2>
            {PUBLICATIONS.map((p) => (
              <div className="entry" key={p.title}>
                <p className="when">{p.venue}, {p.year}</p>
                <p className="what"><a href={p.href}>{p.title}</a></p>
              </div>
            ))}
          </div>
        </section>

      </main>
    </>
  )
}
