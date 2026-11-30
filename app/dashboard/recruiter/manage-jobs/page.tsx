import Link from "next/link"
import {
  ChevronRightIcon,
  MapPinIcon,
  MoreVerticalIcon,
  PencilIcon,
  PlusIcon,
  Trash2Icon,
  UsersIcon,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { cn } from "cn"
import { getJobs } from "@/lib/api/jobs"

type JobStatus = "Active" | "Expired"

interface Job {
  _id: string
  title: string
  department: string
  deptColor: string
  company: string
  location: string
  type: string
  compensation: string
  applicants: number
  status: "Active" | "Expired"
  deadline: string
  deadlineNote: string
}

// Sample listings — replace with backend data later.

const TYPE_BADGE: Record<string, string> = {
  "Full-time": "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400",
  "Part-time":
    "border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400",
}

function StatusBadge({ status }: { status: JobStatus }) {
  if (status === "Active") {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-medium text-emerald-600 dark:text-emerald-400">
        <span
          aria-hidden="true"
          className="size-1.5 rounded-full bg-emerald-500"
        />
        Active
      </span>
    )
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
      <span
        aria-hidden="true"
        className="size-1.5 rounded-full bg-muted-foreground/50"
      />
      Expired
    </span>
  )
}

const ManageJobsPage = async () => {
  const jobs = await getJobs()
  console.log(jobs)

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6">
      {/* Breadcrumb + title */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-muted-foreground"
      >
        <span>Manage Jobs</span>
        <ChevronRightIcon aria-hidden="true" className="size-3" />
        <span className="text-foreground">Job Listings &amp; Postings</span>
      </nav>

      <div className="mt-2 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            Manage Job Posts
          </h1>
          <p className="mt-1.5 max-w-2xl text-sm text-muted-foreground">
            Review live listings, monitor applicants, and update job details
            across your organization.
          </p>
        </div>
        <Button
          render={<Link href="/dashboard/recruiter/add-job" />}
          nativeButton={false}
          className="h-11 shrink-0 gap-2 rounded-xl bg-brand px-5 text-brand-foreground shadow-lg shadow-brand/25 hover:bg-brand/90"
        >
          <PlusIcon className="size-4" />
          New Job Post
        </Button>
      </div>

      {/* ── Listings table ─────────────────────────────────────── */}
      <div className="mt-6 rounded-xl border border-border/60 bg-card/60 shadow-sm">
        <Table>
          <TableHeader>
            <TableRow className="hover:bg-transparent">
              <TableHead className="pl-4 text-xs tracking-wider text-muted-foreground uppercase">
                Job Title &amp; Dept
              </TableHead>
              <TableHead className="text-xs tracking-wider text-muted-foreground uppercase">
                Company &amp; Location
              </TableHead>
              <TableHead className="text-xs tracking-wider text-muted-foreground uppercase">
                Type
              </TableHead>
              <TableHead className="text-xs tracking-wider text-muted-foreground uppercase">
                Compensation
              </TableHead>
              <TableHead className="text-xs tracking-wider text-muted-foreground uppercase">
                Applicants
              </TableHead>
              <TableHead className="text-xs tracking-wider text-muted-foreground uppercase">
                Status
              </TableHead>
              <TableHead className="text-xs tracking-wider text-muted-foreground uppercase">
                Deadline
              </TableHead>
              <TableHead className="pr-4 text-right text-xs tracking-wider text-muted-foreground uppercase">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {jobs.map((job: Job) => (
              <TableRow key={job._id}>
                <TableCell className="py-3 pl-4">
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-foreground">
                      {job.title}
                    </p>
                    <p className={cn("text-xs", job.deptColor)}>
                      {job.department}
                    </p>
                  </div>
                </TableCell>

                <TableCell className="py-3">
                  <div className="space-y-0.5">
                    <p className="text-sm font-medium text-foreground">
                      {job.company}
                    </p>
                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPinIcon
                        aria-hidden="true"
                        className="size-3 shrink-0"
                      />
                      {job.location}
                    </p>
                  </div>
                </TableCell>

                <TableCell className="py-3">
                  <span
                    className={cn(
                      "inline-flex rounded-full border px-2.5 py-1 text-xs font-medium",
                      TYPE_BADGE[job.type] ??
                        "border-border bg-muted text-muted-foreground"
                    )}
                  >
                    {job.type}
                  </span>
                </TableCell>

                <TableCell className="py-3 text-sm font-medium text-foreground">
                  {job.compensation}
                </TableCell>

                <TableCell className="py-3">
                  <span className="flex items-center gap-1.5 text-sm text-foreground">
                    <UsersIcon
                      aria-hidden="true"
                      className="size-4 text-muted-foreground"
                    />
                    {job.applicants} Candidates
                  </span>
                </TableCell>

                <TableCell className="py-3">
                  <StatusBadge status={job.status} />
                </TableCell>

                <TableCell className="py-3">
                  <div className="space-y-0.5">
                    <p
                      className={cn(
                        "text-sm font-medium",
                        job.status === "Active"
                          ? "text-foreground"
                          : "text-muted-foreground"
                      )}
                    >
                      {job.deadline}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {job.deadlineNote}
                    </p>
                  </div>
                </TableCell>

                <TableCell className="py-3 pr-4">
                  <div className="flex items-center justify-end gap-1.5">
                    <Button
                      variant="outline"
                      size="sm"
                      className="h-8 gap-1.5 rounded-lg border-brand/30 bg-brand/10 text-brand-accent hover:bg-brand/20 hover:text-brand-accent"
                    >
                      <PencilIcon className="size-3.5" />
                      Update
                    </Button>

                    <Button
                      variant="ghost"
                      size="icon-sm"
                      aria-label={`Delete ${job.title}`}
                      className="text-muted-foreground hover:text-destructive"
                    >
                      <Trash2Icon className="size-4" />
                    </Button>

                    <DropdownMenu>
                      <DropdownMenuTrigger
                        render={
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            aria-label={`More actions for ${job.title}`}
                            className="text-muted-foreground"
                          />
                        }
                      >
                        <MoreVerticalIcon className="size-4" />
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>View details</DropdownMenuItem>
                        <DropdownMenuItem>Duplicate</DropdownMenuItem>
                        <DropdownMenuItem variant="destructive">
                          Close posting
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}

export default ManageJobsPage
