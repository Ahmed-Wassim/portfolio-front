import { Toaster } from "sonner"

import { Header } from "@/components/public/Header"
import { Footer, type FooterSocial } from "@/components/public/Footer"
import { BackToTop } from "@/components/ui/BackToTop"
import { ScrollProgress } from "@/components/ui/ScrollProgress"
import { VisitTracker } from "@/components/public/VisitTracker"
import { listSocials } from "@/lib/api"

export default async function PublicLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const result = await listSocials({ revalidate: 60 })
  const socials: FooterSocial[] = result.ok
    ? result.data.map((s) => ({
        label: s.platform,
        href: s.url,
        iconKey: s.icon || s.platform,
      }))
    : []

  return (
    <>
      <Toaster position="bottom-right" richColors />
      <ScrollProgress />
      <VisitTracker />
      <Header />
      {children}
      <Footer socials={socials} />
      <BackToTop />
    </>
  )
}
