import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { ScrollReveal } from '../components/ScrollReveal';

const eventTypes = ['All', 'Opening', 'Main Events', 'Closing', 'Workshops'];

const events = [
  { title: 'Opening Ceremony', category: 'Opening', date: 'Feb 15, 2026', desc: 'Join us for the grand opening ceremony with keynote speakers and the official launch of SIMUN Chapter VII.', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80' },
  { title: 'General Assembly Debate', category: 'Main Events', date: 'Feb 16-17, 2026', desc: 'The first major committee session where delegates debate and negotiate on key international issues.', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80' },
  { title: 'Security Council Summit', category: 'Main Events', date: 'Feb 18, 2026', desc: 'A focused session on global security matters with intensive negotiations and strategic diplomacy.', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80' },
  { title: 'Diplomatic Skills Workshop', category: 'Workshops', date: 'Feb 19, 2026', desc: 'Learn essential negotiation tactics and diplomatic communication from experienced MUN veterans.', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80' },
  { title: 'Human Rights Council Session', category: 'Main Events', date: 'Feb 20-21, 2026', desc: 'Address critical human rights issues facing the world and develop comprehensive resolutions.', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80' },
  { title: 'Networking Gala', category: 'Main Events', date: 'Feb 21, 2026', desc: 'Connect with fellow delegates, mentors, and international leaders in an elegant evening setting.', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80' },
  { title: 'Crisis Simulation', category: 'Workshops', date: 'Feb 22, 2026', desc: 'Participate in a dynamic crisis scenario requiring quick thinking and collaborative problem-solving.', image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80' },
  { title: 'Awards & Closing Ceremony', category: 'Closing', date: 'Feb 23, 2026', desc: 'Celebrate outstanding achievements and bid farewell at our inspiring closing ceremony.', image: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&q=80' },
];

export function Work() {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredEvents = activeCategory === 'All'
    ? events
    : events.filter(e => e.category === activeCategory);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <ScrollReveal>
            <span className="text-accent text-xs tracking-[0.3em] uppercase mb-6 block">Schedule</span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.9] mb-6">
              Special
              <br />
              <span className="text-accent italic">Events</span>
            </h1>
            <p className="text-text-secondary text-lg md:text-xl max-w-2xl leading-relaxed">
              Explore the exciting lineup of events, workshops, and sessions happening during SIMUN Chapter VII.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Filter */}
      <section className="pb-16 border-b border-dark-border">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <ScrollReveal>
            <div className="flex flex-wrap gap-2">
              {eventTypes.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-6 py-2.5 text-sm tracking-wider uppercase transition-all duration-300 border ${
                    activeCategory === cat
                      ? 'bg-accent text-dark border-accent'
                      : 'border-dark-border text-text-secondary hover:border-accent hover:text-accent'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Events Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredEvents.map((event, i) => (
                <motion.div
                  key={event.title}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.08, duration: 0.5 }}
                >
                  <div className="group cursor-pointer border border-dark-border hover:border-accent/30 transition-all duration-500 overflow-hidden bg-dark-card">
                    <div className="aspect-[4/3] overflow-hidden relative">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-110 transition-all duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-60" />
                    </div>
                    <div className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <span className="text-accent text-xs tracking-[0.2em] uppercase">{event.category}</span>
                        <span className="w-4 h-px bg-dark-border" />
                        <span className="text-text-muted text-xs">{event.date}</span>
                      </div>
                      <h3 className="font-display text-xl md:text-2xl mb-3 group-hover:text-accent transition-colors duration-500">
                        {event.title}
                      </h3>
                      <p className="text-text-muted text-sm leading-relaxed">{event.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* CTA */}
      <section className="py-32 bg-dark-card border-t border-dark-border">
        <div className="max-w-4xl mx-auto px-6 md:px-10 text-center">
          <ScrollReveal>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-8">
              Ready to
              <br />
              <span className="text-accent italic">Participate?</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-xl mx-auto mb-12 leading-relaxed">
              Register now as a delegate and secure your place at one of the most exciting MUN events of the year.
            </p>
            <a
              href="#/register"
              className="inline-flex items-center gap-3 px-12 py-5 bg-accent text-dark font-semibold text-sm tracking-wider uppercase hover:bg-accent-light transition-all duration-300"
            >
              Register Now <span className="text-lg">→</span>
            </a>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
