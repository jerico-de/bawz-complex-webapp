import { PageHeader } from "@/components/common/PageHeader"
import { Card, CardContent } from "@/components/ui/card"

export function PlaceholderPage({ title }: { title: string }) {
  return (
    <>
      <PageHeader title={title} />
      <Card>
        <CardContent className="py-12 text-center text-sm text-muted-foreground">
          {title} will be built here.
        </CardContent>
      </Card>
    </>
  )
}