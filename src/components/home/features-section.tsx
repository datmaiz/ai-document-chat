type FeatureCardProps = {
  icon: string
  title: string
  description: string
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <div className="p-6 bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
      <div className="text-3xl mb-4">{icon}</div>
      <h3 className="text-xl font-semibold text-gray-900 mb-2">{title}</h3>
      <p className="text-gray-600">{description}</p>
    </div>
  )
}

export default function FeaturesSection() {
  const features = [
    {
      icon: '📄',
      title: 'Document Upload',
      description:
        'Easily upload various document formats including PDF, Word, and text files for analysis.',
    },
    {
      icon: '🤖',
      title: 'AI-Powered Q&A',
      description:
        'Ask natural language questions about your documents and get intelligent, contextual answers.',
    },
    {
      icon: '🔍',
      title: 'Smart Search',
      description:
        'Advanced search capabilities to find specific information across all your uploaded documents.',
    },
    {
      icon: '💡',
      title: 'Insights & Analysis',
      description:
        'Get summaries, key insights, and detailed analysis of your document content.',
    },
  ]

  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover how our AI-powered system can transform the way you
            interact with your documents
          </p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <FeatureCard
              key={index}
              icon={feature.icon}
              title={feature.title}
              description={feature.description}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
