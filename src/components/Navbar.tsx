import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Github, Menu, X, ChevronDown } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAreasOpen, setIsAreasOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-slate-900/80 backdrop-blur-md py-3 shadow-lg' : 'bg-transparent py-5'
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <div className="mr-2 text-primary-500">
              {/* Rock cleaved by lava icon */}
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 8l2.1-.6c.5-.1 1-.6 1.4-1.1l3.6-4.3a1 1 0 0 1 1.5 0l3.3 4.3c.4.5.9 1 1.4 1.1L19 8" />
                <path d="M6.8 12l-2.9 8.2a.9.9 0 0 0 1.2 1.1L12 18l6.9 3.3a.9.9 0 0 0 1.2-1.1L17.2 12" />
                <path d="M12 2v16" strokeDasharray="2 2" />
                <path d="M5 8h14" />
                <path d="M5 12h14" />
              </svg>
            </div>
            <h1 className="text-xl font-bold">
              <span className="gradient-text">Modern Dataverse</span>
            </h1>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {location.pathname === '/' ? (
              <>
                <a href="#principles" className="text-white/80 hover:text-white transition-colors">Principles</a>
                <a href="#areas" className="text-white/80 hover:text-white transition-colors">Areas</a>
              </>
            ) : (
              <Link to="/" className="text-white/80 hover:text-white transition-colors">Home</Link>
            )}
            <div className="relative group">
              <button
                className="flex items-center gap-1 text-white/80 hover:text-white transition-colors"
                onMouseEnter={() => setIsAreasOpen(true)}
                onMouseLeave={() => setIsAreasOpen(false)}
              >
                Development
                <ChevronDown size={16} />
              </button>
              {isAreasOpen && (
                <div
                  className="absolute top-full left-0 mt-2 w-56 bg-slate-800 rounded-lg shadow-lg py-2 z-50"
                  onMouseEnter={() => setIsAreasOpen(true)}
                  onMouseLeave={() => setIsAreasOpen(false)}
                >
                  <Link to="/plugins" className="block px-4 py-2 text-white/80 hover:text-white hover:bg-slate-700 transition-colors">Plugins</Link>
                  <Link to="/custom-apis" className="block px-4 py-2 text-white/80 hover:text-white hover:bg-slate-700 transition-colors">Custom APIs</Link>
                  <Link to="/form-scripts" className="block px-4 py-2 text-white/80 hover:text-white hover:bg-slate-700 transition-colors">Form Scripts</Link>
                  <Link to="/pcf" className="block px-4 py-2 text-white/80 hover:text-white hover:bg-slate-700 transition-colors">PCF</Link>
                  <Link to="/data-model" className="block px-4 py-2 text-white/80 hover:text-white hover:bg-slate-700 transition-colors">Data Model</Link>
                  <Link to="/azure-integration" className="block px-4 py-2 text-white/80 hover:text-white hover:bg-slate-700 transition-colors">Azure Integration</Link>
                  <Link to="/telemetry" className="block px-4 py-2 text-white/80 hover:text-white hover:bg-slate-700 transition-colors">Telemetry</Link>
                  <Link to="/environment-management" className="block px-4 py-2 text-white/80 hover:text-white hover:bg-slate-700 transition-colors">Environment Management</Link>
                </div>
              )}
            </div>
            <a
              href="https://github.com/delegateas/XrmBedrock"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <Github size={18} />
              <span>GitHub</span>
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <motion.div
          className="md:hidden bg-slate-900 shadow-lg"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="container mx-auto px-4 py-4 flex flex-col space-y-4">
            {location.pathname === '/' ? (
              <>
                <a
                  href="#principles"
                  className="text-white/80 hover:text-white transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Principles
                </a>
                <a
                  href="#areas"
                  className="text-white/80 hover:text-white transition-colors py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Areas
                </a>
              </>
            ) : (
              <Link
                to="/"
                className="text-white/80 hover:text-white transition-colors py-2"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
            )}
            <div className="border-t border-slate-700 pt-4 space-y-2">
              <p className="text-slate-400 text-sm font-semibold px-2">Development Areas</p>
              <Link to="/plugins" className="block text-white/80 hover:text-white transition-colors py-2 px-2" onClick={() => setIsMenuOpen(false)}>Plugins</Link>
              <Link to="/custom-apis" className="block text-white/80 hover:text-white transition-colors py-2 px-2" onClick={() => setIsMenuOpen(false)}>Custom APIs</Link>
              <Link to="/form-scripts" className="block text-white/80 hover:text-white transition-colors py-2 px-2" onClick={() => setIsMenuOpen(false)}>Form Scripts</Link>
              <Link to="/pcf" className="block text-white/80 hover:text-white transition-colors py-2 px-2" onClick={() => setIsMenuOpen(false)}>PCF</Link>
              <Link to="/data-model" className="block text-white/80 hover:text-white transition-colors py-2 px-2" onClick={() => setIsMenuOpen(false)}>Data Model</Link>
              <Link to="/azure-integration" className="block text-white/80 hover:text-white transition-colors py-2 px-2" onClick={() => setIsMenuOpen(false)}>Azure Integration</Link>
              <Link to="/telemetry" className="block text-white/80 hover:text-white transition-colors py-2 px-2" onClick={() => setIsMenuOpen(false)}>Telemetry</Link>
              <Link to="/environment-management" className="block text-white/80 hover:text-white transition-colors py-2 px-2" onClick={() => setIsMenuOpen(false)}>Environment Management</Link>
            </div>
            <a
              href="https://github.com/delegateas/XrmBedrock"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-white px-4 py-2 rounded-lg transition-colors w-fit"
              onClick={() => setIsMenuOpen(false)}
            >
              <Github size={18} />
              <span>GitHub</span>
            </a>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
};

export default Navbar;