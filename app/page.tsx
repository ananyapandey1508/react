import { InputFieldDemo } from "@/components/demos/input-field-demo"
import { DataTableDemo } from "@/components/demos/data-table-demo"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto py-8 px-4">
        <div className="max-w-4xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl font-bold text-foreground">React Component Assignment</h1>
            <p className="text-lg text-muted-foreground">
              InputField and DataTable components with TypeScript, TailwindCSS, and modern patterns
            </p>
          </div>

          <div className="space-y-12">
            <section className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold text-foreground">Component 1: InputField</h2>
                <p className="text-muted-foreground">
                  Flexible input component with validation states, variants, and sizes
                </p>
              </div>
              <InputFieldDemo />
            </section>

            <section className="space-y-6">
              <div className="space-y-2">
                <h2 className="text-2xl font-semibold text-foreground">Component 2: DataTable</h2>
                <p className="text-muted-foreground">
                  Data table with sorting, selection, loading states, and responsive design
                </p>
              </div>
              <DataTableDemo />
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
