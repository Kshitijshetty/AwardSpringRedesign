import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function SubmittedPage() {
  return (
    <div className="max-w-[480px]">
      {/* Checkmark */}
      <div className="flex justify-center mb-6">
        <div
          className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center"
          aria-hidden
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="w-8 h-8 text-primary"
            aria-hidden
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        </div>
      </div>

      <h1 className="text-2xl font-semibold tracking-tight text-center mb-2">
        Application submitted!
      </h1>
      <p className="text-sm text-muted-foreground text-center mb-8">
        You&apos;ve been entered into matching for all eligible awards. You&apos;ll be
        notified of any follow-up items.
      </p>

      <Card className="mb-6">
        <CardContent className="py-5 text-center">
          <p className="text-sm">
            Based on your profile, you may qualify for{" "}
            <span className="font-semibold text-primary">8 scholarships</span>.
            We&apos;ll be in touch.
          </p>
        </CardContent>
      </Card>

      <div className="flex justify-center mb-10">
        <Button
          render={<Link href="/dashboard" />}
          className="h-10 px-6"
        >
          Back to Dashboard
        </Button>
      </div>

      {/* What happens next */}
      <div className="text-center">
        <p className="text-sm font-semibold mb-4">What happens next?</p>
        <div className="space-y-2">
          <p className="text-xs text-muted-foreground">
            We&apos;ll automatically match you to eligible awards.
          </p>
          <p className="text-xs text-muted-foreground">
            Matched scholarships will appear under Scholarships in your sidebar.
          </p>
          <p className="text-xs text-muted-foreground">
            You&apos;ll be notified by email if any follow-up items are required.
          </p>
        </div>
        <div className="mt-4">
          <Link href="/scholarships" className="text-xs text-primary hover:underline">
            View Scholarships →
          </Link>
        </div>
      </div>
    </div>
  );
}
