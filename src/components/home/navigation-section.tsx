import { Link } from '@tanstack/react-router'

import { Button } from '@/components/ui/button'

type NavigationCardProps = {
  title: string
  description: string
  buttonText: string
  icon: string
  href?: string
  onClick?: () => void
}

function NavigationCard({
  title,
  description,
  buttonText,
  icon,
  href,
  onClick,
}: NavigationCardProps) {
  return (
    <div className="p-8 bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="text-4xl mb-4">{icon}</div>
      <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
      <p className="text-gray-600 mb-6 leading-relaxed">{description}</p>
      {href ? (
        <Link to={href} className="block w-full">
          <Button className="w-full" size="lg">
            {buttonText}
          </Button>
        </Link>
      ) : (
        <Button onClick={onClick} className="w-full" size="lg">
          {buttonText}
        </Button>
      )}
    </div>
  )
}

export default function NavigationSection() {
  const navigationCards = [
    {
      icon: '📁',
      title: 'Upload Documents',
      description:
        'Start by uploading your documents. We support PDF, Word, and text files. Our system will process and index your content for intelligent searching.',
      buttonText: 'Upload Now',
      onClick: () => {
        // TODO: Navigate to upload page
        console.log('Navigate to upload page')
      },
    },
    {
      icon: '💬',
      title: 'Ask Questions',
      description:
        'Once your documents are uploaded, ask any questions about their content. Our AI will analyze and provide accurate, contextual answers.',
      buttonText: 'Start Asking',
      href: '/chat',
    },
    {
      icon: '📊',
      title: 'View Analytics',
      description:
        'Explore insights and analytics about your documents. See summaries, key topics, and get comprehensive analysis of your content.',
      buttonText: 'View Analytics',
      onClick: () => {
        // TODO: Navigate to analytics page
        console.log('Navigate to analytics page')
      },
    },
  ]

  return (
    <section className="py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Get Started in 3 Simple Steps
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Navigate through our key features and start getting intelligent
            answers from your documents
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {navigationCards.map((card, index) => (
            <NavigationCard
              key={index}
              icon={card.icon}
              title={card.title}
              description={card.description}
              buttonText={card.buttonText}
              href={card.href}
              onClick={card.onClick}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
