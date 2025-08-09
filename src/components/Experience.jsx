import React from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Briefcase, 
  Calendar,
  MapPin,
  ExternalLink
} from 'lucide-react';

const Experience = () => {
  const timelineData = [
    {
      type: 'education',
      title: 'Bachelor of Engineering in Mechanical Engineering',
      institution: 'University Name',
      location: 'City, State',
      period: '2019 - 2023',
      description: 'Graduated with honors. Specialized in CAD design, manufacturing processes, and mechanical systems. Completed capstone project on sustainable energy systems.',
      icon: <GraduationCap size={24} />,
      color: 'primary'
    },
    {
      type: 'experience',
      title: 'CAD Design Intern',
      institution: 'Engineering Company',
      location: 'City, State',
      period: 'Summer 2022',
      description: 'Worked on mechanical component design using SolidWorks. Assisted in creating assembly drawings and participated in design review meetings.',
      icon: <Briefcase size={24} />,
      color: 'blue'
    },
    {
      type: 'project',
      title: 'Freelance Web Development',
      institution: 'Self-Employed',
      location: 'Remote',
      period: '2022 - Present',
      description: 'Developed responsive websites and web applications for small businesses. Focused on creating user-friendly interfaces and modern design.',
      icon: <Briefcase size={24} />,
      color: 'green'
    },
    {
      type: 'certification',
      title: 'SolidWorks Professional Certification',
      institution: 'Dassault Systèmes',
      location: 'Online',
      period: '2023',
      description: 'Achieved professional certification in SolidWorks, demonstrating advanced skills in 3D modeling, assembly design, and engineering drawings.',
      icon: <GraduationCap size={24} />,
      color: 'purple'
    }
  ];

  const getColorClasses = (color) => {
    const colorMap = {
      primary: 'bg-primary-500 border-primary-500',
      blue: 'bg-blue-500 border-blue-500',
      green: 'bg-green-500 border-green-500',
      purple: 'bg-purple-500 border-purple-500'
    };
    return colorMap[color] || colorMap.primary;
  };

  const getTextColor = (color) => {
    const colorMap = {
      primary: 'text-primary-500',
      blue: 'text-blue-500',
      green: 'text-green-500',
      purple: 'text-purple-500'
    };
    return colorMap[color] || colorMap.primary;
  };

  return (
    <section id="experience" className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Experience & Education
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            My academic journey and professional experience in mechanical engineering and web development
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 md:left-1/2 transform md:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700" />

          {/* Timeline Items */}
          <div className="space-y-12">
            {timelineData.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                viewport={{ once: true }}
                className={`relative flex items-start ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline Dot */}
                <div className={`absolute left-8 md:left-1/2 transform md:-translate-x-1/2 -translate-x-1/2 w-4 h-4 rounded-full border-4 ${getColorClasses(item.color)} z-10`} />

                {/* Content */}
                <div className={`ml-16 md:ml-0 md:w-5/12 ${
                  index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                }`}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border-l-4 border-transparent hover:border-primary-500"
                  >
                    {/* Header */}
                    <div className="flex items-start gap-3 mb-4">
                      <div className={`p-2 rounded-lg ${getColorClasses(item.color)} text-white`}>
                        {item.icon}
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">
                          {item.title}
                        </h3>
                        <p className={`font-semibold ${getTextColor(item.color)} mb-1`}>
                          {item.institution}
                        </p>
                      </div>
                    </div>

                    {/* Details */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <Calendar size={16} />
                        <span>{item.period}</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                        <MapPin size={16} />
                        <span>{item.location}</span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                      {item.description}
                    </p>

                    {/* Type Badge */}
                    <div className="mt-4">
                      <span className={`inline-block px-3 py-1 rounded-full text-xs font-medium capitalize ${
                        item.type === 'education' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300' :
                        item.type === 'experience' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300' :
                        item.type === 'project' ? 'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300' :
                        'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300'
                      }`}>
                        {item.type}
                      </span>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary-50 to-blue-50 dark:from-primary-900/20 dark:to-blue-900/20 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Continuous Learning
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
              I'm constantly expanding my skills through online courses, workshops, and hands-on projects. 
              Currently focusing on advanced React development and advanced CAD techniques.
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-primary"
            >
              Download Full Resume
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
