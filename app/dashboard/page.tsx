"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { student, followUps } from "../lib/data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function DashboardPage() {
  const [started, setStarted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const isStarted =
      sessionStorage.getItem("as-application-started") === "true";
    setStarted(isStarted);
    if (isStarted) {
      try {
        const keys = JSON.parse(
          sessionStorage.getItem("as-answered-keys") ?? "[]"
        ) as string[];
        setProgress(Math.min(100, Math.round((keys.length / 13) * 100)));
      } catch {
        setProgress(0);
      }
    }
  }, []);

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight">
          Welcome back, {student.name.split(" ")[0]}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          Here&apos;s an overview of your scholarship journey.
        </p>
      </div>

      {/* Top cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {/* Application card */}
        <Card>
          <CardHeader>
            <CardTitle>Your Application</CardTitle>
          </CardHeader>
          <CardContent>
            {started ? (
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Progress</span>
                    <span className="font-medium tabular-nums">{progress}%</span>
                  </div>
                  <div
                    className="h-2 w-full bg-muted rounded-full overflow-hidden"
                    role="progressbar"
                    aria-valuenow={progress}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-label="Application completion"
                  >
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-500"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
                <Button
                  render={<Link href="/application" />}
                  className="h-9 px-4"
                >
                  Continue Application
                </Button>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Complete your application to be matched with scholarships you
                  qualify for.
                </p>
                <Button
                  render={<Link href="/application" />}
                  className="h-9 px-4"
                >
                  Start Application
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Scholarships card */}
        <Card>
          <CardHeader>
            <CardTitle>Scholarships</CardTitle>
          </CardHeader>
          <CardContent>
            {started ? (
              <div className="space-y-3">
                <p className="text-sm text-muted-foreground">
                  Complete your profile to see scholarships you qualify for.
                </p>
                <Badge className="rounded-full px-3 py-1 text-xs h-auto">
                  8 potential matches
                </Badge>
                <div>
                  <Link
                    href="/application"
                    className="text-xs text-primary hover:underline"
                  >
                    Complete your application to unlock all matches →
                  </Link>
                </div>
              </div>
            ) : (
              <p className="text-sm text-muted-foreground">
                Start your application to discover scholarships you may qualify
                for.
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Follow-ups */}
      {followUps.length > 0 && (
        <div>
          <h2 className="text-base font-semibold tracking-tight mb-4">
            Follow-Ups
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {followUps.map((item) => (
              <Card key={item.name}>
                <CardContent className="pt-4">
                  <Link
                    href="#"
                    className="text-primary text-sm font-semibold hover:underline block mb-1"
                  >
                    {item.name}
                  </Link>
                  <p className="text-xs text-muted-foreground mb-4">
                    You are eligible but have outstanding items due by{" "}
                    <span className="font-medium text-foreground">
                      {item.deadline}
                    </span>
                  </p>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="bg-yellow-accent text-foreground hover:bg-yellow-accent/80 h-8 px-3"
                  >
                    Complete Follow-Up
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
