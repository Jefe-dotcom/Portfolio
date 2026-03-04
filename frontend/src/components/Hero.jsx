import React, { useState, useEffect } from 'react';
import { Download, Mail, ChevronDown } from 'lucide-react';
import { Button } from './ui/button';

const Hero = () => {
  const [typedText, setTypedText] = useState('');
  const [currentPhraseIndex, setCurrentPhraseIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  const phrases = ['Expert SIG', 'Projets Oil & Gas', 'Data Engineering', 'Analyse Géospatiale'];

  useEffect(() => {
    const currentPhrase = phrases[currentPhraseIndex];
    const typingSpeed = isDeleting ? 50 : 100;
    const pauseTime = 2000;

    const timeout = setTimeout(
      () => {
        if (!isDeleting && typedText === currentPhrase) {
          setTimeout(() => setIsDeleting(true), pauseTime);
        } else if (isDeleting && typedText === '') {
          setIsDeleting(false);
          setCurrentPhraseIndex((prev) => (prev + 1) % phrases.length);
        } else {
          setTypedText(
            isDeleting
              ? currentPhrase.substring(0, typedText.length - 1)
              : currentPhrase.substring(0, typedText.length + 1)
          );
        }
      },
      isDeleting ? typingSpeed : typedText === currentPhrase ? pauseTime : typingSpeed
    );

    return () => clearTimeout(timeout);
  }, [typedText, isDeleting, currentPhraseIndex]);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleDownloadCV = () => {
    const link = document.createElement('a');
    link.href = 'https://customer-assets.emergentagent.com/job_8ccc7bae-3c5c-416e-8913-f29bbf859044/artifacts/fskjmo1p_GEOMATICIEN%20.pdf';
    link.download = 'CV_ElBachir_BA.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ paddingTop: '80px' }}
    >
      {/* Animated Grid Background */}
      <div className="absolute inset-0 grid-background opacity-50"></div>
      
      {/* Animated Dots Pattern */}
      <div className="absolute inset-0">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-[#00D4FF] opacity-20 pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 2}s`
            }}
          ></div>
        ))}
      </div>

      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Main Title */}
        <h1
          className="text-6xl md:text-8xl font-bold mb-6 tracking-tight"
          style={{
            background: 'linear-gradient(135deg, #F1F5F9 0%, #00D4FF 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text'
          }}
        >
          EL BACHIR BA
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-[#94A3B8] mb-8 font-light">
          Géomaticien · Ingénieur SIG · Data Engineer
        </p>

        {/* Typewriter Effect */}
        <div className="h-16 flex items-center justify-center mb-12">
          <p className="text-2xl md:text-3xl font-semibold mono" style={{ color: '#00D4FF' }}>
            {typedText}
            <span className="inline-block w-0.5 h-8 bg-[#00D4FF] ml-1 animate-pulse"></span>
          </p>
        </div>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
          <Button
            onClick={handleDownloadCV}
            size="lg"
            className="text-base px-8 py-6 rounded-lg font-medium transition-all duration-300"
            style={{
              background: 'linear-gradient(135deg, #00D4FF, #3B82F6)',
              color: '#fff',
              boxShadow: '0 4px 20px rgba(0, 212, 255, 0.4)'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'translateY(-2px)';
              e.currentTarget.style.boxShadow = '0 8px 30px rgba(0, 212, 255, 0.6)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)';
              e.currentTarget.style.boxShadow = '0 4px 20px rgba(0, 212, 255, 0.4)';
            }}
          >
            <Download className="mr-2" size={20} />
            Télécharger le CV
          </Button>

          <Button
            onClick={() => scrollToSection('contact')}
            size="lg"
            variant="outline"
            className="text-base px-8 py-6 rounded-lg font-medium transition-all duration-300"
            style={{
              borderColor: '#00D4FF',
              color: '#00D4FF',
              background: 'transparent'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = 'rgba(0, 212, 255, 0.1)';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = 'transparent';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            <Mail className="mr-2" size={20} />
            Me contacter
          </Button>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={() => scrollToSection('about')}
          className="scroll-indicator text-[#00D4FF] hover:text-[#F1F5F9] transition-colors"
          aria-label="Défiler vers le bas"
        >
          <ChevronDown size={32} />
        </button>
      </div>
    </section>
  );
};

export default Hero;
