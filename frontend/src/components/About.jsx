import React, { useEffect, useRef } from 'react';
import { Code, Layers, Rocket } from 'lucide-react';
import { Card, CardContent } from './ui/card';

const About = () => {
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

  const stats = [
    { icon: Code, value: '5+', label: "Années d'expérience" },
    { icon: Layers, value: '3', label: 'Secteurs' },
    { icon: Rocket, value: '10+', label: 'Outils maîtrisés' }
  ];

  return (
    <section id="about" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 text-center reveal" style={{ color: '#F1F5F9' }}>
          À propos
        </h2>

        <div className="reveal mb-12">
          <p className="text-lg leading-relaxed text-[#94A3B8] max-w-4xl mx-auto text-justify">
            Ingénieur SIG diplômé de l'Institut Polytechnique UniLaSalle, j'interviens depuis 2022 sur des projets
            Oil & Gas (SAIPEM via EP2C Energy), en pilotant des systèmes d'information géographique critiques,
            des workflows de données géospatiales et des dashboards analytiques. Passionné par l'intersection entre
            la géomatique, la data engineering et l'entrepreneuriat, je combine expertise technique et vision stratégique.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, index) => {
            const IconComponent = stat.icon;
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
                <CardContent className="p-6 text-center">
                  <div
                    className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                    style={{
                      background: 'linear-gradient(135deg, rgba(0, 212, 255, 0.2), rgba(59, 130, 246, 0.2))'
                    }}
                  >
                    <IconComponent size={32} style={{ color: '#00D4FF' }} />
                  </div>
                  <h3 className="text-3xl font-bold mb-2" style={{ color: '#00D4FF' }}>
                    {stat.value}
                  </h3>
                  <p className="text-[#94A3B8]">{stat.label}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Languages */}
        <div className="reveal text-center">
          <h3 className="text-xl font-semibold mb-4" style={{ color: '#F1F5F9' }}>
            Langues parlées
          </h3>
          <div className="flex justify-center gap-6 flex-wrap">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🇫🇷</span>
              <span className="text-[#94A3B8]">Français</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🇬🇧</span>
              <span className="text-[#94A3B8]">Anglais</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl">🇸🇳</span>
              <span className="text-[#94A3B8]">Wolof</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
