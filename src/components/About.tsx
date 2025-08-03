import portfolioData from '@/data/portfolio.json'

export default function About() {
  const { skills, education } = portfolioData

  return (
    <section id="about" className="py-16 bg-white">
      <div className="container-max section-padding">
        <h2 className="text-3xl font-bold text-center mb-12">About Me</h2>
        
        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-semibold mb-6">Technical Skills</h3>
            <div className="flex flex-wrap gap-2 mb-8">
              {skills.technical.map((skill) => (
                <span
                  key={skill}
                  className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>

            <h3 className="text-2xl font-semibold mb-6">Certifications</h3>
            <ul className="space-y-2">
              {skills.certifications.map((cert) => (
                <li key={cert} className="flex items-center">
                  <div className="w-2 h-2 bg-primary-600 rounded-full mr-3"></div>
                  {cert}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-2xl font-semibold mb-6">Education</h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <div key={index} className="border-l-4 border-primary-600 pl-4">
                  <h4 className="font-semibold text-lg">{edu.degree}</h4>
                  <p className="text-gray-600">{edu.institution}</p>
                  <p className="text-gray-500 text-sm">{edu.year} • {edu.location}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}