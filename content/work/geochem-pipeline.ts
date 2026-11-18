import type { TechnicalCaseStudy as CaseStudy } from "./types"
import snapshot from "./geochem-snapshot.json"

export const geochemPipeline: CaseStudy = {
  slug: "geochem-pipeline",
  title: "Geological literature acquisition pipeline",
  summary:
    "A restartable acquisition and organisation pipeline feeding a critical-minerals research corpus at USC ISI: 57,944 classified papers across 16 journals in the latest verified results export.",
  stack: ["Python", "SQLite", "Playwright", "Crossref API", "vLLM", "pytest"],
  period: "May 2026 – present",
  links: [],
  headline: {
    claim: "Papers in the classified research corpus",
    value: snapshot.papers.toLocaleString("en-US"),
    basis: `${snapshot.journalCount} journals · results export ${snapshot.asOf} · checked ${snapshot.checkedAt}`,
    method: "Count data rows in every journal papers.csv in the classification-results export, excluding headers. All 57,944 DOIs are unique. This is the corpus processed by the lab classifier, not a live download-ledger count. I built the acquisition pipeline, not the classifier.",
    asOf: snapshot.asOf,
  },
  problem: [
    "Researchers studying critical minerals needed a corpus of journal papers with the PDFs, supplementary files and metadata kept together. Acquisition had to work across publisher platforms and survive interrupted downloads.",
    "I built the acquisition and organisation tooling and ran and scored the lab classifier’s evaluation. The classifier itself is the lab’s work. Its merged export provides the corpus-scale figures on this page.",
  ],
  mechanism: [
    { step: "Track every article in a ledger", detail: "A SQLite record holds the article’s acquisition state. A run resumes from those records instead of inferring progress from filenames or a process flag. Open-access retrieval runs first; remaining papers use an authenticated Playwright browser through the university library proxy." },
    { step: "Use recipes for publisher differences", detail: "Publisher-specific extraction rules live in JSON recipes. Qwen2.5-72B, served on vLLM, proposes a recipe from an open-access article. Deterministic checks validate the schema, check for leaks, re-derive the result and verify supplementary-file handling before accepting it." },
    { step: "Check bytes and classify failures", detail: "The downloader checks the PDF signature before accepting a response, so an HTML login or challenge page cannot silently become an article PDF. Login expiry, access challenges and rate limits have distinct handling. Backoff increases from three to thirty minutes, and repeated blocks stop the batch." },
    { step: "Resolve access through the library catalogue", detail: "A DOI, the article’s persistent identifier, can point to a publisher host that the university does not license. The catalogue lookup finds the platform carrying the licensed content. This made European Journal of Mineralogy reachable through GeoScienceWorld without guessing a route from the DOI domain." },
    { step: "Keep papers, metadata and supplements together", detail: "The organiser files articles by journal, year, volume and DOI, with YAML metadata and a Supplementary_Files folder. Supplements are fetched through verified recipe rules. A content-hash audit caught discarded supplementary files and an ignored year filter that filename comparisons had missed." },
    { step: "Verify the archival handoff", detail: "The lab pipeline runs acquisition, supplementary-file handling, organisation and classification before archival. Layout checks and SHA-256 manifests verify the files copied to the archive. A matching hash checks transfer integrity; it does not validate the classifier’s scientific judgment." },
  ],
  evidence: [
    {
      claim: "Papers in the classified corpus",
      value: snapshot.papers.toLocaleString("en-US"),
      method: "Recomputed from all 16 journal papers.csv exports. There are 57,944 data rows and 57,944 unique DOIs; no cross-journal duplicate DOIs. The export is dated 2026-11-05 and was checked 2026-11-16. This is processed corpus scale, not today's download total.",
      asOf: snapshot.asOf,
    },
    {
      claim: "Journals represented in the classified export",
      value: String(snapshot.journalCount),
      method: "Count journal directories containing papers.csv in the classification-results export; each contributes rows to the classified corpus total.",
      asOf: snapshot.asOf,
    },
    {
      claim: "Candidates marked relevant by the lab model",
      value: snapshot.relevant.toLocaleString("en-US"),
      method: "Count is_relevant=True across the journal CSVs: 10,151 of 57,944 (17.5%). These are model selections for domain-expert review, not verified discoveries or an accuracy score. A 2026-11-05 Canadian Mineralogist top-up explains the one-paper increase over the old 10,150 summary.",
      asOf: snapshot.asOf,
    },
    {
      claim: "Papers marked not relevant by the model",
      value: snapshot.notRelevant.toLocaleString("en-US"),
      method: "Count is_relevant=False across the same export. Relevant and not-relevant rows sum to the classified total.",
      asOf: snapshot.asOf,
    },
    {
      claim: "Undecided rows in this export",
      value: String(snapshot.undecided),
      method: "Every row in the merged export has an explicit True or False is_relevant value. Zero undecided is export completeness, not proof that the classifications are correct.",
      asOf: snapshot.asOf,
    },
    {
      claim: "Rule proposal model",
      value: "Qwen2.5-72B / vLLM",
      method: "The acquisition model client records a served model proposing extraction rules, with deterministic verification deciding whether they ship. This replaced the earlier local 7B model on 2026-09-30; reviewed 2026-11-16.",
      asOf: "2026-11-16",
    },
    {
      claim: "Archive integrity checks",
      value: "SHA-256",
      method: "The archival runbook requires classification, layout validation, file manifests and destination hash verification. This describes the required gate, not a measured success rate or a count of archived files.",
      asOf: "2026-11-16",
    },
  ],
  rejected: [],
  limits: [
    "The classifier this corpus feeds is the lab's work, not mine. I built the acquisition pipeline and ran and scored the classifier's evaluation.",
    "The reference set it was evaluated against was labelled by a domain expert, not by me.",
    "Nobody has verified the production classification output, so the pipeline surfaces candidates for expert review rather than identifying relevant papers.",
    "These figures describe the 2026-11-05 merged results export, checked locally on 2026-11-16. New acquisitions are not included until classified and exported. The live worker was unreachable during this check, so no current download or NAS-wide supplement total is claimed.",
    "The source is a private lab repository, so there is no code to link here.",
  ],
}
