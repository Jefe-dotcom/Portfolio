import React, { useEffect, useRef } from 'react';
import { ExternalLink } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';

const Projects = () => {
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

  const projects = [
    {
      title: 'Dashboard Pétrole & Gaz – Sénégal',
      description:
        'Visualisation interactive des données de production pétrolière et gazière du Sénégal. Stack : React, Leaflet.js, Supabase, Vercel.',
      tags: ['React', 'Leaflet', 'Supabase', 'PostGIS', 'Data Viz'],
      status: 'in-progress',
      statusLabel: 'En cours',
      cardBg: '#FFFBEB',
      borderColor: 'rgba(234, 179, 8, 0.3)'
    },
    {
      title: 'Applications Géologiques & Géophysiques (Orano)',
      description:
        "Création et déploiement de 4 applications d'analyse des données géologiques pour Orano.",
      tags: ['ArcGIS', 'Python', 'Power BI', 'SQL'],
      status: 'delivered',
      statusLabel: 'Livré',
      cardBg: '#F0FDF4',
      borderColor: 'rgba(34, 197, 94, 0.3)'
    },
    {
      title: 'Automatisation Workflows SIG (EP2C / SAIPEM)',
      description:
        "Automatisation des processus d'intégration de données géospatiales pour des projets Oil & Gas critiques.",
      tags: ['FME', 'Python', 'ArcGIS', 'Azure SQL'],
      status: 'delivered',
      statusLabel: 'Livré',
      cardBg: '#F0FDF4',
      borderColor: 'rgba(34, 197, 94, 0.3)'
    }
  ];

  return (
    <section id="projects" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center reveal" style={{ color: '#0F172A' }}>
          Projets & Réalisations
        </h2>
        <p className="text-center text-[#475569] mb-12 reveal">Sélection de projets marquants</p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <Card
              key={index}
              className="reveal group cursor-pointer"
              style={{
                background: project.cardBg,
                border: `1px solid ${project.borderColor}`,
                borderRadius: '12px',
                transition: 'all 0.3s ease'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'translateY(-8px)';
                e.currentTarget.style.boxShadow = '0 20px 40px rgba(8, 145, 178, 0.15)';
                e.currentTarget.style.borderColor = '#0891B2';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'translateY(0)';
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.borderColor = project.borderColor;
              }}
            >
              <CardContent className="p-6">
                {/* Status Badge */}
                <div className="mb-4">
                  <span className={`status-badge ${project.status}`}>
                    {project.status === 'delivered' ? '✅' : '🟡'} {project.statusLabel}
                  </span>
                </div>

                {/* Project Title */}
                <h3 className="text-xl font-bold mb-3 flex items-start justify-between" style={{ color: '#0F172A' }}>
                  <span className="flex-1">{project.title}</span>
                  <ExternalLink
                    size={18}
                    className="opacity-0 group-hover:opacity-100 transition-opacity flex-shrink-0 ml-2"
                    style={{ color: '#0891B2' }}
                  />
                </h3>

                {/* Description */}
                <p className="text-[#475569] mb-4 leading-relaxed">{project.description}</p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <Badge
                      key={tagIndex}
                      className="px-2 py-1 text-xs"
                      style={{
                        background: 'rgba(8, 145, 178, 0.15)',
                        color: '#0891B2',
                        border: '1px solid rgba(8, 145, 178, 0.3)',
                        borderRadius: '4px'
                      }}
                    >
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
