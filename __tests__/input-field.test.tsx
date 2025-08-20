"use client"

import { render, screen, fireEvent } from "@testing-library/react"
import { InputField } from "@/components/ui/input-field"
import jest from "jest" // Import jest to fix the undeclared variable error

describe("InputField", () => {
  it("renders with label and placeholder", () => {
    render(<InputField label="Test Label" placeholder="Test placeholder" />)

    expect(screen.getByLabelText("Test Label")).toBeInTheDocument()
    expect(screen.getByPlaceholderText("Test placeholder")).toBeInTheDocument()
  })

  it("shows error message when invalid", () => {
    render(<InputField label="Test Input" invalid errorMessage="This field is required" />)

    expect(screen.getByText("This field is required")).toBeInTheDocument()
  })

  it("shows helper text when provided", () => {
    render(<InputField label="Test Input" helperText="This is helper text" />)

    expect(screen.getByText("This is helper text")).toBeInTheDocument()
  })

  it("handles password toggle", () => {
    render(<InputField label="Password" type="password" value="secret" />)

    const input = screen.getByLabelText("Password") as HTMLInputElement
    const toggleButton = screen.getByLabelText("Show password")

    expect(input.type).toBe("password")

    fireEvent.click(toggleButton)
    expect(input.type).toBe("text")
  })

  it("handles clear functionality", () => {
    const mockOnClear = jest.fn()
    const mockOnChange = jest.fn()

    render(<InputField label="Test Input" value="test value" clearable onClear={mockOnClear} onChange={mockOnChange} />)

    const clearButton = screen.getByLabelText("Clear input")
    fireEvent.click(clearButton)

    expect(mockOnClear).toHaveBeenCalled()
  })

  it("is disabled when loading", () => {
    render(<InputField label="Test Input" loading />)

    const input = screen.getByLabelText("Test Input")
    expect(input).toBeDisabled()
  })

  it("applies correct size classes", () => {
    const { rerender } = render(<InputField label="Test Input" size="sm" />)

    let input = screen.getByLabelText("Test Input")
    expect(input).toHaveClass("h-8")

    rerender(<InputField label="Test Input" size="lg" />)

    input = screen.getByLabelText("Test Input")
    expect(input).toHaveClass("h-12")
  })
})
