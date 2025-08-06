'use client'

import { motion } from 'framer-motion'
import { ExternalLink, Github, Eye, Code, Globe, Smartphone } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce platform with real-time inventory management, payment processing, and admin dashboard.',
      image: '/api/placeholder/600/400',
      category: 'Full Stack',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Socket.io'],
      liveUrl: 'https://ecommerce-demo.com',
      githubUrl: 'https://github.com/hamzaelkotp/ecommerce',
      features: [
        'Real-time inventory tracking',
        'Secure payment processing',
        'Admin dashboard with analytics',
        'Responsive design for all devices',
        'Order management system'
      ]
    },
    {
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, team collaboration, and progress tracking.',
      image: '/api/placeholder/600/400',
      category: 'Web App',
      technologies: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'NextAuth'],
      liveUrl: 'https://taskmanager-demo.com',
      githubUrl: 'https://github.com/hamzaelkotp/task-manager',
      features: [
        'Real-time collaboration',
        'Drag & drop interface',
        'Team management',
        'Progress analytics',
        'Mobile responsive'
      ]
    },
    {
      title: 'Weather Dashboard',
      description: 'A beautiful weather application with location-based forecasts, interactive maps, and detailed weather analytics.',
      image: '/api/placeholder/600/400',
      category: 'Web App',
      technologies: ['React', 'TypeScript', 'OpenWeather API', 'Chart.js', 'Tailwind CSS'],
      liveUrl: 'https://weather-demo.com',
      githubUrl: 'https://github.com/hamzaelkotp/weather-app',
      features: [
        'Location-based weather',
        'Interactive weather maps',
        '7-day forecast',
        'Weather alerts',
        'Dark/Light theme'
      ]
    },
    {
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website built with Next.js and Tailwind CSS, featuring smooth animations and SEO optimization.',
      image: '/api/placeholder/600/400',
      category: 'Portfolio',
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Vercel'],
      liveUrl: 'https://hamza-elkotp.vercel.app',
      githubUrl: 'https://github.com/hamzaelkotp/portfolio',
      features: [
        'Responsive design',
        'Smooth animations',
        'SEO optimized',
        'Dark mode support',
        'Contact form integration'
      ]
    },
    {
      title: 'Chat Application',
      description: 'A real-time chat application with user authentication, file sharing, and group chat functionality.',
      image: '/api/placeholder/600/400',
      category: 'Real-time',
      technologies: ['React', 'Socket.io', 'Express.js', 'MongoDB', 'JWT'],
      liveUrl: 'https://chat-demo.com',
      githubUrl: 'https://github.com/hamzaelkotp/chat-app',
      features: [
        'Real-time messaging',
        'File sharing',
        'Group chats',
        'User authentication',
        'Message history'
      ]
    },
    {
      title: 'Fitness Tracker',
      description: 'A mobile-first fitness tracking application with workout planning, progress tracking, and social features.',
      image: '/api/placeholder/600/400',
      category: 'Mobile App',
      technologies: ['React Native', 'Expo', 'Firebase', 'Redux', 'Native Base'],
      liveUrl: 'https://fitness-demo.com',
      githubUrl: 'https://github.com/hamzaelkotp/fitness-tracker',
      features: [
        'Workout planning',
        'Progress tracking',
        'Social features',
        'Offline support',
        'Push notifications'
      ]
    }
  ]

  const categories = ['All', 'Full Stack', 'Web App', 'Portfolio', 'Real-time', 'Mobile App']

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
    <section id="projects" className="py-20 bg-white dark:bg-dark-900 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-4">
            Featured <span className="gradient-text">Projects</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg text-dark-600 dark:text-dark-400 max-w-2xl mx-auto">
            A showcase of my recent work and the technologies I've used to bring ideas to life
          </motion.p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="card overflow-hidden group hover:shadow-xl transition-all duration-300"
            >
              {/* Project Image */}
              <div className="relative h-48 bg-gradient-to-br from-primary-100 to-purple-100 dark:from-primary-900 dark:to-purple-900 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 to-purple-500/20 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-2">
                      {project.category === 'Mobile App' ? (
                        <Smartphone size={24} className="text-white" />
                      ) : project.category === 'Portfolio' ? (
                        <Globe size={24} className="text-white" />
                      ) : (
                        <Code size={24} className="text-white" />
                      )}
                    </div>
                    <p className="text-white font-medium">{project.category}</p>
                  </div>
                </div>
                
                {/* Overlay with links */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors duration-200"
                  >
                    <ExternalLink size={20} className="text-white" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white/20 rounded-full hover:bg-white/30 transition-colors duration-200"
                  >
                    <Github size={20} className="text-white" />
                  </a>
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-dark-900 dark:text-white">
                  {project.title}
                </h3>
                <p className="text-dark-600 dark:text-dark-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-1 sm:gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 text-xs rounded-md flex-shrink-0"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Features */}
                <div>
                  <h4 className="text-sm font-semibold text-dark-700 dark:text-dark-300 mb-2">
                    Key Features:
                  </h4>
                  <ul className="space-y-1">
                    {project.features.slice(0, 3).map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="text-sm text-dark-600 dark:text-dark-400 flex items-start gap-2"
                      >
                        <span className="w-1.5 h-1.5 bg-primary-500 rounded-full mt-2 flex-shrink-0"></span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 mt-6">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary flex-1 flex items-center justify-center gap-2 text-sm"
                  >
                    <Eye size={16} />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary flex-1 flex items-center justify-center gap-2 text-sm"
                  >
                    <Github size={16} />
                    Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View More Projects */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/hamzaelkotp"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex items-center gap-2"
          >
            <Github size={20} />
            View More Projects on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects 