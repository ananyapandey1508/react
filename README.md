# React Component Development Assignment

A comprehensive implementation of two React components built with TypeScript, TailwindCSS, and modern patterns.

## 🚀 Components

### 1. InputField Component
A flexible input component with validation states, variants, and accessibility features.

**Features:**
- ✅ Multiple variants: filled, outlined, ghost
- ✅ Three sizes: small, medium, large
- ✅ Validation states: normal, error, disabled, loading
- ✅ Password toggle functionality
- ✅ Clear button option
- ✅ Helper text and error messages
- ✅ Full TypeScript support
- ✅ ARIA accessibility labels
- ✅ Responsive design

### 2. DataTable Component
A feature-rich data table with sorting, selection, and loading states.

**Features:**
- ✅ Column sorting (ascending/descending/none)
- ✅ Row selection (single/multiple)
- ✅ Loading state with spinner
- ✅ Empty state with custom message
- ✅ Custom cell rendering
- ✅ Responsive design
- ✅ TypeScript generics for type safety
- ✅ ARIA accessibility support

## 🛠️ Tech Stack

- **React 18** with hooks and modern patterns
- **TypeScript** for type safety
- **TailwindCSS** for styling
- **Next.js 14** with App Router
- **Storybook** for component documentation
- **Jest & Testing Library** for testing
- **Lucide React** for icons

## 🏗️ Project Structure

\`\`\`
├── components/
│   ├── ui/
│   │   ├── input-field.tsx      # InputField component
│   │   └── data-table.tsx       # DataTable component
│   └── demos/
│       ├── input-field-demo.tsx # InputField demo page
│       └── data-table-demo.tsx  # DataTable demo page
├── stories/
│   ├── InputField.stories.tsx   # Storybook stories
│   └── DataTable.stories.tsx    # Storybook stories
├── __tests__/
│   ├── input-field.test.tsx     # Component tests
│   └── data-table.test.tsx      # Component tests
└── app/
    └── page.tsx                 # Demo application
\`\`\`

## 🎨 Design System

The components follow a consistent design system with:
- **Color Palette**: Uses CSS custom properties for theming
- **Typography**: Consistent font sizes and weights
- **Spacing**: Systematic spacing using Tailwind utilities
- **Accessibility**: WCAG compliant with proper ARIA labels
- **Responsive**: Mobile-first responsive design

## 🧪 Testing

Comprehensive test coverage including:
- Component rendering
- User interactions
- State management
- Accessibility features
- Edge cases

Run tests with:
\`\`\`bash
npm test
\`\`\`

## 📚 Storybook

Interactive component documentation with:
- All component variants
- Interactive controls
- Accessibility testing
- Usage examples

## 🚀 Getting Started

1. **Install dependencies:**
   \`\`\`bash
   npm install
   \`\`\`

2. **Run development server:**
   \`\`\`bash
   npm run dev
   \`\`\`

3. **Run Storybook:**
   \`\`\`bash
   npm run storybook
   \`\`\`

4. **Run tests:**
   \`\`\`bash
   npm test
   \`\`\`

## 📖 Usage Examples

### InputField

\`\`\`tsx
import { InputField } from '@/components/ui/input-field'

// Basic usage
<InputField
  label="Email"
  type="email"
  placeholder="Enter your email"
  helperText="We'll never share your email"
/>

// With validation
<InputField
  label="Password"
  type="password"
  invalid={hasError}
  errorMessage="Password is required"
/>

// Clearable with loading
<InputField
  label="Search"
  clearable
  loading={isSearching}
  onClear={() => setQuery('')}
/>
\`\`\`

### DataTable

\`\`\`tsx
import { DataTable, Column } from '@/components/ui/data-table'

const columns: Column<User>[] = [
  {
    key: 'name',
    title: 'Name',
    dataIndex: 'name',
    sortable: true
  },
  {
    key: 'status',
    title: 'Status',
    dataIndex: 'status',
    render: (value) => <Badge>{value}</Badge>
  }
]

<DataTable
  data={users}
  columns={columns}
  selectable
  onRowSelect={(selected) => setSelected(selected)}
/>
\`\`\`

## 🎯 Key Features Implemented

### InputField
- [x] All required props interface
- [x] Three variants (filled, outlined, ghost)
- [x] Three sizes (sm, md, lg)
- [x] All states (disabled, invalid, loading)
- [x] Password toggle functionality
- [x] Clear button with callback
- [x] Helper text and error messages
- [x] Full accessibility support

### DataTable
- [x] Generic TypeScript implementation
- [x] Column sorting with visual indicators
- [x] Row selection (single/multiple)
- [x] Loading state with spinner
- [x] Empty state with custom message
- [x] Custom cell rendering
- [x] Responsive design
- [x] Accessibility support

## 🔧 Technical Decisions

1. **TypeScript Generics**: Used for DataTable to ensure type safety across different data structures
2. **Compound Components**: InputField uses internal state management with external control support
3. **Accessibility First**: All components include proper ARIA labels and keyboard navigation
4. **Performance**: Memoized sorting and selection logic to prevent unnecessary re-renders
5. **Styling**: Used Tailwind with CSS custom properties for consistent theming

## 📱 Responsive Design

Both components are fully responsive:
- **Mobile**: Optimized layouts and touch-friendly interactions
- **Tablet**: Balanced spacing and readable typography
- **Desktop**: Full feature set with hover states

This implementation demonstrates modern React patterns, TypeScript best practices, and accessibility-first design principles.
