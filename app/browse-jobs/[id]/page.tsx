import Link from "next/link"
import { notFound } from "next/navigation"
import {
  BanknoteIcon,
  BookmarkIcon,
  BriefcaseIcon,
  CalendarIcon,
  ClockIcon,
  MapPinIcon,
  type LucideIcon,
} from "lucide-react"

import { getJob } from "@/lib/api/jobs"

type Params = Promise<{ id: string }>

const StatCard = ({
  icon: Icon,
  label,
  value,
}: {
  icon: LucideIcon
  label: string
  value: string
}) => (
  <div className="rounded-xl border border-border/60 bg-card/60 p-4 shadow-sm">
    <p className="flex items-center gap-1.5 text-xs font-medium tracking-wide text-muted-foreground uppercase">
      <Icon aria-hidden="true" className="size-3.5" />
      {label}
    </p>
    <p className="mt-2 text-sm font-semibold wrap-break-word text-foreground">
      {value}
    </p>
  </div>
)

/** "a, b, and c" duties → ["A", "B", "C"] bullets. */
const responsibilityItems = (text?: string) =>
  (text ?? "")
    .split(",")
    .map((item) =>
      item
        .trim()
        .replace(/^and\s+/i, "")
        .replace(/^./, (char) => char.toUpperCase())
    )
    .filter(Boolean)

/** Qualifications arrive as sentences — split on the period, keep them whole. */
const requirementItems = (text?: string) =>
  (text ?? "")
    .split(/(?<=\.)\s+/)
    .map((item) => item.trim())
    .filter(Boolean)

/**
 * Public job details. The URL is the source of truth: `params.id` goes
 * straight to `getJob()`, and an unknown (or malformed) id renders the
 * framework's 404 via `notFound()`.
 */
const JobDetailsPage = async ({ params }: { params: Params }) => {
  const { id } = await params
  const job = await getJob(id)
  if (!job) notFound()

  const responsibilities = responsibilityItems(job.responsibilities)
  const requirements = requirementItems(job.qualifications)
  const industry =
    job.department.charAt(0).toUpperCase() + job.department.slice(1)

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <header className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-border/60 bg-card/60 p-6 shadow-sm">
        <div className="flex min-w-0 items-start gap-4">
          <div className="flex size-14 shrink-0 items-center justify-center rounded-xl border border-border/60 bg-muted">
            <BriefcaseIcon
              aria-hidden="true"
              className="size-6 text-muted-foreground"
            />
          </div>
          <div className="min-w-0">
            <h1 className="text-2xl font-bold tracking-tight text-foreground">
              {job.title}
            </h1>
            <p className="mt-1.5 flex flex-wrap items-center gap-x-1.5 text-sm text-muted-foreground">
              <span className="font-medium text-foreground/80">
                {job.company}
              </span>
              <span aria-hidden="true">•</span>
              <span>{job.location}</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label={`Save ${job.title}`}
            className="rounded-lg border border-border/60 bg-background p-2.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <BookmarkIcon aria-hidden="true" className="size-4" />
          </button>
          {/* No apply backend yet — gate on auth for now. */}
          <Link
            href="/signin"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-opacity outline-none hover:opacity-90 focus-visible:ring-3 focus-visible:ring-ring/50"
          >
            Apply Now
          </Link>
        </div>
      </header>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_300px]">
        <div className="min-w-0 space-y-6">
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <StatCard
              icon={BanknoteIcon}
              label="Salary Range"
              value={job.compensation}
            />
            <StatCard icon={MapPinIcon} label="Location" value={job.location} />
            <StatCard icon={ClockIcon} label="Job Type" value={job.type} />
            <StatCard
              icon={CalendarIcon}
              label="Deadline"
              value={job.deadline}
            />
          </div>

          <section className="rounded-xl border border-border/60 bg-card/60 p-6 shadow-sm">
            <div className="divide-y divide-border/60">
              {responsibilities.length > 0 && (
                <div className="space-y-3 py-6 first:pt-0 last:pb-0">
                  <h2 className="text-base font-semibold text-foreground sm:text-lg">
                    Responsibilities
                  </h2>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                    {responsibilities.map((item, i) => (
                      <li key={`${i}-${item}`}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {requirements.length > 0 && (
                <div className="space-y-3 py-6 first:pt-0 last:pb-0">
                  <h2 className="text-base font-semibold text-foreground sm:text-lg">
                    Requirements
                  </h2>
                  <ul className="list-disc space-y-2 pl-5 text-sm leading-relaxed text-muted-foreground">
                    {requirements.map((item, i) => (
                      <li key={`${i}-${item}`}>{item}</li>
                    ))}
                  </ul>
                </div>
              )}

              {responsibilities.length === 0 && requirements.length === 0 && (
                <p className="text-sm text-muted-foreground">
                  No details provided for this job yet.
                </p>
              )}
            </div>
          </section>
        </div>

        <aside className="rounded-xl border border-border/60 bg-card/60 p-6 shadow-sm lg:self-start">
          <h2 className="text-base font-semibold text-foreground">
            Company Overview
          </h2>
          <div className="mt-4 flex aspect-video items-center justify-center rounded-lg bg-muted">
            <BriefcaseIcon
              aria-hidden="true"
              className="size-8 text-muted-foreground"
            />
          </div>
          <dl className="mt-4 divide-y divide-border/60">
            <div className="flex items-center justify-between gap-3 py-3">
              <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Industry
              </dt>
              <dd className="text-sm font-medium text-foreground">
                {industry}
              </dd>
            </div>
            <div className="flex items-center justify-between gap-3 py-3">
              <dt className="text-xs font-medium tracking-wide text-muted-foreground uppercase">
                Workplace
              </dt>
              <dd className="text-sm font-medium text-foreground">
                {job.isRemote ? "Remote" : "On-site"}
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  )
}

export default JobDetailsPage
