import { Link } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { ScrollReveal } from '../components/ScrollReveal';

const team = [
  { name: 'David Kim', role: 'Senior Designer', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80' },
  { name: 'Sarah Johnson', role: 'Project Manager', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80' },
  { name: 'Michael Torres', role: 'Lead Developer', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80' },
  { name: 'Aria Nakamura', role: 'Brand Strategist', image: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&q=80' },
  { name: 'Lucas Brown', role: 'Motion Designer', image: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=400&q=80' },
  { name: 'Emma Wilson', role: 'UX Researcher', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&q=80' },
  { name: 'Ryan Costa', role: 'Art Director', image: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&q=80' },
  { name: 'Mia Zhang', role: 'Content Strategist', image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&q=80' },
];

export function Team() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <ScrollReveal>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.9] mb-6">
              <span className="text-accent italic">SIMUN Secretariats</span>
            </h1>
          </ScrollReveal>
        </div>
      </section>

      {/* Secretariat */}
      <section className="py-32 bg-dark-card border-y border-dark-border">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <ScrollReveal>
            <div className="text-center mb-16">
              <span className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block">SIMUN Secretariat</span>
              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl">
                General <span className="text-accent italic">Secretary</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="group relative overflow-hidden rounded-xl border border-dark-border bg-dark hover:border-accent/50 transition-all duration-300">
                  <div className="aspect-square bg-gradient-to-br from-dark to-dark-hover overflow-hidden">
                    <img
                      src={`https://picsum.photos/seed/simun-secretariat-${i}/500/500`}
                      alt={`Secretariat Member ${i}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-accent text-xs tracking-[0.2em] uppercase mb-2">Secretary</div>
                    <h3 className="font-display text-xl mb-2">Member {i}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed">
                      Leading SIMUN Chapter VII with vision and dedication.
                    </p>
                  </div>

                  {/* Hover arrow */}
                  <div className="absolute right-4 top-4 transform translate-x-6 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-300">
                    <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-dark shadow-lg">→</div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-20 bg-dark-card border-y border-dark-border">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <ScrollReveal>
            <div className="mb-16">
              <span className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block">The Team</span>
              <h2 className="font-display text-3xl md:text-4xl">
                Creative <span className="text-accent italic">Minds</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <ScrollReveal key={i} delay={i * 0.05}>
                <div className="group cursor-pointer">
                  <div
                    className="aspect-[3/4] overflow-hidden mb-4 border border-dark-border group-hover:border-accent/30 transition-all duration-500 relative"
                    data-replace={`team-member-${member.name.toLowerCase().replace(/\s/g, '-')}`}
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover opacity-60 group-hover:opacity-90 group-hover:scale-105 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent opacity-60" />
                  </div>
                  <h3 className="font-display text-lg group-hover:text-accent transition-colors duration-500">{member.name}</h3>
                  <span className="text-text-muted text-sm">{member.role}</span>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
