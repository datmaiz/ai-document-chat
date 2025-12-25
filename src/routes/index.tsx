import { createFileRoute } from '@tanstack/react-router'

import {
  FeaturesSection,
  HeroBanner,
  NavigationSection,
} from '@/components/home'
import { Footer, Header } from '@/components/commons'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <>
      <Header />
      <div>
        <HeroBanner />
        <FeaturesSection />
        <NavigationSection />
      </div>
      <Footer />
    </>
  )
}
