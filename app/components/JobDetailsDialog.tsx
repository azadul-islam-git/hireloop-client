"use client"

import { useState } from "react"
import { EyeIcon, MoreVerticalIcon } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { Job } from "../dashboard/recruiter/manage-jobs/page"

const TYPE_BADGE: Record<string, string> = {
  "Full-time": "border-sky-500/30 bg-sky-500/10 text-sky-600 dark:text-sky-400",
  "Part-time":
    "border-violet-500/30 bg-violet-500/10 text-violet-600 dark:text-violet-400",
}

function StatusPill({ status }: { status: Job["status"] }) {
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

function MetaItem({
  label,
  children,
}: {
  label: string
  children: React.ReactNode
}) {
  return (
    <div>
      <dt className="text-xs font-medium tracking-wider text-muted-foreground uppercase">
        {label}
      </dt>
      <dd className="mt-1 text-sm font-medium text-foreground">{children}</dd>
    </div>
  )
}

const JobDetailsDialog = ({ job }: { job: Job }) => {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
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
          <DropdownMenuItem onClick={() => setIsOpen(true)}>
            <EyeIcon />
            View details
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-h-[85vh] overflow-y-auto sm:max-w-lg">
          <DialogHeader className="pr-8">
            <DialogTitle>{job.title}</DialogTitle>
            <DialogDescription className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5">
              <span className="font-medium text-foreground">{job.company}</span>
              <span aria-hidden="true">·</span>
              <span>{job.location}</span>
            </DialogDescription>
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span
                className={cn(
                  "inline-flex rounded-full border px-2.5 py-1 text-xs font-medium",
                  TYPE_BADGE[job.type] ??
                    "border-border bg-muted text-muted-foreground"
                )}
              >
                {job.type}
              </span>
              <StatusPill status={job.status} />
              <span className="inline-flex rounded-full border border-border bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">
                {job.isRemote ? "Remote" : "On-site"}
              </span>
            </div>
          </DialogHeader>

          <dl className="grid grid-cols-2 gap-x-4 gap-y-3.5 rounded-xl border border-border/60 bg-muted/40 p-3.5">
            <MetaItem label="Department">{job.department}</MetaItem>
            <MetaItem label="Compensation">{job.compensation}</MetaItem>
            <MetaItem label="Applicants">{job.applicants} Candidates</MetaItem>
            <MetaItem label="Deadline">{job.deadline}</MetaItem>
          </dl>

          {job.responsibilities && (
            <div className="space-y-1.5">
              <h3 className="text-sm font-semibold text-foreground">
                Responsibilities
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {job.responsibilities}
              </p>
            </div>
          )}

          {job.qualifications && (
            <div className="space-y-1.5">
              <h3 className="text-sm font-semibold text-foreground">
                Qualifications
              </h3>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {job.qualifications}
              </p>
            </div>
          )}

          <DialogFooter showCloseButton />
        </DialogContent>
      </Dialog>
    </>
  )
}

export default JobDetailsDialog
