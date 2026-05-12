"use client"

import { useState } from "react"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  GitBranch,
  Eye,
  Check,
  GitMerge,
  MoreHorizontal,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
} from "lucide-react"
import type { PullRequest } from "@/app/(dashboard)/pull-requests/page"

interface PRTableProps {
  pullRequests: PullRequest[]
  onView: (pr: PullRequest) => void
  onApprove: (pr: PullRequest) => void
  onMerge: (pr: PullRequest) => void
}

const statusConfig = {
  open: { label: "Open", className: "bg-primary/10 text-primary" },
  merged: { label: "Merged", className: "bg-success/10 text-success" },
  declined: { label: "Declined", className: "bg-destructive/10 text-destructive" },
}

const reviewerStatusConfig = {
  pending: { className: "ring-2 ring-warning ring-offset-2 ring-offset-background" },
  approved: { className: "ring-2 ring-success ring-offset-2 ring-offset-background" },
  changes_requested: { className: "ring-2 ring-destructive ring-offset-2 ring-offset-background" },
}

export function PRTable({ pullRequests, onView, onApprove, onMerge }: PRTableProps) {
  const [sortField, setSortField] = useState<string>("updatedAt")
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const totalPages = Math.ceil(pullRequests.length / itemsPerPage)
  const paginatedPRs = pullRequests.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  const handleSort = (field: string) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc")
    } else {
      setSortField(field)
      setSortOrder("desc")
    }
  }

  if (pullRequests.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center border border-border rounded-lg bg-card">
        <div className="h-12 w-12 rounded-full bg-secondary flex items-center justify-center mb-4">
          <GitBranch className="h-6 w-6 text-muted-foreground" />
        </div>
        <h3 className="text-lg font-medium">No pull requests found</h3>
        <p className="text-muted-foreground text-sm mt-1">
          Try adjusting your filters or check back later
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="border border-border rounded-lg overflow-hidden bg-card">
        <Table>
          <TableHeader>
            <TableRow className="bg-secondary/50 hover:bg-secondary/50">
              <TableHead className="w-16">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 px-2 font-medium"
                  onClick={() => handleSort("prNumber")}
                >
                  ID
                  <ArrowUpDown className="ml-1 h-3 w-3" />
                </Button>
              </TableHead>
              <TableHead className="min-w-[200px]">
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 px-2 font-medium"
                  onClick={() => handleSort("title")}
                >
                  Title
                  <ArrowUpDown className="ml-1 h-3 w-3" />
                </Button>
              </TableHead>
              <TableHead>Repository</TableHead>
              <TableHead>Author</TableHead>
              <TableHead>Reviewers</TableHead>
              <TableHead>Branches</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 px-2 font-medium"
                  onClick={() => handleSort("updatedAt")}
                >
                  Updated
                  <ArrowUpDown className="ml-1 h-3 w-3" />
                </Button>
              </TableHead>
              <TableHead className="w-28">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedPRs.map((pr) => (
              <TableRow
                key={pr.id}
                className="hover:bg-secondary/30 cursor-pointer"
                onClick={() => onView(pr)}
              >
                <TableCell className="font-mono text-muted-foreground">
                  #{pr.prNumber}
                </TableCell>
                <TableCell>
                  <span className="font-medium line-clamp-1">{pr.title}</span>
                </TableCell>
                <TableCell>
                  <Badge variant="secondary" className="font-mono text-xs">
                    {pr.repository}
                  </Badge>
                </TableCell>
                <TableCell>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <div className="flex items-center gap-2">
                          <Avatar className="h-6 w-6">
                            <AvatarImage src={pr.author.avatar} />
                            <AvatarFallback className="text-[10px] bg-primary text-primary-foreground">
                              {pr.author.name.split(" ").map((n) => n[0]).join("")}
                            </AvatarFallback>
                          </Avatar>
                        </div>
                      </TooltipTrigger>
                      <TooltipContent>{pr.author.name}</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </TableCell>
                <TableCell>
                  <div className="flex -space-x-2">
                    <TooltipProvider>
                      {pr.reviewers.slice(0, 3).map((reviewer, index) => (
                        <Tooltip key={index}>
                          <TooltipTrigger asChild>
                            <Avatar
                              className={`h-6 w-6 border-2 border-background ${
                                reviewerStatusConfig[reviewer.status].className
                              }`}
                            >
                              <AvatarImage src={reviewer.avatar} />
                              <AvatarFallback className="text-[10px] bg-secondary">
                                {reviewer.name.split(" ").map((n) => n[0]).join("")}
                              </AvatarFallback>
                            </Avatar>
                          </TooltipTrigger>
                          <TooltipContent>
                            {reviewer.name} - {reviewer.status.replace("_", " ")}
                          </TooltipContent>
                        </Tooltip>
                      ))}
                      {pr.reviewers.length > 3 && (
                        <div className="flex items-center justify-center h-6 w-6 rounded-full bg-secondary text-[10px] font-medium border-2 border-background">
                          +{pr.reviewers.length - 3}
                        </div>
                      )}
                    </TooltipProvider>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-1 text-xs text-muted-foreground font-mono">
                    <span className="max-w-[80px] truncate">{pr.sourceBranch}</span>
                    <span>→</span>
                    <span>{pr.targetBranch}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge className={statusConfig[pr.status].className}>
                    {statusConfig[pr.status].label}
                  </Badge>
                </TableCell>
                <TableCell className="text-sm text-muted-foreground">
                  {pr.updatedAt}
                </TableCell>
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <div className="flex items-center gap-1">
                    <TooltipProvider>
                      <Tooltip>
                        <TooltipTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            onClick={() => onView(pr)}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                        </TooltipTrigger>
                        <TooltipContent>View</TooltipContent>
                      </Tooltip>
                    </TooltipProvider>

                    {pr.status === "open" && (
                      <>
                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                onClick={() => onApprove(pr)}
                                className="text-success hover:text-success"
                              >
                                <Check className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Approve</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>

                        <TooltipProvider>
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="ghost"
                                size="icon-sm"
                                onClick={() => onMerge(pr)}
                                className="text-primary hover:text-primary"
                              >
                                <GitMerge className="h-4 w-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Merge</TooltipContent>
                          </Tooltip>
                        </TooltipProvider>
                      </>
                    )}

                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon-sm">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => onView(pr)}>
                          <Eye className="mr-2 h-4 w-4" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <ExternalLink className="mr-2 h-4 w-4" />
                          Open in BitBucket
                        </DropdownMenuItem>
                        {pr.status === "open" && (
                          <>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={() => onApprove(pr)}>
                              <Check className="mr-2 h-4 w-4" />
                              Approve
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onMerge(pr)}>
                              <GitMerge className="mr-2 h-4 w-4" />
                              Merge
                            </DropdownMenuItem>
                          </>
                        )}
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-muted-foreground">
          Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
          {Math.min(currentPage * itemsPerPage, pullRequests.length)} of{" "}
          {pullRequests.length} results
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
            disabled={currentPage === 1}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <span className="text-sm">
            Page {currentPage} of {totalPages || 1}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
            disabled={currentPage === totalPages || totalPages === 0}
          >
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </div>
  )
}
