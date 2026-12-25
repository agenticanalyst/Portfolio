import Image from "next/image";
import type { CertificationItem } from "@/content/schema";
import { ArrowUpRightIcon, AwardIcon } from "./Icons";

interface CertificationCardProps {
  certification: CertificationItem;
}

export function CertificationCard({ certification }: CertificationCardProps) {
  if (!certification.verified) return null;

  return (
    <article className="flex flex-col justify-between rounded-xl border border-line bg-surface-subtle p-5">
      <div>
        {certification.imagePath ? (
          <div className="relative mb-4 aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-surface">
            <Image
              src={certification.imagePath}
              alt={`${certification.title} certificate`}
              fill
              loading="lazy"
              sizes="(max-width: 768px) 100vw, 480px"
              className="object-cover"
            />
          </div>
        ) : null}

        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-accent">
            <AwardIcon className="h-3.5 w-3.5" />
            {certification.issuer}
          </span>
          {certification.issueDate ? (
            <span className="font-mono text-[11px] text-ink-muted">
              {certification.issueDate}
            </span>
          ) : null}
        </div>

        <h3 className="text-sm font-semibold leading-snug text-ink sm:text-[15px]">
          {certification.title}
        </h3>
      </div>

      {certification.credentialUrl ? (
        <div className="mt-4 border-t border-line pt-3">
          <a
            href={certification.credentialUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-medium text-accent hover:text-accent-hover"
          >
            <span>View credential</span>
            <ArrowUpRightIcon className="h-3.5 w-3.5" />
          </a>
        </div>
      ) : (
        <p className="mt-4 border-t border-line pt-3 font-mono text-[10px] uppercase tracking-wider text-ink-muted">
          TODO: credential link
        </p>
      )}
    </article>
  );
}
