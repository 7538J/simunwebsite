import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { ScrollReveal } from '../components/ScrollReveal';
import { CountUp } from '../components/CountUp';

const stats = [
  { number: '36+', label: 'Committees' },
  { number: '6', label: 'MUNs' },
  { number: '1300+', label: 'Delegates' },
];

const services = [
  {
    num: '01',
    title: 'Strategic Planning',
    desc: 'Comprehensive strategies that align with your vision and drive measurable results across all touchpoints.',
    icon: '◇',
  },
  {
    num: '02',
    title: 'Creative Design',
    desc: 'Award-winning design solutions that captivate audiences and elevate your brand to new heights.',
    icon: '△',
  },
  {
    num: '03',
    title: 'Digital Innovation',
    desc: 'Cutting-edge digital experiences powered by the latest technologies and creative thinking.',
    icon: '○',
  },
  {
    num: '04',
    title: 'Brand Development',
    desc: 'Building authentic brands that resonate deeply with audiences and stand the test of time.',
    icon: '□',
  },
];

const projects = [
  { title: 'Meridian Tower', category: 'Architecture', year: '2024', image: 'project-1' },
  { title: 'Nova Collection', category: 'Brand Identity', year: '2024', image: 'project-2' },
  { title: 'Zenith Platform', category: 'Digital Product', year: '2023', image: 'project-3' },
];

export function Home() {
  return (
    <PageTransition>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-dark">
          <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/50 to-dark z-10" />
          {/* Replace this with your hero image */}
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1920&q=80')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
            data-replace="hero-background-image"
          />
        </div>

        {/* Decorative elements */}
        <div className="absolute top-1/4 left-10 w-px h-32 bg-gradient-to-b from-transparent via-accent/30 to-transparent" />
        <div className="absolute bottom-1/4 right-10 w-px h-32 bg-gradient-to-b from-transparent via-accent/30 to-transparent" />

        <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block text-accent text-xs tracking-[0.3em] uppercase mb-6 border border-accent/20 px-6 py-2">
              Chapter 7 — A New Beginning
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.9] mb-8 tracking-tight"
          >
            Welcome to SIMUN
            <br />
            <span className="text-accent italic">Chapter VII</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="text-accent text-lg md:text-xl font-medium mb-8"
          >
            MUN Dates: 17, 18, 19 February 2026
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            South India's largest Model United Nation
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/contact"
              className="px-10 py-4 bg-accent text-dark font-semibold text-sm tracking-wider uppercase hover:bg-accent-light hover:underline hover:text-red-500 transition-all duration-300"
            >
              Contact Us
            </Link>
            <Link
              to="/register"
              className="px-10 py-4 border border-text-muted text-text-primary font-semibold text-sm tracking-wider uppercase hover:border-accent hover:text-accent transition-all duration-300"
            >
              Register
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 border-y border-dark-border">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 justify-items-center">
            {stats.map((stat, i) => (
              <ScrollReveal key={i} delay={i * 0.1}>
                <div className="text-center">
                  <div className="text-accent font-display text-4xl md:text-5xl mb-2">
                    <CountUp value={stat.number} />
                  </div>
                  <div className="text-text-muted text-xs tracking-[0.2em] uppercase">{stat.label}</div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <ScrollReveal direction="left">
              <div>
                <span className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block">About SIMUN</span>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl leading-tight mb-8">
                  A Legacy of
                  <br />
                  <span className="text-accent italic">Innovation</span>
                </h2>
                <p className="text-text-secondary leading-relaxed mb-6">
                  For over a decade, SIMUN has been at the forefront of creative excellence. We believe in the power of design to transform businesses, inspire communities, and shape the future.
                </p>
                <p className="text-text-secondary leading-relaxed mb-10">
                  Our multidisciplinary team brings together strategists, designers, and technologists who share a common passion for pushing boundaries and delivering exceptional results.
                </p>
                <Link
                  to="/about"
                  className="inline-flex items-center gap-3 text-accent text-sm tracking-wider uppercase hover:gap-5 hover:underline hover:text-blue-500 transition-all duration-300"
                >
                  Discover Our Story
                  <span className="text-lg">→</span>
                </Link>
              </div>
            </ScrollReveal>

            <ScrollReveal direction="right">
              <div className="relative">
                {/* Replace with your image */}
                <div
                  className="w-full aspect-[4/5] bg-dark-card border border-dark-border relative overflow-hidden"
                  data-replace="about-preview-image"
                >
                  <img
                    src="https://simunglobal.org/wp-content/uploads/2025/03/about-banner-2.jpg"
                    alt="About SIMUN"
                    className="w-full h-full object-cover opacity-70 hover:opacity-90 transition-opacity duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent" />
                </div>
                <div className="absolute -bottom-6 -left-6 w-32 h-32 border border-accent/20" />
                <div className="absolute -top-6 -right-6 w-20 h-20 border border-accent/20" />
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Media Preview - 4 Videos */}
      <section className="py-32 bg-dark-card border-y border-dark-border">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <ScrollReveal>
            <div className="text-center mb-20">
              <span className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block">Media</span>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl">
                Highlights <span className="text-accent italic">& Resources</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {["Gptk3qudewk", "LzfII_OjokI", "TT8LLbv-rn8", "UIhBSb9Iyzs"].map((id, i) => (
              <ScrollReveal key={id} delay={i * 0.08}>
                <div className="relative aspect-video ambient-video">
                  <iframe
                    src={`https://www.youtube.com/embed/${id}`}
                    title={`video-${i + 1}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                  <div className="ambient-overlay" />
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Work */}
      <section className="py-32">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <ScrollReveal>
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-6">
              <div>
                <span className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block">Portfolio</span>
                <h2 className="font-display text-4xl md:text-5xl lg:text-6xl">
                  Featured <span className="text-accent italic">Work</span>
                </h2>
              </div>
              <Link
                to="/work"
                className="text-accent text-sm tracking-wider uppercase hover:gap-5 inline-flex items-center gap-3 transition-all duration-300"
              >
                View All Projects <span className="text-lg">→</span>
              </Link>
            </div>
          </ScrollReveal>

          <div className="space-y-8">
            {projects.map((project, i) => (
              <ScrollReveal key={i} delay={i * 0.15}>
                <Link to="/work" className="group block hover:underline hover:text-yellow-500">
                  <div className="border border-dark-border hover:border-accent/30 transition-all duration-500 overflow-hidden">
                    <div className="grid grid-cols-1 lg:grid-cols-2">
                      {/* Image */}
                      <div
                        className="aspect-[16/10] lg:aspect-auto bg-dark-card overflow-hidden relative"
                        data-replace={project.image}
                      >
                        <img
                          src={`https://images.unsplash.com/photo-${
                            i === 0
                              ? '1486325212027-8a9f79aee91b'
                              : i === 1
                              ? '1561070791-2526d30994b5'
                              : '1460925895917-afdab827c52f'
                          }?w=800&q=80`}
                          alt={project.title}
                          className="w-full h-full object-cover opacity-60 group-hover:opacity-80 group-hover:scale-105 transition-all duration-700"
                        />
                      </div>
                      {/* Info */}
                      <div className="p-10 lg:p-16 flex flex-col justify-center">
                        <div className="flex items-center gap-4 mb-6">
                          <span className="text-accent text-xs tracking-[0.2em] uppercase">{project.category}</span>
                          <span className="w-8 h-px bg-dark-border" />
                          <span className="text-text-muted text-xs">{project.year}</span>
                        </div>
                        <h3 className="font-display text-3xl md:text-4xl mb-4 group-hover:text-accent transition-colors duration-500">
                          {project.title}
                        </h3>
                        <p className="text-text-muted leading-relaxed mb-8">
                          A comprehensive project showcasing our expertise in {project.category.toLowerCase()} with attention to every detail.
                        </p>
                        <span className="inline-flex items-center gap-3 text-text-secondary text-sm tracking-wider uppercase group-hover:text-accent group-hover:gap-5 transition-all duration-300">
                          View Project <span className="text-lg">→</span>
                        </span>
                      </div>
                    </div>
                  </div>
                </Link>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-dark via-dark-card to-dark" />
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-accent/10 to-transparent" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-accent/10 to-transparent" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 text-center">
          <ScrollReveal>
            <span className="text-accent text-xs tracking-[0.3em] uppercase mb-6 block">Start a Project</span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-7xl mb-8">
              Let&apos;s Build Something
              <br />
              <span className="text-accent italic">Remarkable</span>
            </h2>
            <p className="text-text-secondary text-lg max-w-xl mx-auto mb-12 leading-relaxed">
              Ready to transform your vision into reality? We&apos;d love to hear about your project and explore how we can help.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 px-12 py-5 bg-accent text-dark font-semibold text-sm tracking-wider uppercase hover:bg-accent-light transition-all duration-300"
            >
              Start a Conversation
              <span className="text-lg">→</span>
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
