import Link from "next/link";
import { caseStudyFor, ctaFor, teaserFor } from "@/data/case-studies";

/**
 * The button under a piece on the videos-only and stills-only pages, leading to
 * that piece's own page (with its numbers, where there are any). Same wording
 * as the buttons on Our Work.
 */
export default function RailCaseLink({ project }: { project: string }) {
  const study = caseStudyFor(project);
  if (!study) return null;
  return (
    <Link
      href={`/work/${study.slug}`}
      className="group/cta flex w-full items-center justify-between gap-3 border border-black bg-black px-3 py-3 font-mono text-[10px] uppercase tracking-[0.1em] text-white transition-colors hover:bg-white hover:text-black md:px-4 md:text-[11px] md:tracking-[0.2em]"
    >
      {ctaFor(study)}
      <span
        aria-hidden="true"
        className="text-sm leading-none transition-transform duration-300 group-hover/cta:translate-x-1"
      >
        →
      </span>
    </Link>
  );
}
