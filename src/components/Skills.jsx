import React from 'react';
import { motion } from 'framer-motion';
import { 
  Settings, 
  Code, 
  Palette, 
  Database, 
  Globe, 
  Smartphone,
  Zap,
  Layers
} from 'lucide-react';

const Skills = () => {
  const skillGroups = [
    {
      title: 'CAD & Mechanical',
      icon: <Settings size={32} />,
      skills: [
        { name: 'SolidWorks', level: 90, icon: <Layers size={20} /> },
        { name: 'AutoCAD', level: 85, icon: <Layers size={20} /> },
        { name: '3D Modeling', level: 88, icon: <Layers size={20} /> },
        { name: 'Engineering Drawing', level: 92, icon: <Layers size={20} /> },
        { name: 'Assembly Design', level: 87, icon: <Layers size={20} /> },
        { name: 'Manufacturing Processes', level: 80, icon: <Layers size={20} /> }
      ]
    },
    {
      title: 'Web & Tools',
      icon: <Code size={32} />,
      skills: [
        { name: 'HTML/CSS', level: 85, icon: <Globe size={20} /> },
        { name: 'JavaScript', level: 78, icon: <Code size={20} /> },
        { name: 'React', level: 75, icon: <Zap size={20} /> },
        { name: 'Tailwind CSS', level: 80, icon: <Palette size={20} /> },
        { name: 'Git', level: 70, icon: <Database size={20} /> },
        { name: 'Responsive Design', level: 82, icon: <Smartphone size={20} /> }
      ]
    }
  ];

  return (
    <section id="skills" className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Skills & Expertise
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A comprehensive overview of my technical skills in both mechanical engineering and web development
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {skillGroups.map((group, groupIndex) => (
            <motion.div
              key={groupIndex}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: groupIndex * 0.2 }}
              viewport={{ once: true }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              {/* Group Header */}
              <div className="flex items-center gap-3 mb-8">
                <div className="text-primary-500">
                  {group.icon}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                  {group.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-6">
                {group.skills.map((skill, skillIndex) => (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: groupIndex * 0.2 + skillIndex * 0.1 }}
                    viewport={{ once: true }}
                    className="space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-primary-500">
                          {skill.icon}
                        </span>
                        <span className="font-medium text-gray-700 dark:text-gray-300">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-sm font-semibold text-primary-500">
                        {skill.level}%
                      </span>
                    </div>
                    
                    {/* Skill Bar */}
                    <div className="skill-bar">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1.5, delay: groupIndex * 0.2 + skillIndex * 0.1 + 0.5 }}
                        viewport={{ once: true }}
                        className="skill-progress"
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Additional Competencies
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Project Management', 'Technical Documentation', 'Problem Solving',
              'Team Collaboration', 'Quality Assurance', 'Continuous Learning'
            ].map((skill, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                viewport={{ once: true }}
                className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
