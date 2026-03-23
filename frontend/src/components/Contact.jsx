import React, { useState, useEffect, useRef } from 'react';
import { Mail, Phone, MapPin, Linkedin, Send } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';

const Contact = () => {
  const sectionRef = useRef(null);
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission (frontend only for now)
    setTimeout(() => {
      toast({
        title: 'Message envoyé !',
        description: 'Merci pour votre message. Je vous répondrai bientôt.',
        duration: 5000
      });
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'el-bachir.ba@outlook.fr',
      link: 'mailto:el-bachir.ba@outlook.fr'
    },
    {
      icon: Phone,
      label: 'Téléphone',
      value: '+33 6 77 89 08 96',
      link: 'tel:+33677890896'
    },
    {
      icon: MapPin,
      label: 'Localisation',
      value: 'Saint-Cyr-l\u2019\u00c9cole, 78210',
      link: null
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      value: 'El Bachir BA',
      link: 'https://www.linkedin.com/in/el-bachir-ba-4b1273158/'
    }
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-center reveal" style={{ color: '#0F172A' }}>
          Travaillons ensemble
        </h2>
        <p className="text-center text-[#475569] mb-12 reveal">N'hésitez pas à me contacter pour discuter de vos projets</p>

        <div
          className="reveal p-8 rounded-2xl"
          style={{
            background: '#F8FAFC',
            border: '2px solid rgba(8, 145, 178, 0.2)'
          }}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold mb-6" style={{ color: '#0F172A' }}>
                Coordonnées
              </h3>
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div
                      className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0"
                      style={{
                        background: 'linear-gradient(135deg, rgba(8, 145, 178, 0.15), rgba(59, 130, 246, 0.15))'
                      }}
                    >
                      <IconComponent size={20} style={{ color: '#0891B2' }} />
                    </div>
                    <div>
                      <p className="text-sm text-[#475569] mb-1">{info.label}</p>
                      {info.link ? (
                        <a
                          href={info.link}
                          target={info.icon === Linkedin ? '_blank' : undefined}
                          rel={info.icon === Linkedin ? 'noopener noreferrer' : undefined}
                          className="text-[#0F172A] hover:text-[#0891B2] transition-colors font-medium"
                        >
                          {info.value}
                        </a>
                      ) : (
                        <p className="text-[#0F172A] font-medium">{info.value}</p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Contact Form */}
            <div>
              <h3 className="text-2xl font-bold mb-6" style={{ color: '#0F172A' }}>
                Envoyez un message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Input
                    type="text"
                    name="name"
                    placeholder="Votre nom"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg text-[#0F172A]"
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid rgba(8, 145, 178, 0.2)'
                    }}
                  />
                </div>
                <div>
                  <Input
                    type="email"
                    name="email"
                    placeholder="Votre email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg text-[#0F172A]"
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid rgba(8, 145, 178, 0.2)'
                    }}
                  />
                </div>
                <div>
                  <Textarea
                    name="message"
                    placeholder="Votre message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg text-[#0F172A] resize-none"
                    style={{
                      background: '#FFFFFF',
                      border: '1px solid rgba(8, 145, 178, 0.2)'
                    }}
                  />
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3 rounded-lg font-medium transition-all duration-300 flex items-center justify-center gap-2"
                  style={{
                    background: 'linear-gradient(135deg, #0891B2, #3B82F6)',
                    color: '#fff',
                    boxShadow: '0 4px 20px rgba(8, 145, 178, 0.3)'
                  }}
                  onMouseEnter={(e) => {
                    if (!isSubmitting) {
                      e.currentTarget.style.boxShadow = '0 8px 30px rgba(8, 145, 178, 0.4)';
                      e.currentTarget.style.transform = 'translateY(-2px)';
                    }
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.boxShadow = '0 4px 20px rgba(8, 145, 178, 0.3)';
                    e.currentTarget.style.transform = 'translateY(0)';
                  }}
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Envoi...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Envoyer
                    </>
                  )}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
