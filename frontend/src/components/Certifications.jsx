import React, { useEffect, useRef } from 'react';
import { Award, CheckCircle } from 'lucide-react';
import { Badge } from './ui/badge';

const Certifications = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll('.reveal').forEach((el, index) => {
              setTimeout(() => {
                el.classList.add('active');
              }, index * 80);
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

  const certifications = [
    {
      name: 'Microsoft Azure Data Engineering DP-203',
      year: '2025',
      status: 'completed'
    },
    {
      name: 'FME Feature Manipulation Engine – AXIT',
      year: '2023',
      status: 'completed'
    },
    {
      name: 'Power BI Data Analyst Associate',
      year: 'En cours',
      status: 'in-progress'
    },
    {
      name: 'Summer School SoSMSE – Gênes',
      year: '2019',
      status: 'completed'
    }
  ];

  return (
    <section id="certifications" ref={sectionRef} className="py-24 px-6" style={{ background: 'rgba(17, 24, 39, 0.3)' }}>
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center reveal" style={{ color: '#F1F5F9' }}>
          Certifications
        </h2>
        <p className="text-center text-[#94A3B8] mb-12 reveal">Certifications professionnelles et formations complémentaires</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="reveal p-5 rounded-xl flex items-center gap-4 glow-on-hover"
              style={{
                background: '#111827',
                border: '1px solid rgba(0, 212, 255, 0.1)'
              }}
            >
              <div
                className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                style={{
                  background:
                    cert.status === 'completed'
                      ? 'linear-gradient(135deg, rgba(34, 197, 94, 0.2), rgba(34, 197, 94, 0.1))'
                      : 'linear-gradient(135deg, rgba(234, 179, 8, 0.2), rgba(234, 179, 8, 0.1))'
                }}
              >
                {cert.status === 'completed' ? (
                  <CheckCircle size={24} style={{ color: '#22C55E' }} />
                ) : (
                  <Award size={24} style={{ color: '#EAB308' }} />
                )}
              </div>
              <div className="flex-1">
                <h3 className="text-base font-semibold mb-1" style={{ color: '#F1F5F9' }}>
                  {cert.name}
                </h3>
                <Badge
                  className="px-2 py-0.5 text-xs mono"
                  style={{
                    background: 'rgba(0, 212, 255, 0.1)',
                    color: '#00D4FF',
                    border: '1px solid rgba(0, 212, 255, 0.3)',
                    borderRadius: '4px'
                  }}
                >
                  {cert.year}
                </Badge>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
