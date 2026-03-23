import React, { useEffect, useRef } from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import { Badge } from './ui/badge';

const Experience = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('active');
              }, index * 100);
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

  const experiences = [
    {
      company: 'EP2C Energy pour SAIPEM',
      position: 'Ingénieur SIG',
      period: '2022 – Présent',
      tags: ['Oil & Gas', 'SIG', 'Python', 'FME', 'Power BI'],
      highlights: [
        'Pilotage de projets SIG dans le secteur Oil & Gas',
        "Rédaction de propositions et gestion des appels d'offres clients",
        'Automatisation de workflows SIG (Python, FME)',
        'Administration et mise à jour des bases géospatiales multi-sources',
        'Développement de dashboards Power BI',
        'Équipes pluridisciplinaires'
      ]
    },
    {
      company: 'Orano – Paris',
      position: 'Data Analyst SIG',
      period: '2020 – 2022',
      tags: ['Géospatial', 'ArcGIS Pro', 'Python', 'SQL', 'Power BI'],
      highlights: [
        "Création et déploiement de 4 applications d'analyse des données géologiques et géophysiques",
        'Traitement et contrôle qualité des données géologiques',
        "Scripts Python d'analyse statistique et spatiale",
        "Animation d\u2019ateliers avec les experts métiers"
      ]
    },
    {
      company: 'Orano – Paris',
      position: 'Consultant Gestion & Analyse de Données',
      period: '2020 – 6 mois',
      tags: ['Mines', 'ArcGIS', 'WellCAD', 'VBA'],
      highlights: [
        "Étude du potentiel minier (identification de zones d'uranium)",
        'Collecte, modélisation et analyse statistique des données de forage',
        "Analyse spatiale de la répartition des cibles d'uranium",
        'Rédaction de rapports techniques'
      ]
    }
  ];

  return (
    <section id="experience" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center reveal" style={{ color: '#0F172A' }}>
          Parcours Professionnel
        </h2>
        <p className="text-center text-[#475569] mb-16 reveal">Mon expérience dans l'industrie</p>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item reveal">
              <div
                className="p-6 rounded-xl glow-on-hover"
                style={{
                  background: '#F8FAFC',
                  border: '1px solid rgba(8, 145, 178, 0.2)'
                }}
              >
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                  <div>
                    <h3 className="text-2xl font-bold mb-1" style={{ color: '#0F172A' }}>
                      {exp.position}
                    </h3>
                    <div className="flex items-center gap-2 text-[#0891B2] mb-2">
                      <Briefcase size={18} />
                      <span className="font-medium">{exp.company}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-[#475569] mono text-sm">
                    <Calendar size={16} />
                    <span>{exp.period}</span>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {exp.tags.map((tag, tagIndex) => (
                    <Badge
                      key={tagIndex}
                      className="px-2.5 py-1 text-xs"
                      style={{
                        background: 'rgba(59, 130, 246, 0.1)',
                        color: '#3B82F6',
                        border: '1px solid rgba(59, 130, 246, 0.3)',
                        borderRadius: '4px'
                      }}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Highlights */}
                <ul className="space-y-2">
                  {exp.highlights.map((highlight, hIndex) => (
                    <li key={hIndex} className="flex items-start gap-3 text-[#475569]">
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ background: '#0891B2' }}
                      ></span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
