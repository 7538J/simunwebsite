import { useState } from 'react';
import { motion } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { ScrollReveal } from '../components/ScrollReveal';

const registrationLinks = {
  domestic: 'https://docs.google.com/forms/u/2/d/e/1FAIpQLSd9FOCVBstUrZpqmSxa69Okeyi20bNPhkOtXcm9griuw9KCDw/viewform?usp=send_form',
  international: 'https://docs.google.com/forms/u/2/d/e/1FAIpQLSfmzBJYQodHfnk8zsPKTe45w0-7umL5Xlvvmf5dl5po6mveJA/closedform',
};

export function Register() {
  const [delegateType, setDelegateType] = useState<'domestic' | 'international' | null>(null);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="pt-40 pb-20">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <ScrollReveal>
            <span className="text-accent text-xs tracking-[0.3em] uppercase mb-6 block">Register</span>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl leading-[0.9] mb-6">
              Join SIMUN
              <br />
              <span className="text-accent italic">Chapter VII</span>
            </h1>
            <p className="text-text-secondary text-lg md:text-xl max-w-2xl leading-relaxed">
              Register to participate as either a domestic or international delegate. Secure your spot at this year's Model United Nations conference.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Registration Form */}
      <section className="py-16 border-t border-dark-border">
        <div className="max-w-4xl mx-auto px-6 md:px-10">
          <ScrollReveal>
            {!delegateType ? (
              // Delegate Type Selection
              <div className="space-y-8">
                <div>
                  <label className="text-text-secondary text-xs tracking-[0.2em] uppercase mb-6 block">
                    Select Delegate Type *
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Domestic Delegate */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setDelegateType('domestic')}
                      className="cursor-pointer p-8 border border-dark-border hover:border-accent/50 transition-all duration-300"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-6 h-6 border-2 border-text-secondary rounded-full" />
                        <div>
                          <h3 className="text-text-primary font-semibold">Domestic Delegate</h3>
                          <p className="text-text-secondary text-sm mt-1">Representing your home country</p>
                        </div>
                      </div>
                    </motion.div>

                    {/* International Delegate */}
                    <motion.div
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setDelegateType('international')}
                      className="cursor-pointer p-8 border border-dark-border hover:border-accent/50 transition-all duration-300"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-6 h-6 border-2 border-text-secondary rounded-full" />
                        <div>
                          <h3 className="text-text-primary font-semibold">International Delegate</h3>
                          <p className="text-text-secondary text-sm mt-1">Representing a different country</p>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </div>
              </div>
            ) : (
              // Registration Link Box
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-6"
              >
                <div className="p-8 border border-accent bg-accent/5 rounded">
                  <p className="text-text-primary mb-4">
                    You're registering as a <span className="text-accent font-semibold">{delegateType === 'domestic' ? 'Domestic' : 'International'} Delegate</span>
                  </p>
                  <p className="text-text-secondary mb-6">
                    Click the link below to complete your registration:
                  </p>
                  <a
                    href={registrationLinks[delegateType]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-dark font-semibold tracking-wider uppercase hover:bg-accent-light transition-all duration-300"
                  >
                    Register Now →
                  </a>
                </div>

                <button
                  onClick={() => setDelegateType(null)}
                  className="text-accent text-sm hover:text-accent-light transition-colors duration-300"
                >
                  ← Back to delegate selection
                </button>
              </motion.div>
            )}
          </ScrollReveal>
        </div>
      </section>
    </PageTransition>
  );
}
