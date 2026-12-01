import React from "react"

const BrowseJobsPage = async ({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}) => {
  const search = await searchParams
  console.log(search)

  return <div>browse jobs page</div>
}

export default BrowseJobsPage
