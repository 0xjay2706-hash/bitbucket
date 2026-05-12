"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { UserTable } from "@/components/users/user-table"
import { AddUserDialog } from "@/components/users/add-user-dialog"
import { EditUserDialog } from "@/components/users/edit-user-dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Plus, Search } from "lucide-react"

export interface User {
  id: string
  name: string
  email: string
  role: "admin" | "user"
  status: "active" | "inactive"
  workspaces: string[]
  lastActive: string
  createdAt: string
  avatar?: string
}

const mockUsers: User[] = [
  {
    id: "1",
    name: "Sarah Chen",
    email: "sarah.chen@example.com",
    role: "admin",
    status: "active",
    workspaces: ["acme-corp", "startup-io", "enterprise-dev"],
    lastActive: "Just now",
    createdAt: "Jan 15, 2024",
  },
  {
    id: "2",
    name: "Mike Johnson",
    email: "mike.johnson@example.com",
    role: "user",
    status: "active",
    workspaces: ["acme-corp", "startup-io"],
    lastActive: "2 hours ago",
    createdAt: "Feb 3, 2024",
  },
  {
    id: "3",
    name: "Emily Davis",
    email: "emily.davis@example.com",
    role: "user",
    status: "active",
    workspaces: ["acme-corp"],
    lastActive: "1 day ago",
    createdAt: "Mar 12, 2024",
  },
  {
    id: "4",
    name: "Alex Kim",
    email: "alex.kim@example.com",
    role: "user",
    status: "inactive",
    workspaces: ["startup-io"],
    lastActive: "1 week ago",
    createdAt: "Apr 5, 2024",
  },
  {
    id: "5",
    name: "Chris Wang",
    email: "chris.wang@example.com",
    role: "admin",
    status: "active",
    workspaces: ["enterprise-dev"],
    lastActive: "3 hours ago",
    createdAt: "May 20, 2024",
  },
]

export default function UsersPage() {
  const [users, setUsers] = useState(mockUsers)
  const [showAddDialog, setShowAddDialog] = useState(false)
  const [editUser, setEditUser] = useState<User | null>(null)
  const [filters, setFilters] = useState({
    search: "",
    role: "all",
    status: "all",
  })

  const filteredUsers = users.filter((user) => {
    if (
      filters.search &&
      !user.name.toLowerCase().includes(filters.search.toLowerCase()) &&
      !user.email.toLowerCase().includes(filters.search.toLowerCase())
    ) {
      return false
    }
    if (filters.role !== "all" && user.role !== filters.role) return false
    if (filters.status !== "all" && user.status !== filters.status) return false
    return true
  })

  const handleDeleteUser = (userId: string) => {
    setUsers(users.filter((u) => u.id !== userId))
  }

  const handleEditUser = (user: User) => {
    setEditUser(user)
  }

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold text-foreground">Users</h1>
            <p className="text-muted-foreground">
              Manage user accounts and workspace access
            </p>
          </div>
          <Button onClick={() => setShowAddDialog(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Add User
          </Button>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search users..."
              value={filters.search}
              onChange={(e) =>
                setFilters({ ...filters, search: e.target.value })
              }
              className="pl-9 bg-secondary border-border"
            />
          </div>

          <Select
            value={filters.role}
            onValueChange={(value) => setFilters({ ...filters, role: value })}
          >
            <SelectTrigger className="w-36 bg-secondary border-border">
              <SelectValue placeholder="Role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
              <SelectItem value="user">User</SelectItem>
            </SelectContent>
          </Select>

          <Select
            value={filters.status}
            onValueChange={(value) => setFilters({ ...filters, status: value })}
          >
            <SelectTrigger className="w-36 bg-secondary border-border">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Status</SelectItem>
              <SelectItem value="active">Active</SelectItem>
              <SelectItem value="inactive">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* User Table */}
        <UserTable
          users={filteredUsers}
          onEdit={handleEditUser}
          onDelete={handleDeleteUser}
        />
      </div>

      {/* Add User Dialog */}
      <AddUserDialog open={showAddDialog} onOpenChange={setShowAddDialog} />

      {/* Edit User Dialog */}
      <EditUserDialog
        user={editUser}
        open={!!editUser}
        onOpenChange={(open) => !open && setEditUser(null)}
      />
    </DashboardLayout>
  )
}
