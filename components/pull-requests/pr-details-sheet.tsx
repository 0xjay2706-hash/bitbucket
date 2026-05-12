"use client"

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import {
  GitBranch,
  GitCommit,
  MessageSquare,
  Check,
  GitMerge,
  ExternalLink,
  Clock,
  User,
} from "lucide-react"
import type { PullRequest } from "@/app/(dashboard)/pull-requests/page"

interface PRDetailsSheetProps {
  pr: PullRequest | null
  open: boolean
  onOpenChange: (open: boolean) => void
  onApprove: (pr: PullRequest) => void
  onMerge: (pr: PullRequest) => void
}

const statusConfig = {
  open: { label: "Open", className: "bg-primary/10 text-primary" },
  merged: { label: "Merged", className: "bg-success/10 text-success" },
  declined: { label: "Declined", className: "bg-destructive/10 text-destructive" },
}

const reviewerStatusConfig = {
  pending: { label: "Pending", className: "bg-warning/10 text-warning" },
  approved: { label: "Approved", className: "bg-success/10 text-success" },
  changes_requested: { label: "Changes Requested", className: "bg-destructive/10 text-destructive" },
}

export function PRDetailsSheet({
  pr,
  open,
  onOpenChange,
  onApprove,
  onMerge,
}: PRDetailsSheetProps) {
  if (!pr) return null

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="bg-card border-border w-full sm:max-w-lg overflow-y-auto">
        <SheetHeader className="text-left">
          <div className="flex items-center gap-2">
            <Badge className={statusConfig[pr.status].className}>
              {statusConfig[pr.status].label}
            </Badge>
            <span className="text-muted-foreground font-mono text-sm">
              #{pr.prNumber}
            </span>
          </div>
          <SheetTitle className="text-xl font-semibold mt-2">
            {pr.title}
          </SheetTitle>
          <SheetDescription>
            {pr.repository}
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Branch Info */}
          <div className="flex items-center gap-2 p-3 rounded-lg bg-secondary/50">
            <GitBranch className="h-4 w-4 text-muted-foreground" />
            <div className="flex items-center gap-2 text-sm">
              <span className="font-mono text-primary">{pr.sourceBranch}</span>
              <span className="text-muted-foreground">→</span>
              <span className="font-mono">{pr.targetBranch}</span>
            </div>
          </div>

          {/* Description */}
          {pr.description && (
            <div>
              <h4 className="text-sm font-medium mb-2">Description</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {pr.description}
              </p>
            </div>
          )}

          <Separator />

          {/* Author */}
          <div>
            <h4 className="text-sm font-medium mb-3">Author</h4>
            <div className="flex items-center gap-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src={pr.author.avatar} />
                <AvatarFallback className="bg-primary text-primary-foreground text-xs">
                  {pr.author.name.split(" ").map((n) => n[0]).join("")}
                </AvatarFallback>
              </Avatar>
              <div>
                <p className="text-sm font-medium">{pr.author.name}</p>
                <p className="text-xs text-muted-foreground">
                  Created {pr.createdAt}
                </p>
              </div>
            </div>
          </div>

          <Separator />

          {/* Reviewers */}
          <div>
            <h4 className="text-sm font-medium mb-3">Reviewers</h4>
            <div className="space-y-3">
              {pr.reviewers.map((reviewer, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src={reviewer.avatar} />
                      <AvatarFallback className="bg-secondary text-xs">
                        {reviewer.name.split(" ").map((n) => n[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <p className="text-sm">{reviewer.name}</p>
                  </div>
                  <Badge className={reviewerStatusConfig[reviewer.status].className}>
                    {reviewerStatusConfig[reviewer.status].label}
                  </Badge>
                </div>
              ))}
            </div>
          </div>

          <Separator />

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4">
            <div className="text-center p-3 rounded-lg bg-secondary/50">
              <GitCommit className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
              <p className="text-lg font-semibold">{pr.commits || 0}</p>
              <p className="text-xs text-muted-foreground">Commits</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-secondary/50">
              <MessageSquare className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
              <p className="text-lg font-semibold">{pr.comments || 0}</p>
              <p className="text-xs text-muted-foreground">Comments</p>
            </div>
            <div className="text-center p-3 rounded-lg bg-secondary/50">
              <Clock className="h-4 w-4 mx-auto mb-1 text-muted-foreground" />
              <p className="text-lg font-semibold truncate">{pr.updatedAt}</p>
              <p className="text-xs text-muted-foreground">Updated</p>
            </div>
          </div>

          <Separator />

          {/* Actions */}
          <div className="space-y-3">
            {pr.status === "open" && (
              <>
                <Button
                  className="w-full"
                  variant="outline"
                  onClick={() => onApprove(pr)}
                >
                  <Check className="mr-2 h-4 w-4" />
                  Approve
                </Button>
                <Button className="w-full" onClick={() => onMerge(pr)}>
                  <GitMerge className="mr-2 h-4 w-4" />
                  Merge Pull Request
                </Button>
              </>
            )}
            <Button variant="outline" className="w-full">
              <ExternalLink className="mr-2 h-4 w-4" />
              Open in BitBucket
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
