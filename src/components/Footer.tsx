import { Link } from 'react-router-dom';
import { ScrollReveal } from './ScrollReveal';

export function Footer() {
  return (
    <footer className="bg-dark border-t border-dark-border">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-20">
        <ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            {/* Brand */}
            <div className="lg:col-span-1">
              <Link to="/" className="inline-block group">
                <img src="/logo.png" alt="SIMUN TIPS Logo" className="w-16 h-16 object-contain hover:opacity-80 transition-opacity duration-300" />
              </Link>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="text-accent text-xs tracking-[0.2em] uppercase mb-6">Navigation</h4>
              <ul className="space-y-3">
                {[
                  { name: 'Home', path: '/' },
                  { name: 'About SIMUN', path: '/about' },
                  { name: 'Special Events', path: '/work' },
                  { name: 'Committees', path: '/services' },
                ].map((link) => (
                  <li key={link.path}>
                    <Link
                      to={link.path}
                      className="text-text-secondary text-sm hover:text-accent transition-colors duration-300"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div>
              <h4 className="text-accent text-xs tracking-[0.2em] uppercase mb-6">Get in Touch</h4>
              <ul className="space-y-3 text-text-secondary text-sm">
                <li>+91 89255 82550</li>
              </ul>
              <div className="flex gap-4 mt-6">
                <a
                  href="https://www.youtube.com/@simunglobal"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-text-muted text-xs tracking-wider uppercase hover:text-accent transition-colors duration-300"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <div className="border-t border-dark-border pt-8 flex justify-between items-center">
          <p className="text-text-muted text-xs tracking-wider">
            © 2026 SIMUN. All rights reserved.
          </p>
          <a
            href="https://www.youtube.com/@simunglobal"
            target="_blank"
            rel="noopener noreferrer"
            className="group hover:opacity-80 transition-opacity duration-300"
            title="Follow us on YouTube"
          >
            <svg className="w-6 h-6 text-accent" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}
