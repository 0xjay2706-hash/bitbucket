"use client"

import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Search, X, Calendar } from "lucide-react"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { Calendar as CalendarComponent } from "@/components/ui/calendar"
import { useState } from "react"
import { format } from "date-fns"

interface PRFiltersProps {
  filters: {
    repository: string
    status: string
    targetBranch: string
    reviewer: string
    search: string
    dateRange: string
  }
  onFilterChange: (filters: PRFiltersProps["filters"]) => void
}

const repositories = [
  { value: "all", label: "All Repositories" },
  { value: "frontend-app", label: "frontend-app" },
  { value: "api-service", label: "api-service" },
  { value: "shared-utils", label: "shared-utils" },
  { value: "backend-service", label: "backend-service" },
]

const statuses = [
  { value: "all", label: "All Status" },
  { value: "open", label: "Open" },
  { value: "merged", label: "Merged" },
  { value: "declined", label: "Declined" },
]

const branches = [
  { value: "all", label: "All Branches" },
  { value: "main", label: "main" },
  { value: "develop", label: "develop" },
  { value: "staging", label: "staging" },
]

const reviewers = [
  { value: "all", label: "All Reviewers" },
  { value: "sarah-chen", label: "Sarah Chen" },
  { value: "mike-johnson", label: "Mike Johnson" },
  { value: "emily-davis", label: "Emily Davis" },
  { value: "alex-kim", label: "Alex Kim" },
]

export function PRFilters({ filters, onFilterChange }: PRFiltersProps) {
  const [date, setDate] = useState<Date | undefined>()

  const updateFilter = (key: keyof typeof filters, value: string) => {
    onFilterChange({ ...filters, [key]: value })
  }

  const clearFilters = () => {
    onFilterChange({
      repository: "all",
      status: "open",
      targetBranch: "all",
      reviewer: "all",
      search: "",
      dateRange: "all",
    })
    setDate(undefined)
  }

  const hasActiveFilters =
    filters.repository !== "all" ||
    filters.status !== "open" ||
    filters.targetBranch !== "all" ||
    filters.reviewer !== "all" ||
    filters.search !== "" ||
    date !== undefined

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        {/* Search */}
        <div className="relative flex-1 min-w-[200px] max-w-sm">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search pull requests..."
            value={filters.search}
            onChange={(e) => updateFilter("search", e.target.value)}
            className="pl-9 bg-secondary border-border"
          />
        </div>

        {/* Repository */}
        <Select
          value={filters.repository}
          onValueChange={(value) => updateFilter("repository", value)}
        >
          <SelectTrigger className="w-44 bg-secondary border-border">
            <SelectValue placeholder="Repository" />
          </SelectTrigger>
          <SelectContent>
            {repositories.map((repo) => (
              <SelectItem key={repo.value} value={repo.value}>
                {repo.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Status */}
        <Select
          value={filters.status}
          onValueChange={(value) => updateFilter("status", value)}
        >
          <SelectTrigger className="w-36 bg-secondary border-border">
            <SelectValue placeholder="Status" />
          </SelectTrigger>
          <SelectContent>
            {statuses.map((status) => (
              <SelectItem key={status.value} value={status.value}>
                {status.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Target Branch */}
        <Select
          value={filters.targetBranch}
          onValueChange={(value) => updateFilter("targetBranch", value)}
        >
          <SelectTrigger className="w-40 bg-secondary border-border">
            <SelectValue placeholder="Target Branch" />
          </SelectTrigger>
          <SelectContent>
            {branches.map((branch) => (
              <SelectItem key={branch.value} value={branch.value}>
                {branch.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Reviewer */}
        <Select
          value={filters.reviewer}
          onValueChange={(value) => updateFilter("reviewer", value)}
        >
          <SelectTrigger className="w-40 bg-secondary border-border">
            <SelectValue placeholder="Reviewer" />
          </SelectTrigger>
          <SelectContent>
            {reviewers.map((reviewer) => (
              <SelectItem key={reviewer.value} value={reviewer.value}>
                {reviewer.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Date Filter */}
        <Popover>
          <PopoverTrigger asChild>
            <Button variant="outline" className="w-40 justify-start bg-secondary border-border">
              <Calendar className="mr-2 h-4 w-4" />
              {date ? format(date, "MMM d, yyyy") : "Date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <CalendarComponent
              mode="single"
              selected={date}
              onSelect={setDate}
              initialFocus
            />
          </PopoverContent>
        </Popover>

        {/* Clear Filters */}
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={clearFilters}
            className="text-muted-foreground"
          >
            <X className="mr-1 h-4 w-4" />
            Clear
          </Button>
        )}
      </div>
    </div>
  )
}
