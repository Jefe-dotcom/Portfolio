import React from 'react';
import { Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="py-8 px-6 border-t" style={{ borderColor: 'rgba(8, 145, 178, 0.2)', background: '#F8FAFC' }}>
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <p className="text-[#475569] text-sm text-center md:text-left">
            © 2025 El Bachir BA · Géomaticien
          </p>

          {/* LinkedIn Link */}
          <a
            href="https://www.linkedin.com/in/el-bachir-ba-4b1273158/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-[#475569] hover:text-[#0891B2] transition-colors"
          >
            <Linkedin size={20} />
            <span className="text-sm">LinkedIn</span>
          </a>

          {/* Tagline */}
          <p className="text-[#475569] text-sm mono text-center md:text-right">Conçu avec précision et data</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
