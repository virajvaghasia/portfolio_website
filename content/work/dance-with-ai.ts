import type { OverviewCaseStudy } from "./types"

export const danceWithAI: OverviewCaseStudy = {
  kind: "overview",
  slug: "dance-with-ai",
  title: "Dance With AI",
  summary: "An academic team project that compares a learner’s dance movements with a reference performance and returns similarity feedback.",
  status: "Academic project · Published in IRJET, April 2022",
  period: "Jan 2021 – Apr 2022",
  stack: ["Python", "BlazePose", "Dynamic Time Warping", "Flask", "MongoDB"],
  links: [{ label: "Read the paper", href: "https://www.irjet.net/archives/V9/i4/IRJET-V9I4333.pdf" }],
  introduction: "The application used pose estimation to turn dance videos into movement sequences, then compared the learner’s sequence with a stored reference. The project was published in IRJET as “Dance With AI: An Interactive Dance Learning Platform”.",
  sections: [
    { title: "Pose extraction", paragraphs: ["BlazePose extracted body landmarks from the learner’s video. Those coordinates represented the movement for comparison with the reference dancer."] },
    { title: "Sequence comparison", paragraphs: ["Dynamic Time Warping aligned the movement sequences when the learner and reference performed at different tempos. The comparison produced a similarity score for feedback."] },
    { title: "Application", paragraphs: ["The platform combined a Flask application and MongoDB with the pose-comparison workflow. This was a collaborative academic project; the publication describes the team’s system."] },
  ],
}
