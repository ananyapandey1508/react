import { render, screen, fireEvent } from "@testing-library/react"
import { DataTable, type Column } from "@/components/ui/data-table"
import { jest } from "@jest/globals"

interface TestData {
  id: number
  name: string
  email: string
}

const testData: TestData[] = [
  { id: 1, name: "John Doe", email: "john@example.com" },
  { id: 2, name: "Jane Smith", email: "jane@example.com" },
]

const testColumns: Column<TestData>[] = [
  { key: "name", title: "Name", dataIndex: "name", sortable: true },
  { key: "email", title: "Email", dataIndex: "email", sortable: true },
]

describe("DataTable", () => {
  it("renders table with data", () => {
    render(<DataTable data={testData} columns={testColumns} />)

    expect(screen.getByText("Name")).toBeInTheDocument()
    expect(screen.getByText("Email")).toBeInTheDocument()
    expect(screen.getByText("John Doe")).toBeInTheDocument()
    expect(screen.getByText("jane@example.com")).toBeInTheDocument()
  })

  it("shows loading state", () => {
    render(<DataTable data={testData} columns={testColumns} loading />)

    expect(screen.getByText("Loading...")).toBeInTheDocument()
  })

  it("shows empty state", () => {
    render(<DataTable data={[]} columns={testColumns} emptyMessage="No data found" />)

    expect(screen.getByText("No data found")).toBeInTheDocument()
  })

  it("handles sorting", () => {
    render(<DataTable data={testData} columns={testColumns} />)

    const nameHeader = screen.getByText("Name")
    fireEvent.click(nameHeader)

    // After sorting, Jane should come before John
    const rows = screen.getAllByRole("row")
    expect(rows[1]).toHaveTextContent("Jane Smith")
    expect(rows[2]).toHaveTextContent("John Doe")
  })

  it("handles row selection", () => {
    const mockOnRowSelect = jest.fn()

    render(<DataTable data={testData} columns={testColumns} selectable onRowSelect={mockOnRowSelect} />)

    const checkboxes = screen.getAllByRole("checkbox")
    fireEvent.click(checkboxes[1]) // Click first row checkbox

    expect(mockOnRowSelect).toHaveBeenCalledWith([testData[0]])
  })

  it("handles select all", () => {
    const mockOnRowSelect = jest.fn()

    render(<DataTable data={testData} columns={testColumns} selectable onRowSelect={mockOnRowSelect} />)

    const selectAllCheckbox = screen.getAllByRole("checkbox")[0]
    fireEvent.click(selectAllCheckbox)

    expect(mockOnRowSelect).toHaveBeenCalledWith(testData)
  })
})
