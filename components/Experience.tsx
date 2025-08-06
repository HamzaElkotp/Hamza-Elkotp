'use client'

import { motion } from 'framer-motion'
import { Calendar, MapPin, Building, ExternalLink } from 'lucide-react'

const Experience = () => {
  const experiences = [
    {
      title: 'Senior Full Stack Developer',
      company: 'TechCorp Solutions',
      location: 'Remote',
      period: 'Jan 2023 - Present',
      description: 'Leading development of enterprise web applications using React, Node.js, and cloud technologies. Mentoring junior developers and implementing best practices.',
      technologies: ['React', 'Node.js', 'TypeScript', 'AWS', 'Docker', 'MongoDB'],
      achievements: [
        'Reduced application load time by 40% through optimization',
        'Implemented CI/CD pipeline reducing deployment time by 60%',
        'Led team of 5 developers on major client project'
      ]
    },
    {
      title: 'Full Stack Developer',
      company: 'Digital Innovations Inc',
      location: 'Casablanca, Egypt',
      period: 'Mar 2021 - Dec 2022',
      description: 'Developed and maintained multiple web applications for clients across various industries. Collaborated with design and product teams.',
      technologies: ['React', 'Next.js', 'Express.js', 'PostgreSQL', 'Redis', 'Vercel'],
      achievements: [
        'Built 10+ client applications with 100% client satisfaction',
        'Improved code quality by implementing testing standards',
        'Reduced bug reports by 50% through better error handling'
      ]
    },
    {
      title: 'Frontend Developer',
      company: 'WebStudio Egypt',
      location: 'Rabat, Egypt',
      period: 'Jun 2020 - Feb 2021',
      description: 'Focused on creating responsive and accessible user interfaces. Worked closely with UX designers to implement pixel-perfect designs.',
      technologies: ['React', 'JavaScript', 'CSS3', 'HTML5', 'Figma', 'Git'],
      achievements: [
        'Developed 15+ responsive websites',
        'Improved website accessibility scores by 30%',
        'Reduced CSS bundle size by 25%'
      ]
    },
    {
      title: 'Junior Developer Intern',
      company: 'StartupHub',
      location: 'Marrakech, Egypt',
      period: 'Jan 2020 - May 2020',
      description: 'Started my professional journey as an intern, learning modern web development practices and contributing to real projects.',
      technologies: ['JavaScript', 'HTML', 'CSS', 'Bootstrap', 'jQuery', 'PHP'],
      achievements: [
        'Completed 3 full-stack projects during internship',
        'Learned modern development workflows and tools',
        'Contributed to open-source projects'
      ]
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  }

  return (
    <section id="experience" className="py-20 bg-gray-50 dark:bg-dark-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-4">
            Work <span className="gradient-text">Experience</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg text-dark-600 dark:text-dark-400 max-w-2xl mx-auto">
            My professional journey and the companies I've had the privilege to work with
          </motion.p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-500 to-purple-500"></div>

          <div className="space-y-12">
            {experiences.map((experience, index) => (
              <motion.div
                key={`${experience.company}-${experience.period}`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                } flex-col md:gap-8`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 w-4 h-4 bg-primary-500 rounded-full border-4 border-white dark:border-dark-900 z-10"></div>

                {/* Content Card */}
                <div className={`card p-6 ml-12 md:ml-0 md:w-1/2 ${
                  index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
                }`}>
                  {/* Header */}
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-primary-600 dark:text-primary-400 mb-1">
                        {experience.title}
                      </h3>
                      <div className="flex items-center gap-2 text-dark-600 dark:text-dark-400 mb-2">
                        <Building size={16} />
                        <span className="font-medium">{experience.company}</span>
                      </div>
                    </div>
                    <ExternalLink size={20} className="text-dark-400 dark:text-dark-500" />
                  </div>

                  {/* Period and Location */}
                  <div className="flex items-center gap-4 mb-4 text-sm text-dark-500 dark:text-dark-400">
                    <div className="flex items-center gap-1">
                      <Calendar size={14} />
                      <span>{experience.period}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin size={14} />
                      <span>{experience.location}</span>
                    </div>
                  </div>

                  {/* Description */}
                  <p className="text-dark-600 dark:text-dark-400 mb-4 leading-relaxed">
                    {experience.description}
                  </p>

                  {/* Technologies */}
                  <div className="mb-4">
                    <h4 className="text-sm font-semibold text-dark-700 dark:text-dark-300 mb-2">
                      Technologies Used:
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {experience.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-xs rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Achievements */}
                  <div>
                    <h4 className="text-sm font-semibold text-dark-700 dark:text-dark-300 mb-2">
                      Key Achievements:
                    </h4>
                    <ul className="space-y-1">
                      {experience.achievements.map((achievement, achievementIndex) => (
                        <li
                          key={achievementIndex}
                          className="text-sm text-dark-600 dark:text-dark-400 flex items-start gap-2"
                        >
                          <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0"></span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-20"
        >
          <h3 className="text-3xl font-bold text-center mb-12">
            <span className="gradient-text">Education</span>
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <div className="card p-6">
              <h4 className="text-xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                Bachelor's in Computer Science
              </h4>
              <p className="text-dark-600 dark:text-dark-400 mb-2">University of Technology</p>
              <p className="text-sm text-dark-500 dark:text-dark-400">2016 - 2020</p>
              <p className="text-sm text-dark-600 dark:text-dark-400 mt-2">
                Graduated with honors. Specialized in software engineering and web development.
              </p>
            </div>

            <div className="card p-6">
              <h4 className="text-xl font-bold text-primary-600 dark:text-primary-400 mb-2">
                Web Development Bootcamp
              </h4>
              <p className="text-dark-600 dark:text-dark-400 mb-2">Coding Academy</p>
              <p className="text-sm text-dark-500 dark:text-dark-400">2019 - 2020</p>
              <p className="text-sm text-dark-600 dark:text-dark-400 mt-2">
                Intensive 6-month program covering modern web development technologies and best practices.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Experience 