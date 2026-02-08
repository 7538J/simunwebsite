import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { ScrollReveal } from '../components/ScrollReveal';

const contactInfo = [
  { label: 'Email', value: 'hello@simun.com', icon: '✉' },
  { label: 'Phone', value: '+91 89255 82550', icon: '☎' },
  { label: 'Address', value: 'SS Kulam, 193 Sathy Road,\nPost, Kovilpalayam,\nTamil Nadu 641107, India', icon: '◎' },
];


export function Contact() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <ScrollReveal>
            <span className="text-accent text-xs tracking-[0.3em] uppercase mb-6 block">Contact</span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.9] mb-6">
              Let&apos;s Start a
              <br />
              <span className="text-accent italic">Conversation</span>
            </h1>
            <p className="text-text-secondary text-lg md:text-xl max-w-2xl leading-relaxed">
              Have a question? We'd love to hear from you. Reach out directly using the information below — we typically respond within 24 hours.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Contact Info */}
      <section className="py-16 border-t border-dark-border">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Contact Info */}
            <div className="lg:col-span-5">
              <ScrollReveal direction="right">
                <div className="space-y-10">
                  <div>
                    <h3 className="text-accent text-xs tracking-[0.3em] uppercase mb-8">Contact Information</h3>
                    <div className="space-y-8">
                      {contactInfo.map((info, i) => (
                        <div key={i} className="flex gap-4">
                          <span className="text-accent text-xl mt-1">{info.icon}</span>
                          <div>
                            <span className="text-text-muted text-xs tracking-[0.2em] uppercase block mb-1">{info.label}</span>
                            <span className="text-text-primary whitespace-pre-line">{info.value}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="border-t border-dark-border pt-10">
                    <h3 className="text-accent text-xs tracking-[0.3em] uppercase mb-8">Follow Us</h3>
                    <div className="flex gap-4">
                      {['Twitter', 'LinkedIn', 'Instagram', 'Dribbble'].map((s) => (
                        <a
                          key={s}
                          href="#"
                          className="px-4 py-2 border border-dark-border text-text-muted text-xs tracking-wider uppercase hover:border-accent hover:text-accent transition-all duration-300"
                        >
                          {s}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      

      {/* Satellite View Map */}
      <section className="relative min-h-[600px] bg-black border-b border-dark-border overflow-hidden">
        {/* Satellite Map Embed */}
        <div className="absolute inset-0">
          <iframe
            width="100%"
            height="100%"
            style={{ border: 'none' }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3917.2621881857803!2d76.92349!3d10.90631!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba7ce4d8f5000e5%3A0x8f5f5f5f5f5f5f5f!2sSS%20Kulam%2C%20193%20Sathy%20Road%2C%20Kovilpalayam%2C%20Tamil%20Nadu%20641107!5e0!3m2!1sen!2sin!4v1644912345678"
            title="SS Kulam Satellite View"
          />
        </div>

        {/* Overlay Info Card */}
        <div className="absolute bottom-6 left-6 right-6 md:left-10 md:right-auto md:max-w-md z-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="backdrop-blur-xl bg-black/70 border border-white/20 rounded-2xl p-6 shadow-2xl"
          >
            <h3 className="text-accent text-sm tracking-[0.2em] uppercase mb-3 font-semibold">Our Location</h3>
            <p className="text-text-primary text-base leading-relaxed mb-4 font-light">
              SS Kulam<br />
              193 Sathy Road<br />
              Kovilpalayam<br />
              Tamil Nadu 641107, India
            </p>
            
            <div className="flex flex-wrap gap-2 pt-4 border-t border-white/10">
              <a
                href="https://www.google.com/maps/search/SS+Kulam,+193+Sathy+Road,+Kovilpalayam,+Tamil+Nadu+641107,+India"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2 bg-accent text-dark text-sm font-semibold rounded-full hover:bg-accent-light transition-all duration-300"
              >
                View on Maps
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
