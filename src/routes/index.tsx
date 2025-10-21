import { createFileRoute } from '@tanstack/react-router'

import {
  FeaturesSection,
  HeroBanner,
  NavigationSection,
} from '@/components/home'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <div>
      <HeroBanner />
      <FeaturesSection />
      <NavigationSection />
    </div>
  )
}
