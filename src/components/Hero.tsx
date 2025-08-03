import portfolioData from '@/data/portfolio.json'

export default function Hero() {
  const { personal } = portfolioData

  return (
    <section className="pt-24 pb-16 bg-gradient-to-br from-primary-50 to-white">
      <div className="container-max section-padding">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            {personal.name}
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            {personal.title}
          </p>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            {personal.bio}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#contact"
              className="bg-primary-600 text-white px-8 py-3 rounded-lg hover:bg-primary-700 transition-colors"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="border border-primary-600 text-primary-600 px-8 py-3 rounded-lg hover:bg-primary-50 transition-colors"
            >
              View Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}