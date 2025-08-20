import type { Meta, StoryObj } from "@storybook/react"
import { DataTable, type Column } from "@/components/ui/data-table"
import { Badge } from "@/components/ui/badge"

interface User {
  id: number
  name: string
  email: string
  role: string
  status: "active" | "inactive" | "pending"
  joinDate: string
}

const sampleData: User[] = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "Admin",
    status: "active",
    joinDate: "2023-01-15",
  },
  {
    id: 2,
    name: "Jane Smith",
    email: "jane@example.com",
    role: "User",
    status: "active",
    joinDate: "2023-03-22",
  },
  {
    id: 3,
    name: "Bob Johnson",
    email: "bob@example.com",
    role: "Moderator",
    status: "inactive",
    joinDate: "2023-06-10",
  },
]

const columns: Column<User>[] = [
  {
    key: "name",
    title: "Name",
    dataIndex: "name",
    sortable: true,
  },
  {
    key: "email",
    title: "Email",
    dataIndex: "email",
    sortable: true,
  },
  {
    key: "role",
    title: "Role",
    dataIndex: "role",
    sortable: true,
    render: (value: string) => <Badge variant={value === "Admin" ? "default" : "secondary"}>{value}</Badge>,
  },
  {
    key: "status",
    title: "Status",
    dataIndex: "status",
    sortable: true,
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
    render: (value: string) => new Date(value).toLocaleDateString(),
  },
]

const meta: Meta<typeof DataTable> = {
  title: "Components/DataTable",
  component: DataTable,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    data: sampleData,
    columns: columns,
  },
}

export const Loading: Story = {
  args: {
    data: sampleData,
    columns: columns,
    loading: true,
  },
}

export const Empty: Story = {
  args: {
    data: [],
    columns: columns,
    emptyMessage: "No users found",
  },
}

export const Selectable: Story = {
  args: {
    data: sampleData,
    columns: columns,
    selectable: true,
    onRowSelect: (selectedRows) => {
      console.log("Selected rows:", selectedRows)
    },
  },
}

export const CustomEmpty: Story = {
  args: {
    data: [],
    columns: columns,
    emptyMessage: "🔍 No results found. Try adjusting your search criteria.",
  },
}
