import { Link } from 'react-router-dom';
import { PageTransition } from '../components/PageTransition';
import { ScrollReveal } from '../components/ScrollReveal';

export function About() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-[70vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <div
            className="absolute inset-0 opacity-25"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=1920&q=80')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            data-replace="about-hero-image"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-dark via-dark/80 to-dark/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-10 pb-20 pt-40 w-full">
          <ScrollReveal>
            <span className="text-accent text-xs tracking-[0.3em] uppercase mb-6 block">About Us</span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.9] mb-6">
              The Story
              <br />
              <span className="text-accent italic">Behind SIMUN</span>
            </h1>
            <p className="text-text-secondary text-lg md:text-xl max-w-2xl leading-relaxed">
              We are a collective of strategists, designers, and innovators united by a shared passion for creating extraordinary experiences.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Mission */}
      <section className="py-32 border-t border-dark-border">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <ScrollReveal direction="left">
              <div className="relative">
                <div
                  className="w-full aspect-square bg-dark-card border border-dark-border overflow-hidden"
                  data-replace="mission-image"
                >
                  <img
                    src="https://images.unsplash.com/photo-1552664730-d307ca884978?w=800&q=80"
                    alt="Our Mission"
                    className="w-full h-full object-cover opacity-70 hover:opacity-90 transition-opacity duration-700"
                  />
                </div>
                <div className="absolute -bottom-8 -right-8 bg-accent text-dark p-8 md:p-12">
                  <div className="font-display text-4xl md:text-5xl font-bold">12+</div>
                  <div className="text-xs tracking-[0.2em] uppercase mt-1">Years of Excellence</div>
                </div>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div>
                <span className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block">Our Mission</span>
                <h2 className="font-display text-3xl md:text-4xl lg:text-5xl leading-tight mb-8">
                  Crafting the Future
                  <br />
                  <span className="text-accent italic">Through Design</span>
                </h2>
                <p className="text-text-secondary leading-relaxed mb-6">
                  At SIMUN, we believe that exceptional design has the power to transform businesses and inspire people. Our mission is to create work that not only looks beautiful but drives meaningful results.
                </p>
                <p className="text-text-secondary leading-relaxed mb-6">
                  We approach every project with fresh eyes and a deep commitment to understanding our clients' unique challenges. Through strategic thinking and creative execution, we deliver solutions that exceed expectations.
                </p>
                <p className="text-text-secondary leading-relaxed">
                  Our multidisciplinary team brings together diverse perspectives and expertise, enabling us to tackle complex challenges and deliver comprehensive solutions across all touchpoints.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
