import type { ReactNode } from "react"
import Link from "next/link"
import {
  BanknoteIcon,
  BookmarkIcon,
  BriefcaseIcon,
  ClockIcon,
  MapPinIcon,
  WifiIcon,
  type LucideIcon,
} from "lucide-react"
import { cn } from "cn"

import type { Job } from "@/lib/api/jobs"

const Pill = ({
  icon: Icon,
  className,
  children,
}: {
  icon: LucideIcon
  className?: string
  children: ReactNode
}) => (
  <span
    className={cn(
      "inline-flex items-center gap-1.5 rounded-md border border-border/60 bg-muted px-2 py-1 text-xs font-medium text-muted-foreground",
      className
    )}
  >
    <Icon aria-hidden="true" className="size-3.5" />
    {children}
  </span>
)

const JobCard = ({ job }: { job: Job }) => (
  <article className="group relative flex items-start gap-4 rounded-xl border border-border/60 bg-card/60 p-4 shadow-sm transition-colors hover:border-brand/40">
    <div className="flex size-11 shrink-0 items-center justify-center rounded-lg border border-border/60 bg-muted">
      <BriefcaseIcon
        aria-hidden="true"
        className="size-5 text-muted-foreground"
      />
    </div>

    <div className="min-w-0 flex-1">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="text-base leading-snug font-semibold text-foreground">
            {/* Stretched link: the whole card is clickable, the bookmark
                button below sits above it via z-index. */}
            <Link
              href={`/browse-jobs/${job._id}`}
              className="rounded-sm outline-none after:absolute after:inset-0 after:rounded-xl after:content-[''] focus-visible:ring-2 focus-visible:ring-ring/50"
            >
              {job.title}
            </Link>
          </h3>
          <p className="mt-1 flex flex-wrap items-center gap-x-1.5 text-sm text-muted-foreground">
            <span className="font-medium text-foreground/80">
              {job.company}
            </span>
            <span aria-hidden="true">•</span>
            <span>{job.location}</span>
          </p>
        </div>
        <button
          type="button"
          aria-label={`Save ${job.title}`}
          className="relative z-10 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <BookmarkIcon aria-hidden="true" className="size-4" />
        </button>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <Pill icon={BanknoteIcon}>{job.compensation}</Pill>
        <Pill icon={ClockIcon}>{job.type}</Pill>
        <Pill
          icon={job.isRemote ? WifiIcon : MapPinIcon}
          className={
            job.isRemote
              ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
              : undefined
          }
        >
          {job.isRemote ? "Remote" : "On-site"}
        </Pill>
      </div>
    </div>
  </article>
)

export default JobCard
