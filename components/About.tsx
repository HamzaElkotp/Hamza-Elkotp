'use client'

import { motion } from 'framer-motion'
import { MapPin, Calendar, Mail, Phone } from 'lucide-react'

const About = () => {
  const personalInfo = [
    { icon: MapPin, label: 'Location', value: 'Egypt' },
    { icon: Calendar, label: 'Experience', value: '5+ Years in Web Dev' },
    { icon: Mail, label: 'Email', value: 'hmzt25235@gmail.com' },
    { icon: Phone, label: 'Phone', value: '+20 11 51342940' },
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
    <section id="about" className="py-20 bg-gray-50 dark:bg-dark-800 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={containerVariants}
          className="text-center mb-16"
        >
          <motion.h2 variants={itemVariants} className="text-4xl font-bold mb-4">
            About <span className="gradient-text">Me</span>
          </motion.h2>
          <motion.p variants={itemVariants} className="text-lg text-dark-600 dark:text-dark-400 max-w-2xl mx-auto">
            Get to know me better and understand my journey in web development
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Image and Personal Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            {/* Profile Image */}
            <div className="relative">
              <div className="w-[13rem] h-[13rem] sm:w-[19rem] sm:h-[19rem] md:w-[20rem] md:h-[20rem] lg:w-[25rem] lg:h-[25rem] mx-auto relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary-400 to-purple-500 rounded-full blur-xl opacity-30"></div>
                <div className="relative w-full h-full bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center">
                  <img
                    src="/profile.jpg"
                    alt="Hamza Elkotp"
                    className="w-[12.5rem] h-[12.5rem] sm:w-[18rem] sm:h-[18rem] md:w-[19rem] md:h-[19rem] lg:w-[24rem] lg:h-[24rem] rounded-full object-cover shadow-lg"
                  />
                </div>
              </div>
            </div>

            {/* Personal Information */}
            <div className="card p-6">
              <h3 className="text-xl font-semibold mb-4">Personal Information</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {personalInfo.map((info, index) => (
                  <motion.div
                    key={info.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <info.icon size={20} className="text-primary-600 dark:text-primary-400 flex-shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-sm text-dark-500 dark:text-dark-400">{info.label}</p>
                      <p className="font-medium truncate">{info.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Column - About Text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl font-bold mb-4">
                Passionate Full Stack Developer
              </h3>
              <p className="text-dark-600 dark:text-dark-400 leading-relaxed mb-4">
                I'm a dedicated Full Stack Developer with over 3 years of experience crafting 
                digital solutions that make a real impact. My journey in web development started 
                with a curiosity about how things work on the internet, and it has evolved into 
                a passion for creating exceptional user experiences.
              </p>
              <p className="text-dark-600 dark:text-dark-400 leading-relaxed mb-4">
                I specialize in modern web technologies including React, Next.js, Node.js, and 
                TypeScript. My approach combines technical expertise with creative problem-solving, 
                ensuring that every project I work on is not only functional but also intuitive 
                and visually appealing.
              </p>
              <p className="text-dark-600 dark:text-dark-400 leading-relaxed">
                When I'm not coding, you can find me exploring new technologies, contributing to 
                open-source projects, or sharing knowledge with the developer community. I believe 
                in continuous learning and staying up-to-date with the latest industry trends.
              </p>
            </div>

            {/* Key Points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { title: 'Problem Solver', desc: 'Analytical approach to complex challenges' },
                { title: 'Team Player', desc: 'Collaborative mindset and excellent communication' },
                { title: 'Fast Learner', desc: 'Quickly adapt to new technologies and frameworks' },
                { title: 'Quality Focused', desc: 'Attention to detail and best practices' },
              ].map((point, index) => (
                <motion.div
                  key={point.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="card p-4"
                >
                  <h4 className="font-semibold text-primary-600 dark:text-primary-400 mb-2">
                    {point.title}
                  </h4>
                  <p className="text-sm text-dark-600 dark:text-dark-400">
                    {point.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About 