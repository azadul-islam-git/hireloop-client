"use client"
import { Button } from "@/components/ui/button"
import { applyToJob } from "@/lib/actions/applications"
import { useSession } from "@/lib/auth-client"
import { useRouter } from "next/navigation"

const ApplyNowButton = ({
  job,
}: {
  job: { _id: string; title: string; company: string }
}) => {
  const { data: session } = useSession()
  const user = session?.user
  const router = useRouter()

  const handleApplyNow = async () => {
    if (!user) {
      router.push(`/signin?redirectTo=/browse-jobs/${job._id}`)
      return
    } else if (user.role === "seeker") {
      //save application to database
      const application = {
        jobId: job._id,
        userId: user.id,
        email: user.email,
        name: user.name,
        jobTitle: job.title,
        companyName: job.company,
      }
      const result = await applyToJob(application)
      if (result.insertedId) {
        console.log("application submitted successfully")
        router.push("/browse-jobs")
      }
    } else {
      console.log("user is not job seeker")
    }
  }

  return (
    <Button
      type="button"
      onClick={handleApplyNow}
      className="inline-flex h-9 items-center justify-center rounded-lg bg-foreground px-4 text-sm font-medium text-background transition-opacity outline-none hover:opacity-90 focus-visible:ring-3 focus-visible:ring-ring/50"
    >
      Apply Now
    </Button>
  )
}

export default ApplyNowButton
