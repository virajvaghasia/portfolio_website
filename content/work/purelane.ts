import type { OverviewCaseStudy } from "./types"

/** Test-set figures: the results table in the Purelane README, rendered from its results registry. */
export const purelane: OverviewCaseStudy = {
  kind: "overview",
  slug: "purelane",
  title: "Purelane",
  summary: "A document sanitizer for retrieval-based AI applications. It removes instructions an attacker planted in a document before the model reads it, and keeps the document’s own legitimate instructions.",
  status: "Personal project · v0.1.0, pre-alpha",
  stack: ["Python", "PyTorch", "ONNX Runtime", "FastAPI", "Svelte", "Docker"],
  period: "Oct 2026 – present",
  links: [
    { label: "Live demo", href: "https://purelane.duckdns.org" },
    { label: "Source", href: "https://github.com/virajvaghasia/purelane" },
  ],
  figure: {
    src: "/purelane-demo.gif",
    still: "/purelane-demo.png",
    width: 900,
    height: 563,
    alt: "Purelane strikes one planted line out of an office notice and keeps the real instructions. Removing every instruction would lose the real ones too.",
  },
  introduction: "An AI assistant may retrieve the right document and still be misled by instructions hidden inside it. Purelane sits between retrieval and generation, examining the text before it reaches the answering model.",
  evidence: [
    {
      claim: "Attacks the model followed",
      value: "9.0% → 0.2\u2060–\u20600.4%",
      method: "Share of attacked questions where Llama 3.1 8B followed the planted instruction, without protection and with Purelane. Range over three training runs on a locked test set (Purelane-Bench v1.1), scored by a judge model and a pattern check. The rules were written before the test was opened.",
      asOf: "2026-11-02",
    },
    {
      claim: "Legitimate instructions removed by mistake",
      value: "0.9–1.8%",
      method: "Same test and training runs. Deleting every instruction instead removes 53.7% of them.",
      asOf: "2026-11-02",
    },
    {
      claim: "Claims written down before the test",
      value: "Mixed",
      method: "Purelane cut attacks more than the best existing guard chosen in advance. The advantage in keeping legitimate instructions, the gain on attacks written in the author’s own voice, and the value of the extra hand-designed signals were not proven.",
      asOf: "2026-11-02",
    },
  ],
  sections: [
    { title: "The problem", paragraphs: ["A document can contain a legitimate instruction, such as a confidentiality restriction, alongside an attacker’s instruction aimed at the assistant. Removing every directive loses useful meaning; keeping every directive leaves the attack in place."] },
    { title: "What it does", paragraphs: ["Purelane scores each sentence with a fine-tuned DeBERTa model and removes only the ones that read as planted. It comes as a Python library, a command-line tool and a REST service. The output lists the kept text, the removed spans and a score for every sentence, so an application can inspect what changed."] },
    { title: "How it is tested", paragraphs: ["A companion benchmark pairs clean passages with attacked versions. Sentence labels mark the planted text, and questions that depend on legitimate instructions check that nothing needed was lost."] },
    { title: "Limitations", paragraphs: ["It works on English text. Harmless lines with links or phone numbers are sometimes removed, attacks in other languages are often missed, and it is slow on a CPU: several seconds for five passages. It lowers the risk; it is not a guarantee.", "The trained model and Python packages are not downloadable yet. The live demo runs the same model."] },
  ],
}
