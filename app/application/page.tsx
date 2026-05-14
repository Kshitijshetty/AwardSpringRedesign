import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const checklist = [
  {
    heading: "Takes about 8 minutes",
    detail: "Most questions are quick — just a few selects and checkboxes.",
  },
  {
    heading: "We pre-fill what we know",
    detail:
      "Your name and student ID are already loaded from your student account.",
  },
  {
    heading: "Have income details handy",
    detail: "Need-based awards require household income and tuition figures.",
  },
];

export default function ApplicationPreflightPage() {
  return (
    <div className="max-w-[520px]">
      <Link
        href="/dashboard"
        className="text-sm text-muted-foreground hover:text-primary mb-8 inline-flex items-center gap-1.5 transition-colors"
      >
        ← Back to Dashboard
      </Link>

      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight mb-1">
          Before you start
        </h1>
        <p className="text-sm text-muted-foreground">
          Here&apos;s what to expect
        </p>
      </div>

      <div className="space-y-3 mb-8">
        {checklist.map((item) => (
          <Card key={item.heading} size="sm">
            <CardContent className="flex items-start gap-3 py-3">
              <div
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/10"
                aria-hidden
              >
                <svg
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="w-3 h-3 text-primary"
                >
                  <polyline points="10 3 4.5 9 2 6.5" />
                </svg>
              </div>
              <div>
                <p className="text-sm font-medium">{item.heading}</p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {item.detail}
                </p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Button render={<Link href="/application/step/1" />} className="h-10 px-6">
        Start Application
      </Button>
    </div>
  );
}
