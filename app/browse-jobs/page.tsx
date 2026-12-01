import { getJobs } from "@/lib/api/jobs"
import React from "react"

const BrowseJobsPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) => {
  const search = await searchParams
  //   console.log(search)
  const urlSearchParams = new URLSearchParams(search as Record<string, string>)
  const query = urlSearchParams.toString()
  //   console.log(query)
  const jobs = await getJobs(query)

  return (
    <div>
      <h1>Browse Jobs</h1>
      <ul>
        {jobs.map((job: { _id: string | number; title: string }) => {
          return <li key={job._id}>{job.title}</li>
        })}
      </ul>
    </div>
  )
}

export default BrowseJobsPage
