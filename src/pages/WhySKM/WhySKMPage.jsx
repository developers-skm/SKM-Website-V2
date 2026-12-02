import React from 'react';
import { motion } from 'framer-motion';
import PageWrapper from '../../components/PageWrapper/PageWrapper';
import certifications from '../../data/certifications';
import whySkmBg from '../../assets/images/why-skm-bg.webp';
import { containerVariants, itemVariants } from '../../utils/animationVariants';

const qualityCards = [
  { title: 'Food Safety & Quality Policy', description: 'Built on HACCP, ISO 22000, and BRCGS global standards - preventing contamination at every stage.', page: 'policy' },
  { title: 'Quality Assurance & Laboratory', description: 'NABL-accredited lab testing every batch for physicochemical, residue and microbiological safety.', page: 'quality_food_safety_traceability' },
  { title: 'Quality Management System', description: 'ISO 22000, BRCGS, HACCP, 5S and TQM frameworks covering raw material to dispatch.', page: 'quality_management_system' },
];

const infraCards = [
  { title: 'Egg Processing Facility', stat: '2M', statLabel: 'Eggs Processed Daily', description: 'European Union (EU) Compliance facility, approved under Indian Export of Egg Products Rules 1997.', page: 'egg_processing_plant' },
  { title: 'Poultry Farm', stat: '2.4M', statLabel: 'Layers Housed', description: 'ISO 22000 certified integrated farms with environmentally controlled sheds and full biosecurity.', page: 'poultry_farm' },
  { title: 'Feed Mill', stat: 'Residue compliance', statLabel: 'Residue verified ingredients', description: 'In-house feed mill screening every ingredient for mycotoxins, pesticides, and antibiotics.', page: 'feed_mill' },
  { title: 'Laboratory', stat: 'Since 2006', statLabel: 'NABL Accredited', description: 'GC - ECD /FID, HPLC, and LC MS/MS testing platforms for raw material, water and finished products.', page: 'quality_food_safety_traceability' },
];

export default function WhySKMPage({ onPageChange }) {
  return (
    <PageWrapper
      seo={{
        title: 'Why SKM | Certifications, Quality & Infrastructure',
        description: 'SKM Egg Products is BRCGS, ISO 22000, Halal & Kosher certified, EU/USDA approved, and operates a fully integrated egg processing facility. Explore our certifications, quality systems, and infrastructure.',
        keywords: 'egg powder certifications, BRCGS egg products, ISO 22000 egg powder, EU approved egg exporter, halal egg powder, kosher egg powder, egg processing facility India, NABL accredited egg lab',
        canonical: 'https://www.skmegg.com/why_skm',
      }}
      onPageChange={onPageChange}
    >
      <div className="relative isolate w-full flex flex-col bg-page overflow-hidden">
        {/* Full-page backdrop: the farm → plant → lab → product → export
            image runs behind the whole page, washed with the page colour so
            the page stays light (dark sections are footer-only) and text
            keeps its contrast. */}
        <img
          src={whySkmBg}
          alt=""
          aria-hidden="true"
          decoding="async"
          className="pointer-events-none select-none absolute inset-0 -z-10 w-full h-full object-cover object-top"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-page/80 via-page/88 to-page/80" />

        {/* Hero */}
        <div className="w-full pt-[100px] sm:pt-[110px] lg:pt-[120px] pb-[60px] lg:pb-[80px] text-center px-4">
          <div className="mx-auto max-w-[720px] flex flex-col items-center gap-4">
            <span className="section-label justify-center">The Rational Case</span>
            <h1 className="font-heading font-bold text-[36px] sm:text-[48px] lg:text-[54px] text-heading leading-[1.1] tracking-tight m-0">
              Why SKM
            </h1>
            <p className="font-body text-[15px] sm:text-[16px] text-surface-500 leading-[28px] m-0">
              Everything a procurement team needs to verify before trusting an overseas supplier - certifications, lab capability, and the infrastructure behind every batch.
            </p>
          </div>
        </div>

        {/* Certifications */}
        <div className="w-full py-[50px] lg:py-[70px]">
          <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="mx-auto max-w-[1440px] w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-8"
          >
            <div className="flex items-end justify-between gap-4 flex-wrap">
              <div className="flex flex-col gap-1">
                <span className="font-body text-[12px] font-medium uppercase tracking-widest text-brand-600">8 Active Certifications</span>
                <h2 className="font-heading font-bold text-[30px] sm:text-[44px] lg:text-[50px] leading-[1.1] lg:leading-[1.05] text-heading m-0 tracking-tight">Certifications</h2>
              </div>
              <button
                onClick={() => onPageChange('certifications')}
                className="font-body font-semibold text-[12px] uppercase tracking-wide text-brand-600 hover:text-brand-700 bg-transparent border-none p-0 cursor-pointer"
              >
                Full Details →
              </button>
            </div>
            {/* Right-to-left marquee: the set is rendered twice and the track
                shifts -50%, so the loop is seamless. Each item carries its own
                right padding (not flex gap) so both halves are exactly equal. */}
            <motion.div
              variants={itemVariants}
              className="marquee-viewport overflow-hidden py-2 [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)]"
            >
              <div className="marquee-loop" style={{ animationDuration: '32s' }}>
                {[...certifications, ...certifications].map((cert, i) => {
                  const isClone = i >= certifications.length;
                  return (
                    <div key={`${cert.name}-${i}`} className="shrink-0 pr-4 sm:pr-6" aria-hidden={isClone || undefined}>
                      <div
                        title={cert.name}
                        className="flex items-center justify-center w-28 h-28 sm:w-36 sm:h-36 lg:w-40 lg:h-40 rounded-[14px] border border-[#eee] bg-surface-50 p-4 sm:p-5 transition-transform duration-300 hover:scale-105"
                      >
                        <img src={cert.logo} alt={isClone ? '' : cert.name} loading="lazy" className="w-full h-full object-contain" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </motion.section>
        </div>

        {/* Quality & Food Safety */}
        <div className="w-full py-[50px] lg:py-[70px]">
          <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="mx-auto max-w-[1440px] w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-8"
          >
            <h2 className="font-heading font-bold text-[30px] sm:text-[44px] lg:text-[50px] leading-[1.1] lg:leading-[1.05] text-heading m-0 tracking-tight">Quality & Food Safety</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {qualityCards.map((card) => (
                <motion.button
                  key={card.page}
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  onClick={() => onPageChange(card.page)}
                  className="flex flex-col items-start gap-2 text-left p-6 bg-white border border-[#eee] rounded-[14px] shadow-[5px_3px_40px_rgba(0,72,88,0.06)] hover:shadow-[5px_3px_40px_rgba(0,72,88,0.14)] hover:border-brand-600/30 transition-all duration-300 cursor-pointer focus:outline-none"
                >
                  <h3 className="font-heading font-bold text-[16px] text-heading m-0">{card.title}</h3>
                  <p className="font-body text-[13.5px] text-surface-500 leading-[22px] m-0">{card.description}</p>
                </motion.button>
              ))}
            </div>
          </motion.section>
        </div>

        {/* Infrastructure */}
        <div className="w-full py-[50px] lg:py-[70px]">
          <motion.section
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            className="mx-auto max-w-[1440px] w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-8"
          >
            <h2 className="font-heading font-bold text-[30px] sm:text-[44px] lg:text-[50px] leading-[1.1] lg:leading-[1.05] text-heading m-0 tracking-tight">Infrastructure</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {infraCards.map((card) => (
                <motion.button
                  key={card.page}
                  variants={itemVariants}
                  whileHover={{ y: -4 }}
                  onClick={() => onPageChange(card.page)}
                  className="flex flex-col items-start gap-3 text-left p-6 bg-white border border-[#eee] rounded-[14px] shadow-[5px_3px_40px_rgba(0,72,88,0.06)] hover:shadow-[5px_3px_40px_rgba(0,72,88,0.14)] hover:border-brand-600/30 transition-all duration-300 cursor-pointer focus:outline-none"
                >
                  <div className="flex flex-col">
                    <span className="font-heading font-bold text-[24px] text-brand-600 leading-none">{card.stat}</span>
                    <span className="font-body text-[10.5px] font-medium uppercase tracking-wide text-surface-400 mt-1">{card.statLabel}</span>
                  </div>
                  <h3 className="font-heading font-bold text-[15px] text-heading m-0">{card.title}</h3>
                  <p className="font-body text-[13px] text-surface-500 leading-[20px] m-0">{card.description}</p>
                </motion.button>
              ))}
            </div>
          </motion.section>
        </div>

        {/* Traceability cross-link */}
        <div className="w-full py-[50px] lg:py-[70px]">
          <div className="mx-auto max-w-[900px] w-full px-4 sm:px-6 lg:px-8 flex flex-col items-center text-center gap-5">
            <h2 className="font-heading font-bold text-[30px] sm:text-[44px] lg:text-[50px] leading-[1.1] lg:leading-[1.05] text-heading m-0 tracking-tight">
              Want the Full Farm-to-Product Story?
            </h2>
            <p className="font-body text-[14px] text-surface-500 leading-[24px] m-0 max-w-lg">
              See the six-stage journey behind every batch, or go straight to the technical traceability framework if you're documenting for an audit.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <button
                onClick={() => onPageChange('traceability')}
                className="inline-flex items-center gap-2.5 bg-brand-600 hover:bg-[#a80000] text-white font-heading font-bold text-[13px] uppercase tracking-[0.05em] leading-none px-7 py-[15px] rounded-[200px] transition-all duration-300 shadow-[0_4px_20px_rgba(228,10,24,0.25)] hover:shadow-[0_6px_28px_rgba(228,10,24,0.4)] cursor-pointer"
              >
                See Our Journey
              </button>
              <button
                onClick={() => onPageChange('traceability')}
                className="inline-flex items-center gap-2.5 bg-transparent hover:bg-brand-600/6 text-surface-900 border border-surface-250 font-heading font-bold text-[13px] uppercase tracking-[0.05em] leading-none px-7 py-[15px] rounded-[200px] transition-all duration-300 cursor-pointer"
              >
                Technical Traceability Docs
              </button>
            </div>
          </div>
        </div>

        {/* Closing CTA */}
        <div className="w-full py-[60px] lg:py-[80px] text-center px-4">
          <div className="mx-auto max-w-[600px] flex flex-col items-center gap-5">
            <h2 className="font-heading font-bold text-[30px] sm:text-[44px] lg:text-[50px] leading-[1.1] lg:leading-[1.05] text-heading m-0 tracking-tight">
              Ready to Talk Formulation?
            </h2>
            <button
              onClick={() => onPageChange('get-quote')}
              className="inline-flex items-center gap-2.5 bg-brand-600 hover:bg-[#a80000] text-white font-heading font-bold text-[13px] uppercase tracking-[0.05em] leading-none px-7 py-[15px] rounded-[200px] transition-all duration-300 shadow-[0_4px_20px_rgba(228,10,24,0.25)] hover:shadow-[0_6px_28px_rgba(228,10,24,0.4)] cursor-pointer"
            >
              Request A Quotation
            </button>
          </div>
        </div>

      </div>
    </PageWrapper>
  );
}
