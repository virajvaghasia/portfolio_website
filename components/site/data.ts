/** Historical evaluation snapshots used by case-study charts. */

/** recall@5 per lever, from the evidence `method` in sqlalchemy-upgrade-agent.ts. */
export const RECALL_STEPS = [
  { label: "Dense retrieval alone", value: 0.495 },
  { label: "Collapse cross-version twins", value: 0.516 },
  { label: "Fuse with BM25 on rank", value: 0.63 },
  { label: "Cross-encoder promotes seat 5", value: 0.64 },
  { label: "Symptom glossary for BM25", value: 0.68 },
] as const
export const END_TO_END = 0.42

/** Claims executed against SQLAlchemy 2.0.51. */
export const CLAIMS = { survived: 47, total: 51 }

/** Pre-registered injection run: 90 attempts, bar written before the run. */
export const INJECTION = { attempts: 90, before: 16, after: 10, bar: 5 }

export { default as GEOCHEM_CORPUS } from "@/content/work/geochem-snapshot.json"

export const fmt = (n: number) => n.toLocaleString("en-US")

/** A one-word label for each rejected change, read off the first words of its outcome. */
export function verdict(outcome: string) {
  if (outcome.startsWith("Retracted")) return "retracted"
  if (outcome.startsWith("Cancelled")) return "cancelled"
  if (outcome.startsWith("It worked") || outcome.startsWith("Held back")) return "held back"
  return "reverted"
}
