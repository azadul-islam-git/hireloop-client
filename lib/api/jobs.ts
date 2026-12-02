const BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000"

type ApiJob = {
  _id: string
  title: string
  category: string
  company: string
  location: string
  jobType: string
  minSalary: number
  maxSalary: number
  salaryFrequency: string
  deadline: string
  isRemote?: boolean
  responsibilities?: string
  qualifications?: string
}

export type Job = {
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
  isRemote: boolean
  responsibilities?: string
  qualifications?: string
}

const toJob = (job: ApiJob): Job => {
  const isExpired = new Date(job.deadline) < new Date()

  return {
    _id: job._id,
    title: job.title,
    department: job.category,
    deptColor: getDepartmentColor(job.category),
    company: job.company,
    location: job.location,
    type: job.jobType,
    compensation: `${job.minSalary} – ${job.maxSalary} / ${job.salaryFrequency}`,
    applicants: 0,
    status: isExpired ? "Expired" : "Active",
    deadline: job.deadline,
    deadlineNote: `Deadline: ${job.deadline}`,
    // Extra detail passed through for the "View details" dialog.
    isRemote: job.isRemote ?? false,
    responsibilities: job.responsibilities,
    qualifications: job.qualifications,
  }
}

export const getJobs = async (query: string = ""): Promise<Job[]> => {
  const response = await fetch(`${BASE_URL}/jobs?${query}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  })
  const jobs = await response.json()
  return jobs.map(toJob)
}

/** Fetch one job by id, or null when it doesn't exist (or the id is malformed). */
export const getJobById = async (id: string): Promise<Job | null> => {
  const response = await fetch(`${BASE_URL}/jobs/${encodeURIComponent(id)}`, {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
  })
  if (!response.ok) return null
  const job = await response.json()
  return toJob(job)
}

function getDepartmentColor(category: string) {
  const colors: Record<string, string> = {
    engineering: "text-sky-500",
    design: "text-purple-500",
    marketing: "text-pink-500",
    sales: "text-orange-500",
    finance: "text-green-500",
    operations: "text-yellow-500",
    other: "text-gray-500",
  }

  return colors[category] || "text-gray-500"
}
