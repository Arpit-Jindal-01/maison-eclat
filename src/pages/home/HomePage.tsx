import {
  Craftsmanship,
  DiamondReveal,
  EditorialIntro,
  FeaturedCollections,
  Hero,
  InteractiveProducts,
  JournalSection,
  Lookbook,
  Presentation,
  Salon,
  SignatureCampaign,
} from '@/sections'

/** The house: one long scroll of chapters (ids and order in SECTIONS, src/data/site.ts). */
export function HomePage() {
  return (
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero />
      <EditorialIntro />
      <DiamondReveal />
      <FeaturedCollections />
      <InteractiveProducts />
      <Craftsmanship />
      <SignatureCampaign />
      <Lookbook />
      <Presentation />
      <JournalSection />
      <Salon />
    </main>
  )
}
