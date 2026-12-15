import { PageHeader } from "@/components/admin/PageHeader"
import { AboutBulkForm } from "@/components/admin/AboutBulkForm"

export default function NewAboutItemPage() {
  return (
    <div className="p-4 sm:p-8">
      <PageHeader kicker="ABOUT" title="NEW PARAGRAPHS" />
      <p className="font-mono text-xs text-[var(--muted)] tracking-widest mb-6">
        Add one or more paragraphs, reorder them, and check the live preview. They are appended
        after the existing items.
      </p>
      <AboutBulkForm />
    </div>
  )
}
