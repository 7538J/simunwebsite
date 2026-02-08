import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PageTransition } from '../components/PageTransition';
import { ScrollReveal } from '../components/ScrollReveal';

const committees = [
  {
    id: 1,
    name: 'DISEC - A: Addressing Disarmament Challenges in Proxy Wars and Regional Conflict',
    description:
      'Addressing disarmament challenges arising from proxy wars and regional conflicts, focusing on de-escalation, arms control, and preventing proliferation to non-state actors.',
    icon: '◇',
    flagUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Flag_of_the_United_Nations.svg/1024px-Flag_of_the_United_Nations.svg.png',
  },
  {
    id: 2,
    name: 'DISEC - B: Preventing illicit access to Restricted resources in Conflict-zones',
    description:
      'The illicit acquisition of restricted resources in conflict zones poses a significant threat to global security. DISEC aims to formulate stringent measures to curb unauthorized access, ensuring these resources do not fuel violence, prolong conflicts, or empower non-state actors.',
    icon: '◇',
  },
  {
    id: 3,
    name: "SOCHUM - Addressing Violations of Children's Rights in Child Trafficking",
    description:
      'The fundamental rights of children are being violated as millions of children are trafficked around the world. Stronger enforcement of treaties and coordinated international support are necessary to prevent trafficking and provide rehabilitation.',
    icon: '△',
  },
  {
    id: 4,
    name: 'UNHCR - Strengthening the 1951 Refugee Convention and its 1967 Protocol',
    description:
      'With evolving conflicts and climate displacement, the 1951 Refugee Convention needs strengthened enforcement, updated definitions, and better global cooperation to protect refugees and migrants.',
    icon: '○',
    flagUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Flag_of_the_United_Nations.svg/1024px-Flag_of_the_United_Nations.svg.png',
  },
  {
    id: 5,
    name: 'UNSC - Addressing Immediate Challenges in the Russia-Ukraine Conflict',
    description:
      'The UNSC must provide humanitarian aid, accountability for war crimes, and support reconstruction efforts while fostering diplomatic dialogue for sustainable peace.',
    icon: '□',
    flagUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Flag_of_the_United_Nations.svg/1024px-Flag_of_the_United_Nations.svg.png',
  },
  {
    id: 6,
    name: 'NATO - Strategic Reorientation in the Indo-Pacific Region',
    description:
      'Focuses on enhancing cooperation with regional allies to address military expansion, economic coercion, and cybersecurity threats while protecting critical sea routes.',
    icon: '⬡',
    flagUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Flag_of_NATO.svg/1024px-Flag_of_NATO.svg.png',
  },
  {
    id: 7,
    name: 'G20 - Coordinating International Responses to the Syrian Humanitarian Crisis',
    description:
      'Coordinate financial assistance, enhance diplomatic efforts, and ensure humanitarian aid reaches those affected by the Syrian crisis through a unified international response.',
    icon: '✦',
  },
  {
    id: 8,
    name: 'IMF - Impact of Global Inflationary Pressures on Currency Depreciation',
    description:
      'Analyze root causes of inflation in emerging markets and offer tailored strategies to stabilize currencies and protect livelihoods amid global price shocks.',
    icon: '◇',
    flagUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/International_Monetary_Fund_logo.svg/1024px-International_Monetary_Fund_logo.svg.png',
  },
  {
    id: 9,
    name: 'SPECPOL - Statelessness and Human Rights',
    description:
      'Addresses statelessness, advocating for legal pathways to citizenship and protections to ensure access to education, healthcare, and work for stateless individuals.',
    icon: '△',
  },
  {
    id: 10,
    name: 'ECOSOC - Impact of Overpopulation on Urban Infrastructure',
    description:
      'Explores sustainable urban planning, investment in infrastructure, and policies that balance population growth with resource availability to improve city livability.',
    icon: '○',
  },
  {
    id: 11,
    name: 'INTERPOL - Combating Illicit Financial Networks and Money Laundering',
    description:
      'Enhance intelligence-sharing and strengthen anti-money laundering frameworks to dismantle financial networks supporting organized crime and corruption.',
    icon: '□',
    flagUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Interpol_logo.svg/1024px-Interpol_logo.svg.png',
  },
  {
    id: 12,
    name: 'ECOFIN - Promoting Equitable Human Capital Investment',
    description:
      'Promote investments in education and social protections to close gender gaps in workforce participation and drive inclusive economic growth.',
    icon: '⬡',
  },
  {
    id: 13,
    name: 'CCPCJ - A: Criminalisation of Political Activism',
    description:
      'Discusses the criminalisation of political activism and its impacts on civil rights and rule of law, seeking protections for legitimate dissent.',
    icon: '✦',
  },
  {
    id: 14,
    name: 'CCPCJ - B: Terrorism and Global Security',
    description:
      'Discussing the impact of terrorism and strategies to strengthen global security while safeguarding human rights.',
    icon: '◇',
  },
  {
    id: 15,
    name: 'UNCRPD - Disability in Conflict Zones',
    description:
      'Advocate inclusive policies and accessible aid to protect people with disabilities during humanitarian crises and conflict situations.',
    icon: '△',
  },
  {
    id: 16,
    name: 'UNIDO - Resilience in Industrial Supply Chains',
    description:
      'Strengthen local production, diversify supply networks, and implement crisis-resistant strategies to support industries in conflict-affected areas.',
    icon: '○',
  },
  {
    id: 17,
    name: 'UNDAC - Climate Adaptation in Disaster Risk Reduction',
    description:
      'Integrate climate resilience into disaster risk reduction, enhance early warning systems, and promote sustainable infrastructure to save lives.',
    icon: '□',
  },
  {
    id: 18,
    name: 'UN WOMEN - Women & Climate Financing',
    description:
      'Strengthen women\'s access to climate finance and green economic opportunities, empowering women as key actors in environmental action.',
    icon: '⬡',
    flagUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6d/UN_Women_logo.svg/1024px-UN_Women_logo.svg.png',
  },
  {
    id: 19,
    name: 'UNEP - Reducing Microplastics',
    description:
      'Advocate strict global regulations to reduce microplastics, incentivize sustainable alternatives, and hold industries accountable for pollution.',
    icon: '✦',
    flagUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e6/UNEP_logo.svg/1024px-UNEP_logo.svg.png',
  },
  {
    id: 20,
    name: 'WHO - A: Mental Disorders Among Teenagers',
    description:
      'Address the rise in teenage mental health disorders through preventive programs, early intervention, and accessible mental health services.',
    icon: '◇',
    flagUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/WHO_logo.svg/1024px-WHO_logo.svg.png',
  },
  {
    id: 21,
    name: 'WHO - B: Impact of Armed Conflict on Healthcare',
    description:
      'Assess destruction of healthcare infrastructure and ensure emergency response systems and protection for medical personnel in conflicts.',
    icon: '△',
    flagUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/WHO_logo.svg/1024px-WHO_logo.svg.png',
  },
  {
    id: 22,
    name: 'ILO - Child Labour and Workers\' Rights in the Philippines',
    description:
      'Strengthen laws, promote ethical labor practices, and enhance rehabilitation programs to combat child labour and trafficking.',
    icon: '○',
    flagUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/International_Labour_Organization_logo.svg/1024px-International_Labour_Organization_logo.svg.png',
  },
  {
    id: 23,
    name: 'UNESCO - Protecting Cultural Heritage in Conflicts',
    description:
      'Strengthen international cooperation and rapid response strategies to protect cultural heritage at risk during conflicts.',
    icon: '□',
    flagUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/2f/UNESCO_logo.svg/1024px-UNESCO_logo.svg.png',
  },
  {
    id: 24,
    name: 'UNDP - COVID-19 Impact on Poverty Reduction',
    description:
      'Focus on sustainable poverty alleviation, job creation, and financial support to ensure inclusive recovery from the pandemic.',
    icon: '⬡',
    flagUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/UNDP_Logo.svg/1024px-UNDP_Logo.svg.png',
  },
  {
    id: 25,
    name: 'UNODC - Illicit Firearms Trafficking',
    description:
      'Enhance international cooperation and tracking to dismantle firearms trafficking networks and reduce armed violence.',
    icon: '✦',
  },
  {
    id: 26,
    name: 'WTO - Dispute Settlement Mechanism Reforms',
    description:
      'Explore reforms to improve efficiency, enforcement, and transparency within the WTO dispute settlement system.',
    icon: '◇',
    flagUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/WTO_logo.svg/1024px-WTO_logo.svg.png',
  },
  {
    id: 27,
    name: 'UNWTO - Women Safety in Global Tourism',
    description:
      'Advocate safety measures and gender-inclusive policies to ensure women can travel and work in tourism safely and freely.',
    icon: '△',
    flagUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6a/UNWTO_Logo.svg/1024px-UNWTO_Logo.svg.png',
  },
  {
    id: 28,
    name: 'FAO - Ethical Considerations of GMOs',
    description:
      'Weigh scientific advancements against social and ethical concerns to create sustainable and fair GMO policies in agriculture.',
    icon: '○',
    flagUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/FAO_logo.svg/1024px-FAO_logo.svg.png',
  },
  {
    id: 29,
    name: 'UNHRC - Press Freedom & Counter-Terrorism Human Rights',
    description:
      'Safeguard press freedom and assess human rights impacts of counter-terrorism laws to prevent suppression of civil liberties.',
    icon: '□',
  },
  {
    id: 30,
    name: 'WHC - Managing Tourism to Protect World Heritage Sites',
    description:
      'Promote sustainable tourism policies and stricter conservation efforts to protect heritage sites from damage and overcrowding.',
    icon: '⬡',
  },
  {
    id: 31,
    name: 'UNICEF - Psychosocial Support for Children in Conflict',
    description:
      'Ensure access to mental health care, trauma-informed education, and safe spaces to help children affected by conflict recover and rebuild.',
    icon: '✦',
  },
  {
    id: 32,
    name: 'General Assembly - Accelerating Progress on the 2030 Agenda',
    description:
      'Strengthen global solidarity and renewed commitments to achieve the Sustainable Development Goals by 2030 through cooperative action.',
    icon: '◇',
  },
  {
    id: 33,
    name: 'Tamil Committee - Promoting Tamil Language Rights',
    description:
      'Advocate for Tamil language inclusion in education and administration while supporting cultural initiatives to preserve Tamil heritage.',
    icon: '△',
  },
  {
    id: 34,
    name: 'International Press Corps',
    description:
      'Dedicated to the promotion and protection of press freedom and the improvement of journalism practices, holding institutions accountable through unbiased reporting.',
    icon: '○',
  },
  {
    id: 35,
    name: 'WHC (Tourism & Heritage)',
    description:
      'Focused on sustainable tourism strategies to preserve world heritage sites from environmental and cultural degradation.',
    icon: '□',
  },
  {
    id: 36,
    name: 'Other: Special Topics',
    description:
      'A flexible committee covering special topics and emerging global challenges not addressed elsewhere.',
    icon: '✦',
  },
];

export function Services() {
  const [selectedCommittee, setSelectedCommittee] = useState<number | null>(null);

  return (
    <PageTransition>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-dark">
          <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark/50 to-dark z-10" />
          <div
            className="absolute inset-0 opacity-30"
            style={{
              backgroundImage: `url('https://munuc.org/wp-content/uploads/2020/05/European_Council_38185339475.jpg')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        </div>

        <div className="relative z-20 max-w-7xl mx-auto px-6 md:px-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block text-accent text-xs tracking-[0.3em] uppercase mb-6 border border-accent/20 px-6 py-2">
              Explore Committees
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="font-display text-5xl md:text-7xl lg:text-8xl xl:text-9xl leading-[0.9] mb-8 tracking-tight"
          >
            <span className="text-text-primary">SIMUN</span>
            <br />
            <span className="text-accent italic">Committees</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed"
          >
            Discover the diverse committees and take on roles as country delegates in various global forums.
          </motion.p>
        </div>
      </section>

      {/* Committees Grid */}
      <section className="py-30 border-t border-dark-border">
        <div className="max-w-7xl mx-auto px-6 md:px-10">
          <ScrollReveal>
            <div className="mb-20">
              <span className="text-accent text-xs tracking-[0.3em] uppercase mb-4 block">Our Committees</span>
              <h2 className="font-display text-4xl md:text-5xl">
                Choose Your <span className="text-accent italic">Committee</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {committees.map((committee, i) => (
              <ScrollReveal key={committee.id} delay={i * 0.1}>
                <motion.div
                  whileHover={{ scale: 1.02, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedCommittee(committee.id)}
                  className="relative overflow-hidden cursor-pointer group p-8 border border-dark-border hover:border-accent/50 bg-dark hover:bg-dark-hover transition-all duration-300 min-h-64 flex flex-col justify-between"
                >
                  {committee.flagUrl && (
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        backgroundImage: `url('${committee.flagUrl}')`,
                        backgroundSize: 'cover',
                        backgroundPosition: 'center',
                        filter: 'grayscale(100%)',
                        opacity: 0.12,
                      }}
                    />
                  )}

                  <div className="relative z-10">
                    <div className="text-accent text-4xl mb-4 opacity-60 group-hover:opacity-100 transition-opacity">
                      {committee.icon}
                    </div>
                    <h3 className="font-display text-2xl mb-4 group-hover:text-accent transition-colors duration-300">
                      {committee.name}
                    </h3>
                    <p className="text-text-secondary text-sm leading-relaxed line-clamp-3">
                      {committee.description}
                    </p>
                  </div>
                  <div className="relative z-10 text-accent text-sm tracking-[0.2em] uppercase mt-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    Click to Learn More →
                  </div>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Committee Popup Modal */}
      <AnimatePresence>
        {selectedCommittee && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCommittee(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gradient-to-br from-white to-gray-100 dark:from-gray-900 dark:to-black rounded-2xl p-8 md:p-12 max-w-2xl w-full max-h-[80vh] overflow-y-auto shadow-2xl border border-white/20"
            >
              {committees.map((committee) => {
                if (committee.id !== selectedCommittee) return null;

                return (
                  <div key={committee.id} className="space-y-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <span className="text-accent text-sm tracking-[0.2em] uppercase">Committee</span>
                        <h2 className="font-display text-4xl md:text-5xl mt-2 text-gray-900 dark:text-white">
                          {committee.name}
                        </h2>
                      </div>
                      <button
                        onClick={() => setSelectedCommittee(null)}
                        className="text-2xl text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="w-12 h-1 bg-accent" />

                    <div className="space-y-4">
                      <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed">
                        {committee.description}
                      </p>

                      <div className="mt-8 p-6 bg-gray-100 dark:bg-gray-800 rounded-lg">
                        <h3 className="font-semibold text-gray-900 dark:text-white mb-3">
                          About This Committee
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                          This committee addresses critical global issues and provides delegates with opportunities to develop negotiation skills, understand international governance, and contribute to meaningful discussions on world affairs.
                        </p>
                      </div>

                      <div className="flex gap-3 pt-6 border-t border-gray-200 dark:border-gray-700">
                        <button
                          onClick={() => setSelectedCommittee(null)}
                          className="flex-1 px-6 py-3 bg-accent text-white font-semibold rounded-lg hover:bg-accent-light transition-all duration-300"
                        >
                          Learn More
                        </button>
                        <button
                          onClick={() => setSelectedCommittee(null)}
                          className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-900 dark:text-white font-semibold rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300"
                        >
                          Close
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransition>
  );
}
