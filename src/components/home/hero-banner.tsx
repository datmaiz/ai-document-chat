import { Link } from '@tanstack/react-router'

import { Button } from '@/components/ui/button'

export default function HeroBanner() {
  return (
    <section className="flex flex-col items-center justify-center min-h-[60vh] text-center px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
          AI Document Q&A System
        </h1>
        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Upload your documents and ask questions about their content. Get
          intelligent answers powered by advanced natural language processing.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="px-8 py-3 text-lg">
            <Link to="/chat">Get started</Link>
          </Button>
          <Button variant="outline" size="lg" className="px-8 py-3 text-lg">
            Learn More
          </Button>
        </div>
      </div>
    </section>
  )
}
