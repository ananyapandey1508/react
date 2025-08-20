import type { Meta, StoryObj } from "@storybook/react"
import { InputField } from "@/components/ui/input-field"

const meta: Meta<typeof InputField> = {
  title: "Components/InputField",
  component: InputField,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["filled", "outlined", "ghost"],
    },
    size: {
      control: { type: "select" },
      options: ["sm", "md", "lg"],
    },
    type: {
      control: { type: "select" },
      options: ["text", "email", "password", "number", "tel", "url"],
    },
  },
}

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    label: "Default Input",
    placeholder: "Enter text...",
  },
}

export const Variants: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <InputField label="Outlined" variant="outlined" placeholder="Outlined variant" />
      <InputField label="Filled" variant="filled" placeholder="Filled variant" />
      <InputField label="Ghost" variant="ghost" placeholder="Ghost variant" />
    </div>
  ),
}

export const Sizes: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <InputField label="Small" size="sm" placeholder="Small size" />
      <InputField label="Medium" size="md" placeholder="Medium size" />
      <InputField label="Large" size="lg" placeholder="Large size" />
    </div>
  ),
}

export const States: Story = {
  render: () => (
    <div className="space-y-4 w-80">
      <InputField label="Normal" placeholder="Normal state" helperText="This is helper text" />
      <InputField label="Error" placeholder="Error state" invalid errorMessage="This field is required" />
      <InputField label="Disabled" placeholder="Disabled state" disabled value="Disabled input" />
      <InputField label="Loading" placeholder="Loading state" loading />
    </div>
  ),
}

export const Password: Story = {
  args: {
    label: "Password",
    type: "password",
    placeholder: "Enter password...",
  },
}

export const Clearable: Story = {
  args: {
    label: "Clearable Input",
    placeholder: "Type something...",
    clearable: true,
    value: "Clear me!",
  },
}

export const WithHelperText: Story = {
  args: {
    label: "Email Address",
    type: "email",
    placeholder: "Enter your email",
    helperText: "We'll never share your email with anyone else.",
  },
}

export const WithError: Story = {
  args: {
    label: "Required Field",
    placeholder: "This field is required",
    invalid: true,
    errorMessage: "Please enter a valid value",
    value: "Invalid input",
  },
}
