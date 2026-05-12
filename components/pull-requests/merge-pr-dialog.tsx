"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { GitMerge, GitBranch, Loader2, AlertTriangle } from "lucide-react"
import type { PullRequest } from "@/app/(dashboard)/pull-requests/page"

interface MergePRDialogProps {
  pr: PullRequest | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

const mergeStrategies = [
  {
    value: "merge-commit",
    label: "Merge Commit",
    description: "All commits will be added with a merge commit",
  },
  {
    value: "squash",
    label: "Squash",
    description: "All commits will be squashed into a single commit",
  },
  {
    value: "fast-forward",
    label: "Fast Forward",
    description: "History will be linear with no merge commit",
  },
  {
    value: "rebase",
    label: "Rebase",
    description: "Commits will be rebased onto the target branch",
  },
]

export function MergePRDialog({ pr, open, onOpenChange }: MergePRDialogProps) {
  const [isLoading, setIsLoading] = useState(false)
  const [mergeStrategy, setMergeStrategy] = useState("merge-commit")
  const [commitMessage, setCommitMessage] = useState("")
  const [deleteSourceBranch, setDeleteSourceBranch] = useState(true)

  const selectedStrategy = mergeStrategies.find((s) => s.value === mergeStrategy)

  const handleMerge = async () => {
    setIsLoading(true)
    // Simulate merge API call
    await new Promise((resolve) => setTimeout(resolve, 2000))
    setIsLoading(false)
    onOpenChange(false)
  }

  if (!pr) return null

  const defaultCommitMessage = `Merge pull request #${pr.prNumber} from ${pr.sourceBranch}\n\n${pr.title}`

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="bg-card border-border sm:max-w-[520px]">
        <DialogHeader>
          <div className="flex items-center gap-3">
            <div className="flex items-center justify-center h-10 w-10 rounded-full bg-primary/10">
              <GitMerge className="h-5 w-5 text-primary" />
            </div>
            <div>
              <DialogTitle className="text-lg">Merge Pull Request</DialogTitle>
              <DialogDescription className="text-sm">
                #{pr.prNumber} · {pr.repository}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* PR Info */}
          <div className="p-4 rounded-lg bg-secondary/50 space-y-3">
            <h4 className="font-medium text-sm">{pr.title}</h4>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <GitBranch className="h-3 w-3" />
              <span className="font-mono">{pr.sourceBranch}</span>
              <span>→</span>
              <span className="font-mono">{pr.targetBranch}</span>
            </div>
            {pr.commits && (
              <div className="flex items-center gap-4 text-xs text-muted-foreground">
                <span>{pr.commits} commits</span>
                <span>{pr.comments} comments</span>
              </div>
            )}
          </div>

          {/* Merge Strategy */}
          <div className="space-y-2">
            <Label htmlFor="strategy">Merge Strategy</Label>
            <Select value={mergeStrategy} onValueChange={setMergeStrategy}>
              <SelectTrigger className="bg-secondary border-border">
                <SelectValue placeholder="Select merge strategy" />
              </SelectTrigger>
              <SelectContent>
                {mergeStrategies.map((strategy) => (
                  <SelectItem key={strategy.value} value={strategy.value}>
                    <div className="flex flex-col items-start">
                      <span>{strategy.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {selectedStrategy && (
              <p className="text-xs text-muted-foreground">
                {selectedStrategy.description}
              </p>
            )}
          </div>

          {/* Commit Message */}
          <div className="space-y-2">
            <Label htmlFor="commit-message">Commit Message</Label>
            <Textarea
              id="commit-message"
              placeholder={defaultCommitMessage}
              value={commitMessage}
              onChange={(e) => setCommitMessage(e.target.value)}
              className="bg-secondary border-border min-h-[100px] font-mono text-sm"
            />
            <p className="text-xs text-muted-foreground">
              Leave empty to use the default merge commit message
            </p>
          </div>

          {/* Delete Source Branch */}
          <div className="flex items-start gap-3 p-3 rounded-lg bg-secondary/50">
            <Checkbox
              id="delete-branch"
              checked={deleteSourceBranch}
              onCheckedChange={(checked) =>
                setDeleteSourceBranch(checked as boolean)
              }
              className="mt-0.5"
            />
            <div>
              <Label
                htmlFor="delete-branch"
                className="text-sm font-medium cursor-pointer"
              >
                Delete source branch
              </Label>
              <p className="text-xs text-muted-foreground mt-0.5">
                The branch <span className="font-mono">{pr.sourceBranch}</span>{" "}
                will be deleted after merging
              </p>
            </div>
          </div>

          {/* Warning */}
          <div className="flex items-start gap-3 p-3 rounded-lg bg-warning/10 border border-warning/20">
            <AlertTriangle className="h-4 w-4 text-warning mt-0.5 shrink-0" />
            <p className="text-xs text-warning">
              This action cannot be undone. Make sure all tests have passed and
              the code has been reviewed before merging.
            </p>
          </div>
        </div>

        <DialogFooter className="gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={isLoading}
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={handleMerge}
            disabled={isLoading}
            className="bg-primary hover:bg-primary/90"
          >
            {isLoading ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Merging...
              </>
            ) : (
              <>
                <GitMerge className="mr-2 h-4 w-4" />
                Merge Pull Request
              </>
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
