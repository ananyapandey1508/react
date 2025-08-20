"use client"

import * as React from "react"
import { DataTable, type Column } from "@/components/ui/data-table"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface User {
  id: number
  name: string
  email: string
  role: string
  status: "active" | "inactive" | "pending"
  joinDate: string
  lastLogin: string
}

const sampleData: User[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "Admin",
    status: "active",
    joinDate: "2023-01-15",
    lastLogin: "2024-01-20",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    role: "User",
    status: "active",
    joinDate: "2023-03-22",
    lastLogin: "2024-01-19",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    role: "Moderator",
    status: "inactive",
    joinDate: "2023-06-10",
    lastLogin: "2024-01-10",
  },
  {
    id: 4,
    name: "Alice Brown",
    email: "alice@example.com",
    role: "User",
    status: "pending",
    joinDate: "2024-01-01",
    lastLogin: "Never",
  },
  {
    id: 5,
    name: "Charlie Wilson",
    email: "charlie@example.com",
    role: "User",
    status: "active",
    joinDate: "2023-09-05",
    lastLogin: "2024-01-18",
  },
]

export function DataTableDemo() {
  const [loading, setLoading] = React.useState(false)
  const [selectedRows, setSelectedRows] = React.useState<User[]>([])
  const [data, setData] = React.useState<User[]>(sampleData)

  const columns: Column<User>[] = [
    {
      key: "name",
      title: "Name",
      dataIndex: "name",
      sortable: true,
      width: "200px",
    },
    {
      key: "email",
      title: "Email",
      dataIndex: "email",
      sortable: true,
      width: "250px",
    },
    {
      key: "role",
      title: "Role",
      dataIndex: "role",
      sortable: true,
      width: "120px",
      render: (value: string) => <Badge variant={value === "Admin" ? "default" : "secondary"}>{value}</Badge>,
    },
    {
      key: "status",
      title: "Status",
      dataIndex: "status",
      sortable: true,
      width: "120px",
      align: "center",
      render: (value: string) => {
        const variants = {
          active: "default",
          inactive: "destructive",
          pending: "outline",
        } as const

        return (
          <Badge variant={variants[value as keyof typeof variants]}>
            {value.charAt(0).toUpperCase() + value.slice(1)}
          </Badge>
        )
      },
    },
    {
      key: "joinDate",
      title: "Join Date",
      dataIndex: "joinDate",
      sortable: true,
      width: "120px",
      render: (value: string) => new Date(value).toLocaleDateString(),
    },
    {
      key: "lastLogin",
      title: "Last Login",
      dataIndex: "lastLogin",
      sortable: true,
      width: "120px",
      align: "right",
      render: (value: string) =>
        value === "Never" ? <span className="text-muted-foreground">Never</span> : new Date(value).toLocaleDateString(),
    },
  ]

  const handleLoadingDemo = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 2000)
  }

  const handleEmptyDemo = () => {
    setData([])
    setTimeout(() => setData(sampleData), 3000)
  }

  return (
    <div className="space-y-6">
      {/* Basic Table */}
      <Card>
        <CardHeader>
          <CardTitle>Basic Data Table</CardTitle>
          <CardDescription>A data table with sorting, custom rendering, and responsive design</CardDescription>
        </CardHeader>
        <CardContent>
          <DataTable data={data} columns={columns} loading={loading} />
        </CardContent>
      </Card>

      {/* Selectable Table */}
      <Card>
        <CardHeader>
          <CardTitle>Selectable Data Table</CardTitle>
          <CardDescription>Table with row selection capabilities (single and multiple)</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center gap-4">
            <span className="text-sm text-muted-foreground">Selected: {selectedRows.length} row(s)</span>
            {selectedRows.length > 0 && (
              <div className="text-xs text-muted-foreground">{selectedRows.map((row) => row.name).join(", ")}</div>
            )}
          </div>
          <DataTable data={data} columns={columns} selectable onRowSelect={setSelectedRows} />
        </CardContent>
      </Card>

      {/* Demo Controls */}
      <Card>
        <CardHeader>
          <CardTitle>Demo Controls</CardTitle>
          <CardDescription>Test different states of the data table</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <button
              onClick={handleLoadingDemo}
              disabled={loading}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors disabled:opacity-50"
            >
              {loading ? "Loading..." : "Test Loading State"}
            </button>
            <button
              onClick={handleEmptyDemo}
              disabled={data.length === 0}
              className="px-4 py-2 bg-secondary text-secondary-foreground rounded-md hover:bg-secondary/90 transition-colors disabled:opacity-50"
            >
              {data.length === 0 ? "Restoring data..." : "Test Empty State"}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
