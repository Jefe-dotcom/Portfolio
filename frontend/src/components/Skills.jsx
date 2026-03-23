import React, { useEffect, useRef } from 'react';
import { Map, Database, Cloud, Workflow } from 'lucide-react';
import { Badge } from './ui/badge';

const Skills = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('active');
              }, index * 50);
            });
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skillCategories = [
    {
      icon: Map,
      title: 'SIG & Cartographie',
      skills: ['ArcGIS Pro', 'ArcGIS Online', 'QGIS', 'PostGIS']
    },
    {
      icon: Database,
      title: 'Data & ETL',
      skills: ['Python', 'FME', 'SQL', 'PostgreSQL', 'Azure SQL', 'Power BI']
    },
    {
      icon: Cloud,
      title: 'Cloud & Infrastructure',
      skills: ['Microsoft Azure (DP-203)', 'Azure Data Engineering']
    },
    {
      icon: Workflow,
      title: 'Méthodes',
      skills: ['Agile', 'Cycle en V', 'Gestion de projet', 'Modélisation de données']
    }
  ];

  return (
    <section id="skills" ref={sectionRef} className="py-24 px-6" style={{ background: '#F8FAFC' }}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center reveal" style={{ color: '#0F172A' }}>
          Stack Technique
        </h2>
        <p className="text-center text-[#475569] mb-12 reveal mono">Outils et technologies maîtrisés</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIndex) => {
            const IconComponent = category.icon;
            return (
              <div
                key={catIndex}
                className="reveal p-6 rounded-xl glow-on-hover"
                style={{
                  background: '#FFFFFF',
                  border: '1px solid rgba(8, 145, 178, 0.2)'
                }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded-lg flex items-center justify-center"
                    style={{
                      background: 'linear-gradient(135deg, rgba(8, 145, 178, 0.15), rgba(59, 130, 246, 0.15))'
                    }}
                  >
                    <IconComponent size={24} style={{ color: '#0891B2' }} />
                  </div>
                  <h3 className="text-xl font-semibold" style={{ color: '#0F172A' }}>
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <Badge
                      key={skillIndex}
                      className="px-3 py-1.5 text-sm font-medium transition-all duration-300 hover:scale-105"
                      style={{
                        background: 'rgba(8, 145, 178, 0.1)',
                        color: '#0891B2',
                        border: '1px solid rgba(8, 145, 178, 0.3)',
                        borderRadius: '6px'
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.background = 'rgba(8, 145, 178, 0.2)';
                        e.currentTarget.style.boxShadow = '0 0 15px rgba(8, 145, 178, 0.3)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.background = 'rgba(8, 145, 178, 0.1)';
                        e.currentTarget.style.boxShadow = 'none';
                      }}
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Skills;
