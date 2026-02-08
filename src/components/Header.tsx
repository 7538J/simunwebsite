import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../../logo.png';

const navLinks = [
  { name: 'Home', path: '/', color: '#3b82f6' },
  { name: 'About SIMUN', path: '/about', color: '#f97316' },
  { name: 'Special Events', path: '/work', color: '#22c55e' },
  { name: 'Committees', path: '/services', color: '#ef4444' },
  { name: 'Team', path: '/team', color: '#eab308' },
  { name: 'Contact', path: '/contact', color: '#3b82f6' },
  { name: 'Register', path: '/register', color: '#f97316' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-dark/90 backdrop-blur-xl border-b border-dark-border shadow-2xl shadow-black/20'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-10">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <Link to="/" className="group flex items-center gap-3">
              <img src={logo} alt="SIMUN TIPS Logo" className="w-10 h-10 md:w-12 md:h-12 object-contain hover:opacity-80 transition-opacity duration-300" />
              <span className="text-text-primary font-display text-lg md:text-xl tracking-wider">SIMUN 2026</span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`relative px-4 py-2 text-sm tracking-wider uppercase transition-colors duration-300 group ${
                    location.pathname === link.path
                      ? 'text-text-secondary'
                      : 'text-text-secondary'
                  }`}
                >
                  {link.name}
                  {location.pathname !== link.path && (
                    <span
                      className="absolute bottom-0 left-4 right-4 h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                      style={{ backgroundColor: link.color }}
                    />
                  )}
                  {location.pathname === link.path && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute bottom-0 left-4 right-4 h-px"
                      style={{ backgroundColor: link.color }}
                      transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                    />
                  )}
                </Link>
              ))}
            </nav>

            {/* CTA Button */}
            <Link
              to="/contact"
              className="hidden lg:inline-flex items-center gap-2 px-6 py-2.5 bg-accent text-dark text-sm font-semibold tracking-wider uppercase hover:bg-accent-light transition-all duration-300"
            >
              Get in Touch
            </Link>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 flex flex-col items-center justify-center gap-1.5"
              aria-label="Toggle menu"
            >
              <motion.span
                animate={mobileOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                className="w-6 h-px bg-text-primary block"
              />
              <motion.span
                animate={mobileOpen ? { opacity: 0 } : { opacity: 1 }}
                className="w-6 h-px bg-text-primary block"
              />
              <motion.span
                animate={mobileOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                className="w-6 h-px bg-text-primary block"
              />
            </button>
          </div>
        </div>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-dark/98 backdrop-blur-2xl flex flex-col items-center justify-center"
          >
            <nav className="flex flex-col items-center gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.path}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 20 }}
                  transition={{ delay: i * 0.08, duration: 0.4 }}
                >
                  <Link
                    to={link.path}
                    className={`relative text-3xl font-display tracking-wider transition-colors duration-300 group ${
                      location.pathname === link.path
                        ? 'text-accent'
                        : 'text-text-secondary'
                    }`}
                  >
                    {link.name}
                    {location.pathname !== link.path && (
                      <span
                        className="absolute bottom-0 left-4 right-4 h-px origin-left scale-x-0 transition-transform duration-300 group-hover:scale-x-100"
                        style={{ backgroundColor: link.color }}
                      />
                    )}
                    {location.pathname === link.path && (
                      <motion.div
                        layoutId="activeNavMobile"
                        className="absolute bottom-0 left-4 right-4 h-px"
                        style={{ backgroundColor: link.color }}
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                      />
                    )}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
