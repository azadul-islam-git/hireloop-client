import { getJobs } from "@/lib/api/jobs"
import JobCard from "@/app/components/JobCard"
import JobSearchBar from "@/app/components/JobSearchBar"
import JobsFilters from "@/app/components/JobsFilters"

type SearchParams = Promise<{ [key: string]: string | string[] | undefined }>

const singleOf = (value: string | string[] | undefined) =>
  Array.isArray(value) ? value[0] : value

/**
 * Public job list. Reads `searchParams` straight into `getJobs()` — the
 * backend understands `search`, `jobType`, `category` and `isRemote`.
 */
const BrowseJobsPage = async ({
  searchParams,
}: {
  searchParams: SearchParams
}) => {
  const params = await searchParams
  const urlSearchParams = new URLSearchParams(params as Record<string, string>)
  const query = urlSearchParams.toString()
  const jobs = await getJobs(query)

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
      <h1 className="sr-only">Browse Jobs</h1>

      <JobSearchBar />

      <div className="mt-6 grid gap-6 lg:grid-cols-[240px_minmax(0,1fr)]">
        <JobsFilters
          initial={{
            jobType: singleOf(params.jobType),
            category: singleOf(params.category),
            isRemote: params.isRemote === "true",
          }}
        />

        <section aria-label="Job results" className="min-w-0">
          <p className="text-base font-semibold text-foreground sm:text-lg">
            Found {jobs.length} Professional Job{jobs.length === 1 ? "" : "s"}
          </p>

          <div className="mt-4 space-y-4">
            {jobs.length === 0 ? (
              <div className="rounded-xl border border-border/60 bg-card/60 px-6 py-12 text-center">
                <p className="font-medium text-foreground">No jobs found</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Try a different search or clear some filters.
                </p>
              </div>
            ) : (
              jobs.map((job) => <JobCard key={job._id} job={job} />)
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

export default BrowseJobsPage
