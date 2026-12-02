"use client"
import { Button } from "@/components/ui/button"
import { useSession } from "@/lib/auth-client"
import { useRouter } from "next/navigation"

const ApplyNowButton = ({ job }: { job: { _id: string } }) => {
  const { data: session } = useSession()
  const user = session?.user
  const router = useRouter()

  const handleApplyNow = () => {
    if (!user) {
      router.push(`/signin?redirectTo=/browse-jobs/${job._id}`)
      return
    } else {
      //save application to database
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
