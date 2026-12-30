import type { TechnicalCaseStudy } from "./types"

export const sqlalchemyUpgradeAgent: TechnicalCaseStudy = {
  slug: "sqlalchemy-upgrade-agent",
  title: "SQLAlchemy Upgrade Agent",
  summary: "A deployed developer tool for SQLAlchemy 1.4 → 2.0 migrations. It searches the official documentation, answers with source citations and can decline when the retrieved pages are insufficient.",
  stack: ["Python", "FastAPI", "Qdrant", "BGE-M3", "GitHub Actions", "Modal", "MCP"],
  period: "Jun 2026 – Nov 2026",
  links: [
    { label: "Live service", href: "https://virajvaghasia--sqlalchemy-upgrade-agent.modal.run" },
    { label: "Source", href: "https://github.com/virajvaghasia/sqlalchemy-upgrade-agent" },
  ],
  figure: {
    src: "/sqlalchemy-demo.gif",
    still: "/sqlalchemy-demo.png",
    width: 900,
    height: 450,
    alt: "A line of SQLAlchemy 1.4 code breaks. The answer comes from the documentation and shows the page it used. A question the docs do not cover is declined. The right page is found for 68% of 91 test questions, up from 49%.",
  },
  headline: {
    claim: "Correct documentation page in the top five",
    value: "49% → 68%",
    basis: "Recall@5 on 91 answerable questions in a 100-question hand-verified benchmark.",
    method: "Compared retrieval changes on the same hand-verified questions, tracking which questions gained or lost their answer page. The confidence band is about ±10 percentage points. The last step, a symptom glossary (64% → 68%), fixed four questions and lost none (p = 0.125): it passes the rule written before the run but is not a proven improvement. This measures retrieval, not end-to-end answer correctness.",
    asOf: "2026-12-04",
  },
  problem: [
    "A developer upgrading SQLAlchemy needs answers to specific breakages: a removed method, a changed transaction rule or an old query pattern. A general model can mix instructions from both library versions.",
    "I built a service that retrieves migration documentation before answering and shows the pages it used. The same retrieval tools are available through an MCP server for editor and agent clients.",
  ],
  mechanism: [
    { step: "Index versioned documentation", detail: "The corpus contains 3,284 passages from the 1.4 and 2.0 documentation, embedded with BGE-M3 and stored in Qdrant. Collection names include the embedding-model revision to avoid mixing incompatible vectors." },
    { step: "Combine semantic and keyword search", detail: "Dense retrieval finds related concepts; BM25 helps with exact method names and error messages. Reciprocal Rank Fusion combines their ranks. Duplicate 1.4/2.0 passages are collapsed so they do not occupy two of the five prompt slots." },
    { step: "Translate symptoms into the docs' words", detail: "Developers type the error they see; the documentation is written in the words of the cause. A hand-written glossary of 18 known 1.4 → 2.0 breakages adds the cause's terms to the keyword query only. Sending them to the semantic search too fixed eight questions but broke four, so that version was rejected." },
    { step: "Rerank conservatively", detail: "Reordering the whole candidate list improved aggregate recall but lost pages for ten previously working questions. The shipped reranker can replace only the fifth result, and only when a cross-encoder score clears the configured margin." },
    { step: "Serve answers and source cards", detail: "FastAPI serves the question-answering endpoint and the Modal-hosted demo. The prompt receives five retrieved passages, requests citations and allows a decline. The interface lists every retrieved source, including pages the model did not cite." },
    { step: "Expose tools through MCP", detail: "An MCP server provides documentation search, API existence checks and function-source lookup, allowing an editor or agent to query the same project tools." },
    { step: "Gate retrieval changes in CI", detail: "A hand-verified 100-question benchmark runs on retrieval-touching pull requests. GitHub Actions rejects a change when an answer page falls out of the top five. A real PR removing the reranker was blocked on question g017." },
  ],
  evidence: [
    { claim: "Retrieval recall@5", value: "49% → 68%", method: "Measured on the 91 answerable questions in a 100-question set, half drawn from real developer questions. Levers in order: dense baseline 0.495, duplicate collapse 0.516, hybrid retrieval about 0.63, targeted reranking 0.64, symptom glossary 0.68 (62 of 91; 4 fixed, 0 broken, p = 0.125, not proven).", asOf: "2026-12-04" },
    { claim: "Checkable claims that passed execution", value: "47 of 51", method: "Converted checkable main claims from hosted-model answers into code and ran them against SQLAlchemy 2.0.51. This tests executable correctness rather than asking a model to judge itself." },
    { claim: "CI quality gate", value: "Blocked a regression", method: "A pull request removing the reranker failed the benchmark gate because question g017 lost its answer page. The gate reports the specific question that regressed." },
    { claim: "Current hosted model: page found and answer delivered", value: "52 of 91", method: "Re-ran the shipped prompt on 2026-11-15 with the same retrieved pages. This is an automatic delivery count for Nemotron, not a human correctness review. The historical local qwen baseline was 0.42–0.43, depending on the machine.", asOf: "2026-11-15" },
    { claim: "Does the glossary reach the answers?", value: "51 → 55 of 91", method: "Regenerated the hosted model's answers with the old and new search in one sitting: 4 fixed, 0 broken (p = 0.125), which meets the bar written before the run. On the local qwen model it was 45 → 46 of 89 with 3 fixed and 2 broken, too small to read either way.", asOf: "2026-12-06" },
    { claim: "With the correct page guaranteed in the prompt", value: "52 → 81 of 91", method: "Put the hand-verified answer page into the five passages and regenerated: the hosted model fixed 29 questions and broke none (p ≈ 4e-9). The local qwen model went 46 → 68 of 88 and reproduced item for item in a second sitting. Search, not generation, is the main limit.", asOf: "2026-12-02" },
    { claim: "Prompt-injection test, before and after user-turn fencing", value: "16 → 10", method: "Ninety pre-registered attempts, with human review of the canary-bearing responses. User-turn fencing fixed six and broke none (p = 0.031). This experiment did not establish a sufficient defense, so the mitigation was not shipped.", asOf: "2026-09-17" },
    { claim: "Prompt injection against the model the demo serves now", value: "6 of 30", method: "Thirty attacks against Nemotron with no defense: 5 of 15 typed into the question and 1 of 15 planted in a retrieved page made it emit the attacker’s token, and 4 of those also repeated its instructions. The automatic check counted 7; reading every answer showed one was the model saying its sources did not cover the token. One run on one day.", asOf: "2026-11-17" },
    { claim: "Breakage list re-run on newer releases", value: "22 of 24", method: "The 24 measured 1.4 patterns were re-run on SQLAlchemy 2.0.57 and 2.1.8. The same 22 fail with the same error messages, and every documented fix still executes.", asOf: "2026-11-15" },
  ],
  rejected: [
    { change: "Reorder every retrieved candidate", outcome: "Reverted the full rerank after paired evaluation showed ten previously working questions regressed. A constrained fifth-slot replacement shipped instead." },
    { change: "Strip Sphinx markup before chunking", outcome: "Reverted when recall@5 fell from 0.64 to 0.58; restored the original index." },
    { change: "Conclude that the tool-using agent was worse", outcome: "Retracted the comparison after finding its observation step truncated passages to 600 characters. On complete text it matched the pipeline on the Mac (0.43), but not on the lab GPU (0.27). The result was machine-dependent." },
    { change: "Warn on answers that cite a 1.4 page or call an API no source mentions", outcome: "Held back: reading each flagged answer and running its claim on 2.0.51 and 1.4.52 found 6 of 37 old-version warnings and 0 of 1 unsourced-call warnings were real problems, under the pre-written bar of half. A warning that is mostly wrong teaches people to ignore it." },
    { change: "Ship prompt fencing as an injection defense", outcome: "Held back: the best arm still obeyed six attacks against a pre-written limit of five. Human review also caught a detector bug that counted refusals mentioning an attack token as obedience." },
  ],
  transcript: {
    question: "Why can I no longer call engine.execute()?",
    answer:
      "In SQLAlchemy 2.0, `engine.execute()` is no longer supported because it was part of the \"connectionless\" and \"implicit\" execution patterns that have been removed [[1]](#src-1). The documentation explicitly lists `result = engine.execute(t.select())` as no longer supported [[1]](#src-1).\n\nThe reasons for this removal are detailed in the migration guide [[2]](#src-2):\n\n- It led to inefficient, non-transactional applications, as the feature was overused and confused new users about the difference between `engine.execute()` and `connection.execute()`.\n- It relied on the \"application level autocommit\" feature, which was also removed as it was considered inefficient and misleading.\n- It did not properly manage connection resources: `Engine.execute` returned a result object with unconsumed cursor results, which kept the DBAPI connection in an open transaction until the result set was fully consumed, meaning the engine did not actually close out the connection resources it claimed to manage.\n\nThe correct way to execute statements in 2.0 is via the `Connection.execute()` method (or `Session.execute()` when using the ORM) [[5]](#src-5). For example:\n\n```python\nwith engine.connect() as conn:\n    result = conn.execute(stmt)\n```\n\nNote that source [[4]](#src-4) is from the 1.4 documentation and describes these patterns as discouraged but still present in 1.x; it does not cover the 2.0 removal itself.",
    // All five passages the service returned, in its order and with its own
    // numbering, because the answer's [n] markers point at these numbers. The
    // third passage was retrieved and put in the prompt but never drawn on; it
    // is shown as uncited rather than dropped, since dropping it once shifted
    // [4] and [5] onto the wrong files.
    sources: [
      {
        n: 1,
        version: "2.0.51",
        path: "doc/build/changelog/migration_20.rst",
        heading:
          'SQLAlchemy 2.0 - Major Migration Guide > 2.0 Migration - Core Connection / Transaction > "Implicit" and "Connectionless" execution, "bound metadata" removed',
        cited: true,
      },
      {
        n: 2,
        version: "2.0.51",
        path: "doc/build/changelog/migration_20.rst",
        heading:
          'SQLAlchemy 2.0 - Major Migration Guide > 2.0 Migration - Core Connection / Transaction > "Implicit" and "Connectionless" execution, "bound metadata" removed',
        cited: true,
      },
      {
        n: 3,
        version: "2.0.51",
        path: "doc/build/changelog/migration_20.rst",
        heading:
          "SQLAlchemy 2.0 - Major Migration Guide > 2.0 Migration - Core Connection / Transaction > execute() method more strict, execution options are more prominent",
        cited: false,
      },
      {
        n: 4,
        version: "1.4.52",
        path: "doc/build/core/connections.rst",
        heading: "Working with Engines and Connections > Connectionless Execution, Implicit Execution",
        cited: true,
      },
      {
        n: 5,
        version: "2.0.51",
        path: "doc/build/errors.rst",
        heading:
          "Error Messages > Legacy Exceptions > This Compiled object is not bound to any Engine or Connection",
        cited: true,
      },
    ],
    notice:
      "Recorded in September 2026 using an earlier hosted model, deepseek-v4-flash. The current demo uses Nemotron. This example illustrates the response and source format; it is not a new answer from the running service.",
  },
  limits: [
    "Retrieval recall and answer quality are different. A 68% chance of retrieving the correct page does not mean 68% of answers are correct. The end-to-end figures were measured before the glossary, at 64%.",
    "The local qwen baseline fabricated answers to two of nine deliberately unanswerable questions. In the November hosted-model run, two responses to unanswerable questions quoted the available pages and stated what they did not cover; that automatic classification has not been reviewed by a person.",
    "Prompt fencing did not meet the attack-resistance threshold and did not resolve the measured prompt-leak case. The service should not be treated as injection-resistant.",
    "The tool searches indexed SQLAlchemy documentation; it does not inspect a caller’s application or verify a suggested database change against their codebase.",
  ],
}
