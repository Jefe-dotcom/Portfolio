import React, { useEffect, useRef } from 'react';
import { GraduationCap, Award, Globe } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const Education = () => {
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

  const education = [
    {
      icon: GraduationCap,
      institution: 'Institut Polytechnique UniLaSalle – Beauvais',
      degree: 'Diplôme d’Ingénieur Data – SIG',
      year: '2022',
      color: '#00D4FF'
    },
    {
      icon: Award,
      institution: 'PLB Consultant',
      degree: 'Microsoft Azure – Ingénierie des données (DP-203)',
      year: '2025',
      color: '#3B82F6'
    },
    {
      icon: Award,
      institution: 'AXIT',
      degree: 'Certification FME (Feature Manipulation Engine – ETL)',
      year: 'Décembre 2023',
      color: '#00D4FF'
    },
    {
      icon: Globe,
      institution: 'SoSMSE – Gênes',
      degree: 'Summer School : Management pour Scientifiques & Ingénieurs',
      year: 'Juillet 2019',
      color: '#3B82F6'
    }
  ];

  return (
    <section id="education" ref={sectionRef} className="py-24 px-6" style={{ background: 'rgba(17, 24, 39, 0.3)' }}>
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center reveal" style={{ color: '#F1F5F9' }}>
          Formation
        </h2>
        <p className="text-center text-[#94A3B8] mb-12 reveal">Parcours académique et certifications</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {education.map((item, index) => {
            const IconComponent = item.icon;
            return (
              <Card
                key={index}
                className="reveal glow-on-hover"
                style={{
                  background: '#111827',
                  border: '1px solid rgba(0, 212, 255, 0.1)',
                  borderRadius: '12px'
                }}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div
                      className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${item.color}33, ${item.color}22)`
                      }}
                    >
                      <IconComponent size={28} style={{ color: item.color }} />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium mono mb-2" style={{ color: item.color }}>
                        {item.year}
                      </p>
                      <h3 className="text-lg font-semibold mb-2" style={{ color: '#F1F5F9' }}>
                        {item.institution}
                      </h3>
                      <p className="text-[#94A3B8] leading-relaxed">{item.degree}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Education;
