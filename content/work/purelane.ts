import type { OverviewCaseStudy } from "./types"

export const purelane: OverviewCaseStudy = {
  kind: "overview",
  slug: "purelane",
  title: "Purelane",
  summary: "A document sanitizer for retrieval-based AI applications. It aims to remove attacker-planted instructions while preserving the document’s useful content and legitimate instructions.",
  status: "Pre-alpha · Private development",
  stack: ["Python", "Document retrieval", "Evaluation"],
  period: "In development",
  links: [],
  introduction: "An AI assistant may retrieve the right document and still be misled by instructions hidden inside it. Purelane sits between retrieval and generation, examining the text before it reaches the answering model.",
  sections: [
    { title: "The problem", paragraphs: ["A document can contain a legitimate instruction, such as a confidentiality restriction, alongside an attacker’s instruction aimed at the assistant. Removing every directive loses useful meaning; keeping every directive leaves the attack in place."] },
    { title: "What I’m building", paragraphs: ["The project includes a Python library, CLI and REST service for sanitizing retrieved passages. Its output contains the retained text, removed spans, segment scores and attributions, so an application can inspect what changed."] },
    { title: "How I evaluate it", paragraphs: ["A companion benchmark pairs clean passages with injected versions. Segment labels identify the planted text, while questions that depend on legitimate directives check whether sanitization preserved information needed to answer.", "The evaluation has to consider both attack removal and retained usefulness. A sanitizer that deletes an entire passage can remove an attack while making the application unable to answer."] },
    { title: "Current status", paragraphs: ["Purelane is a private, pre-alpha personal project. The sanitizer and benchmark packages are under development; there is no released API or public demo yet.", "The pre-registered test run is complete. Results are generated from the experiment registry and will be published with the release. This page does not claim a performance result before that release."] },
  ],
}
