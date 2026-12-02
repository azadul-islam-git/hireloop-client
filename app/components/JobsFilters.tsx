"use client"

import * as React from "react"

import { Checkbox } from "@/components/ui/checkbox"

// Options match what the backend `/jobs` endpoint accepts (?jobType=...,
// ?category=..., ?isRemote=true). The category labels double as the search
// values, so they stay lowercase.
const JOB_TYPES = ["Full-time", "Part-time", "Contract", "Internship"]
const CATEGORIES = [
  "engineering",
  "design",
  "marketing",
  "sales",
  "finance",
  "operations",
  "other",
]

export type AppliedFilters = {
  jobType?: string
  category?: string
  isRemote?: boolean
}

const capitalize = (value: string) =>
  value.charAt(0).toUpperCase() + value.slice(1)

const FilterGroup = ({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) => (
  <div>
    <h3 className="text-sm font-semibold text-foreground">{title}</h3>
    <div className="mt-3 space-y-2.5">{children}</div>
  </div>
)

const FilterCheckbox = ({
  label,
  checked,
  onCheckedChange,
}: {
  label: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
}) => (
  <label className="flex cursor-pointer items-center gap-2.5 text-sm text-muted-foreground transition-colors hover:text-foreground">
    <Checkbox checked={checked} onCheckedChange={onCheckedChange} />
    <span>{label}</span>
  </label>
)

/**
 * Left-hand filter panel. One job type / one category can be active at a
 * time — picking another replaces the current one, clicking the active box
 * clears it (which also matches the backend's single-value params).
 *
 * Checkboxes only update local state for now — syncing them into the URL
 * (so the server page re-fetches) is intentionally left out and can be
 * added in `onCheckedChange` later.
 */
const JobsFilters = ({ initial }: { initial?: AppliedFilters }) => {
  const [jobType, setJobType] = React.useState<string | undefined>(
    initial?.jobType
  )
  const [category, setCategory] = React.useState<string | undefined>(
    initial?.category
  )
  const [isRemote, setIsRemote] = React.useState(initial?.isRemote ?? false)

  const selectOne = (
    current: string | undefined,
    setCurrent: (value: string | undefined) => void,
    value: string,
    checked: boolean
  ) => setCurrent(checked ? value : current === value ? undefined : current)

  return (
    <aside className="h-fit rounded-xl border border-border/60 bg-card/60 p-5 shadow-sm">
      <h2 className="text-lg font-semibold tracking-tight text-foreground">
        Filters
      </h2>
      <div className="mt-5 space-y-6">
        <FilterGroup title="Job Type">
          {JOB_TYPES.map((value) => (
            <FilterCheckbox
              key={value}
              label={value}
              checked={jobType === value}
              onCheckedChange={(checked) =>
                selectOne(jobType, setJobType, value, checked)
              }
            />
          ))}
        </FilterGroup>

        <FilterGroup title="Remote">
          <FilterCheckbox
            label="Remote only"
            checked={isRemote}
            onCheckedChange={setIsRemote}
          />
        </FilterGroup>

        <FilterGroup title="Category">
          {CATEGORIES.map((value) => (
            <FilterCheckbox
              key={value}
              label={capitalize(value)}
              checked={category === value}
              onCheckedChange={(checked) =>
                selectOne(category, setCategory, value, checked)
              }
            />
          ))}
        </FilterGroup>
      </div>
    </aside>
  )
}

export default JobsFilters
