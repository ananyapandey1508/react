"use client"

import * as React from "react"
import { InputField } from "@/components/ui/input-field"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export function InputFieldDemo() {
  const [values, setValues] = React.useState({
    basic: "",
    email: "",
    password: "",
    disabled: "Disabled input",
    error: "Invalid input",
    loading: "",
    clearable: "Clear me!",
  })

  const [loading, setLoading] = React.useState(false)

  const handleLoadingDemo = () => {
    setLoading(true)
    setTimeout(() => setLoading(false), 2000)
  }

  return (
    <div className="space-y-6">
      {/* Variants */}
      <Card>
        <CardHeader>
          <CardTitle>Variants</CardTitle>
          <CardDescription>Different visual styles for the input field</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InputField
              label="Outlined (Default)"
              placeholder="Enter text..."
              variant="outlined"
              value={values.basic}
              onChange={(e) => setValues((prev) => ({ ...prev, basic: e.target.value }))}
            />
            <InputField
              label="Filled"
              placeholder="Enter text..."
              variant="filled"
              value={values.basic}
              onChange={(e) => setValues((prev) => ({ ...prev, basic: e.target.value }))}
            />
            <InputField
              label="Ghost"
              placeholder="Enter text..."
              variant="ghost"
              value={values.basic}
              onChange={(e) => setValues((prev) => ({ ...prev, basic: e.target.value }))}
            />
          </div>
        </CardContent>
      </Card>

      {/* Sizes */}
      <Card>
        <CardHeader>
          <CardTitle>Sizes</CardTitle>
          <CardDescription>Different sizes for various use cases</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <InputField
              label="Small"
              placeholder="Small input"
              size="sm"
              value={values.basic}
              onChange={(e) => setValues((prev) => ({ ...prev, basic: e.target.value }))}
            />
            <InputField
              label="Medium (Default)"
              placeholder="Medium input"
              size="md"
              value={values.basic}
              onChange={(e) => setValues((prev) => ({ ...prev, basic: e.target.value }))}
            />
            <InputField
              label="Large"
              placeholder="Large input"
              size="lg"
              value={values.basic}
              onChange={(e) => setValues((prev) => ({ ...prev, basic: e.target.value }))}
            />
          </div>
        </CardContent>
      </Card>

      {/* States */}
      <Card>
        <CardHeader>
          <CardTitle>States</CardTitle>
          <CardDescription>Different states and special features</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <InputField
              label="Email with Helper Text"
              type="email"
              placeholder="Enter your email"
              helperText="We'll never share your email with anyone else."
              value={values.email}
              onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
            />
            <InputField
              label="Password with Toggle"
              type="password"
              placeholder="Enter password"
              value={values.password}
              onChange={(e) => setValues((prev) => ({ ...prev, password: e.target.value }))}
            />
            <InputField
              label="Disabled Input"
              placeholder="This is disabled"
              disabled
              value={values.disabled}
              onChange={(e) => setValues((prev) => ({ ...prev, disabled: e.target.value }))}
            />
            <InputField
              label="Error State"
              placeholder="This has an error"
              invalid
              errorMessage="This field is required"
              value={values.error}
              onChange={(e) => setValues((prev) => ({ ...prev, error: e.target.value }))}
            />
            <InputField
              label="Loading State"
              placeholder="Processing..."
              loading={loading}
              value={values.loading}
              onChange={(e) => setValues((prev) => ({ ...prev, loading: e.target.value }))}
              helperText={loading ? "Processing your input..." : "Click the button below to simulate loading"}
            />
            <InputField
              label="Clearable Input"
              placeholder="Type something to see clear button"
              clearable
              value={values.clearable}
              onChange={(e) => setValues((prev) => ({ ...prev, clearable: e.target.value }))}
              onClear={() => setValues((prev) => ({ ...prev, clearable: "" }))}
            />
          </div>
          <div className="pt-2">
            <button
              onClick={handleLoadingDemo}
              className="px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90 transition-colors"
              disabled={loading}
            >
              {loading ? "Loading..." : "Test Loading State"}
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
