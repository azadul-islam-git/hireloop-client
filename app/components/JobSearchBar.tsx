"use client"

import { SearchIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

/**
 * Search row for the browse-jobs page. A plain GET form — submitting
 * navigates to `/browse-jobs?search=...` and the server page re-fetches
 * through `getJobs()`, no client JS required.
 */
const JobSearchBar = () => {
  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
  }

  return (
    <div className="rounded-xl border border-border/60 bg-card/60 p-3 shadow-sm">
      <form
        onSubmit={handleSubmit}
        action="/browse-jobs"
        method="get"
        role="search"
        className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3"
      >
        <div className="flex flex-1 items-center gap-2 rounded-lg border border-border/60 bg-background px-3">
          <SearchIcon
            aria-hidden="true"
            className="size-4 shrink-0 text-muted-foreground"
          />
          <Input
            type="search"
            name="search"
            placeholder="Search by job title, keywords..."
            aria-label="Search by job title, keywords"
            className="h-11 flex-1 border-0 bg-transparent px-0 text-sm shadow-none focus-visible:border-transparent focus-visible:ring-0 dark:bg-transparent"
          />
        </div>
        <Button
          type="submit"
          className="h-11 shrink-0 gap-2 rounded-lg bg-foreground px-6 text-background hover:bg-foreground/90"
        >
          Search Jobs
        </Button>
      </form>
    </div>
  )
}

export default JobSearchBar
