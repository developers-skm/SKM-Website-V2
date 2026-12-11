import { useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import PageWrapper from '../../components/PageWrapper/PageWrapper';
import InternalLink from '../../components/common/InternalLink';
import ScrollFrameSequence from '../../components/common/ScrollFrameSequence';
import { getBrochureUrl } from '../../data/brochureUrl';
import { EASE_PREMIUM, DURATION, fadeUp } from '../../utils/motionTokens';

const CompanyProfilePdf = getBrochureUrl('Company Profile - SKM Egg Products Export India Limited.pdf');
import FactoryImage from '../../assets/home/skm-factory.jpeg';
import CurvedDivider from '../../components/SectionContainer/CurvedDivider';
import accoladePic3 from '../../assets/ACCOLADES/Picture3.png';
import accoladePic4 from '../../assets/ACCOLADES/Picture4.png';
import accoladePic6 from '../../assets/ACCOLADES/Picture6.png';
import accoladePic8 from '../../assets/ACCOLADES/Picture8.png';
import goldTrophies from '../../assets/home/golden-trophies.png';

// Section 2 - Company overview. Real content verbatim/derived from
// src/pages/AboutUs/sections/OurCompany.jsx (also used on the standalone
// Our Company page): founded 1997, Asia's largest integrated egg
// processing facility, 2M eggs/day, 7,500 MT egg powder annually, ISO
// 22000 certified poultry & feed mill (EU compartmentalization). "View
// Manufacturing Capabilities" routes to the real Manufacturing and Supply
// hub page.
const OVERVIEW_STATS = [
  { value: '2 Million', label: 'Eggs processed per day' },
  { value: '7,500 MT', label: 'Egg powder annually' },
  { value: 'ISO 22000', label: 'Certified poultry & processing facility' },
];

function CompanyOverviewSection({ onPageChange }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full py-[60px] lg:py-[85px] bg-white">
      <div className="mx-auto max-w-[1440px] w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={{ hidden: {}, visible: { transition: { delayChildren: reduceMotion ? 0 : 0.1, staggerChildren: reduceMotion ? 0 : 0.15 } } }}
            className="flex-1 relative w-full"
          >
            <motion.div
              variants={{ hidden: { opacity: 0, y: 32 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration: reduceMotion ? 0.01 : 0.9, ease: EASE_PREMIUM }}
              className="relative rounded-[24px] overflow-hidden aspect-[16/10] shadow-[0_12px_36px_rgba(0,0,0,0.08)] border border-surface-200/60 group"
            >
              <motion.img
                src={FactoryImage}
                alt="SKM Eggs Factory Facility"
                className="w-full h-full object-cover select-none transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                width={1800}
                height={1199}
                loading="eager"
                decoding="async"
                variants={{ hidden: { scale: reduceMotion ? 1 : 1.25 }, visible: { scale: 1 } }}
                transition={{ duration: reduceMotion ? 0.01 : 1.4, ease: EASE_PREMIUM }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent pointer-events-none" />

              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                <motion.div
                  variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
                  transition={{ duration: reduceMotion ? 0.01 : 0.6, ease: EASE_PREMIUM }}
                  className="flex flex-col gap-1"
                >
                  <span className="inline-flex items-center gap-2 font-body text-[11px] font-bold uppercase tracking-[0.1em] text-brand-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-500" aria-hidden="true" />
                    Integrated Feed & Farm Facility
                  </span>
                  <p className="font-body text-[13px] sm:text-[14px] font-medium text-white/90 m-0">
                    Erode, Tamil Nadu, India • Est. 1997
                  </p>
                </motion.div>

                <motion.span
                  variants={{ hidden: { opacity: 0, y: 14 }, visible: { opacity: 1, y: 0 } }}
                  transition={{ duration: reduceMotion ? 0.01 : 0.6, ease: EASE_PREMIUM }}
                  className="hidden sm:inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-md border border-white/25 font-body text-[12px] font-semibold text-white flex-shrink-0"
                >
                  2M Eggs Processed Daily
                </motion.span>
              </div>
            </motion.div>
          </motion.div>

          <motion.div {...fadeUp(reduceMotion, { distance: 20, delay: 0.1 })} className="flex-1 flex flex-col gap-5">
            <span className="section-label">Company Overview</span>
            <h2 className="font-heading font-bold text-[30px] sm:text-[44px] lg:text-[50px] leading-[1.1] lg:leading-[1.05] text-heading tracking-tight m-0">
              Who We Are
            </h2>
            <p className="font-body text-[15px] text-surface-600 leading-[1.7] m-0">
              Established in 1997, SKM Egg Products began its journey with a clear commitment to excellence in egg processing. Today, we operate as one of Asia's largest integrated egg processing facilities, combining advanced production technology with internationally aligned quality systems.
            </p>
            <p className="font-body text-[15px] text-surface-600 leading-[1.7] m-0">
              Supported by fully integrated back-end farms, our operations process up to 2 million eggs per day, producing approximately 7,500 metric tonnes of egg powder annually - serving food manufacturers across bakery, mayonnaise, meat & fish, and noodles & pasta industries.
            </p>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {OVERVIEW_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              {...fadeUp(reduceMotion, { distance: 14, duration: DURATION.cardHover, delay: i * 0.08 })}
              className="relative p-5 bg-[#fdfbf7] border border-[#eee] rounded-[10px] flex flex-col gap-1.5"
            >
              <span className="relative font-heading font-bold text-[22px] text-brand-600 leading-none">{stat.value}</span>
              <span className="relative font-body text-[13px] text-surface-500">{stat.label}</span>
            </motion.div>
          ))}
        </div>

        <InternalLink
          route="manufacturing_and_supply"
          onPageChange={onPageChange}
          className="self-start inline-flex items-center gap-2.5 min-h-[46px] px-7 py-3 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-heading font-bold text-[13px] uppercase tracking-[0.04em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
        >
          View Manufacturing Capabilities
        </InternalLink>
      </div>
    </div>
  );
}

// About SKM - new consolidated page. Replaces the 8-item "About SKM" nav
// dropdown (Our Company, Vision & Mission, Core Ideology, Brand Identity,
// CEO's Message, Accolades, Events, Coffee Table Books) with a single page
// telling the whole company story in one place, per the brief: buyers
// shouldn't have to visit 7+ separate pages to understand the company. All
// 8 individual pages stay live at their existing URLs for SEO/direct
// linking (same precedent as the SKM Japan/Europe/Russia branch
// consolidation) - just no longer reachable via the main nav dropdown.
//
// Section 1 - Company hero. "Download Company Profile" downloads the real
// Company Profile PDF (src/assets/Brouchers/Company Profile - SKM Egg
// Products Export India Limited.pdf, the same file used on the Resources
// page). "Explore Our Products" routes to the real Products hub.

// Section 3 - Company journey. Static "Excellence Journey" picture: a winding
// path runs from the first trophy (2001, top) down to the latest. Order, wording and
// layout follow the Excellence Journey graphic supplied by SKM.
const JOURNEY_MILESTONES = [
  { title: 'Silver Trophy - 2001', by: 'Bestowed by APEDA [Govt. of India]', color: '#E40A18' },
  { title: 'Best Export Performance Awards 2005-06', by: 'Bestowed by MEPZ (Madras Export Processing Zone)', color: '#E40A18' },
  { title: 'State Safety Award - 2007', by: 'Bestowed by Government of Tamil Nadu', color: '#E40A18' },
  { title: 'Manufacturing Excellence Silver 2006 & Gold 2007 & 08', by: 'Bestowed by Frost & Sullivan', color: '#E40A18' },
  { title: 'Shri SKM Maeilanandhan receiving Padma Shree', by: 'Bestowed by Honourable President of India, Shri Pranab Mukherjee', color: '#E40A18', image: accoladePic8 },
  { title: 'Export Excellence Award - 2012 & 13', by: 'Bestowed at MEPZ by Special Economic Zone - Chennai', color: '#E40A18', image: accoladePic6 },
  { title: 'Golden Trophy 2011-2012 and 2012-2013', by: '"APEDA" Ministry of Commerce, Government of India', color: '#E40A18', image: accoladePic4 },
  { title: 'Hidden Gem Award 2014-15', by: 'Bestowed by TiECON at Chennai', color: '#E40A18' },
  { title: '5 S Platinum Award 2015-16 & 2016-17', by: 'Bestowed by ABK AOTS - Tamil Nadu', color: '#E40A18', image: accoladePic3 },
  { title: 'CII Award 2016-17 on Food Safety', by: 'Bestowed by CII', color: '#E40A18' },
  { title: 'Mondelez Quality and Food Safety Culture Awards 2021-2022', by: 'Bestowed by Mondelez', color: '#E40A18' },
  { title: 'National Client of the Year 2022', by: 'Bestowed by LMI Carpe Diem', color: '#E40A18' },
  { title: 'Shri SKM Maeilanandhan receiving Padma Bhushan - 2026', by: 'Bestowed by Honourable President of India, Smt. Droupadi Murmu', color: '#E40A18', image: '/gallery/award-padma-bhushan-2026.jpg' },
]
  // `n` = the milestone's slot in the (oldest-first) trophy sprite sheet.
  .map((m, n) => ({ ...m, n }));

// Golden cut-out of milestone i's own trophy (see GOLD_BOXES), scaled to `height`.
function Trophy({ i, height = 100 }) {
  const { w, h } = goldBox(i);
  return <div aria-hidden="true" style={{ height, aspectRatio: `${w} / ${h}`, ...goldTrophyStyle(i) }} />;
}

function CompanyJourneySection({ onPageChange }) {
  return (
    <>
      <div className="hidden lg:block">
        <DesktopJourneyPicture onPageChange={onPageChange} />
      </div>
      <div className="lg:hidden">
        <MobileJourneyTimeline onPageChange={onPageChange} />
      </div>
    </>
  );
}

// Golden trophy collection (cut-out of "Golden Gallery of Distinctive Trophies",
// transparent background). Boxes are each trophy's [x0, y0, x1, y1] in source
// px, in the same order as JOURNEY_MILESTONES.
const GOLD_SRC = { w: 2048, h: 768 };
const GOLD_BOXES = [
  [9, 305, 190, 534],
  [209, 241, 305, 535],
  [330, 340, 459, 534],
  [475, 269, 616, 534],
  [627, 308, 746, 534],
  [750, 271, 929, 535],
  [933, 271, 1114, 536],
  [1141, 303, 1247, 535],
  [1285, 226, 1385, 535],
  [1410, 298, 1555, 536],
  [1583, 296, 1694, 539],
  [1732, 218, 1847, 537],
  [1868, 134, 2035, 537],
];
const goldBox = (i) => {
  const [a, b, c, d] = GOLD_BOXES[i];
  const x0 = a - 4;
  const y0 = b - 6;
  return { x0, y0, w: c + 4 - x0, h: d + 10 - y0 };
};

// Background styling that shows only trophy i of the cut-out sheet inside a box
// whose aspect ratio is the trophy's own, so it can be any size.
const goldTrophyStyle = (i) => {
  const { x0, y0, w, h } = goldBox(i);
  return {
    backgroundImage: `url(${goldTrophies})`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: `${(GOLD_SRC.w / w) * 100}% ${(GOLD_SRC.h / h) * 100}%`,
    backgroundPosition: `${(x0 / (GOLD_SRC.w - w)) * 100}% ${(y0 / (GOLD_SRC.h - h)) * 100}%`,
    filter: 'drop-shadow(0 10px 14px rgba(120, 80, 0, 0.28))',
  };
};

// Desktop picture geometry. Both arrays are indexed oldest-first (m.n).
// JOURNEY_X is each marker's horizontal position (% of width), tracing the S.
const JOURNEY_X = [32, 40, 48, 55, 60, 52, 42, 36, 42, 50, 56, 62, 66];
const JOURNEY_TEXT_LEFT = new Set([0, 1, 2, 3, 7, 8, 9, 10, 11, 12]); // the rest sit right of the path
const JOURNEY_STEP = 96; // vertical gap between markers, px
const JOURNEY_TOP = 80; // room above the first marker for its trophy

function DesktopJourneyPicture({ onPageChange }) {
  const total = JOURNEY_MILESTONES.length;
  const height = JOURNEY_TOP + (total - 1) * JOURNEY_STEP + 80;
  const markerY = (n) => JOURNEY_TOP + n * JOURNEY_STEP;

  // The path is drawn in a 100-wide box and stretched to the picture's width.
  const pathD = JOURNEY_X.reduce((d, x, n) => {
    if (n === 0) return `M${x} ${markerY(0)}`;
    const prev = JOURNEY_X[n - 1];
    const prevSlope = n > 1 ? (x - JOURNEY_X[n - 2]) / 2 : x - prev;
    const slope = n < total - 1 ? (JOURNEY_X[n + 1] - prev) / 2 : x - prev;
    return `${d} C${prev + prevSlope / 3} ${markerY(n - 1) + JOURNEY_STEP / 3} ${x - slope / 3} ${markerY(n) - JOURNEY_STEP / 3} ${x} ${markerY(n)}`;
  }, '');

  return (
    <section className="relative w-full bg-page py-[60px]">
      <div className="mx-auto max-w-[1440px] w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
        <div className="flex items-end gap-8">
          <div className="flex flex-col gap-2">
            <span className="section-label">Our History</span>
            <h2 className="font-heading font-bold text-[50px] leading-[1.05] text-heading tracking-tight m-0">
              Company Journey
            </h2>
          </div>
          <InternalLink
            route="accolades"
            onPageChange={onPageChange}
            className="inline-flex items-center gap-2.5 min-h-[42px] px-6 py-2.5 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-heading font-bold text-[12.5px] uppercase tracking-[0.04em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 flex-shrink-0"
          >
            Explore Our History
          </InternalLink>
        </div>

        <div className="relative w-full" style={{ height }}>
          <svg
            className="absolute inset-0 w-full h-full"
            viewBox={`0 0 100 ${height}`}
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path d={pathD} fill="none" stroke="#a8a8a8" strokeWidth="2" strokeDasharray="8 8" vectorEffect="non-scaling-stroke" />
          </svg>

          <ol className="list-none m-0 p-0">
            {JOURNEY_MILESTONES.map((m) => {
              const x = JOURNEY_X[m.n];
              const y = markerY(m.n);
              const textLeft = JOURNEY_TEXT_LEFT.has(m.n);
              return (
                <li key={m.title}>
                  <div className="absolute flex flex-col items-center -translate-x-1/2" style={{ left: `${x}%`, top: y - 75 }}>
                    <Trophy i={m.n} height={62} />
                    <span className="block w-[18px] h-[18px] rounded-full bg-white mt-1" style={{ border: `3px solid ${m.color}` }} />
                  </div>
                  <div
                    className={`absolute ${textLeft ? 'text-right' : 'text-left'}`}
                    style={{
                      top: y - 12,
                      width: `min(380px, calc(${textLeft ? x : 100 - x}% - 24px))`,
                      ...(textLeft ? { right: `calc(${100 - x}% + 22px)` } : { left: `calc(${x}% + 22px)` }),
                    }}
                  >
                    <h3 className="font-heading font-bold text-[16px] leading-[1.25] m-0" style={{ color: m.color }}>
                      {m.title}
                    </h3>
                    <div className="font-body text-[13.5px] text-surface-600 leading-[1.4] mt-0.5">{m.by}</div>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}


// Mobile / tablet (< lg) - the same journey as a plain static stacked list,
// since the winding picture needs more width than a phone has.
function MobileJourneyTimeline({ onPageChange }) {
  return (
    <section className="relative w-full bg-page py-[52px]">
      <div className="mx-auto max-w-[720px] w-full px-4 sm:px-6 flex flex-col gap-8">
        <div className="flex flex-col gap-3">
          <span className="section-label">Our History</span>
          <h2 className="font-heading font-bold text-[30px] sm:text-[44px] lg:text-[50px] leading-[1.1] lg:leading-[1.05] text-heading tracking-tight m-0">
            Company Journey
          </h2>
          <p className="font-body text-[14px] sm:text-[15px] text-surface-500 leading-[1.6] m-0">
            SKM's history from founding in 1997 through two decades of honours.
          </p>
          <InternalLink
            route="accolades"
            onPageChange={onPageChange}
            className="self-start inline-flex items-center gap-2.5 min-h-[42px] px-6 py-2.5 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-heading font-bold text-[12.5px] uppercase tracking-[0.04em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 mt-1"
          >
            Explore Our History
          </InternalLink>
        </div>

        <div className="relative flex flex-col">
          <div className="absolute left-[20px] top-2 bottom-2 w-[2px] bg-surface-200" aria-hidden="true" />

          {JOURNEY_MILESTONES.map((m) => (
            <div key={m.title} className="relative flex gap-5 pb-8 last:pb-0">
              <span className="relative z-10 flex-shrink-0 w-[42px] h-[42px] rounded-full flex items-center justify-center bg-white border-2" style={{ borderColor: m.color }}>
                <Trophy i={m.n} height={28} />
              </span>

              <div className="flex flex-col gap-1.5 pt-1.5">
                <h3 className="font-heading font-bold text-[17px] leading-[1.25] m-0" style={{ color: m.color }}>
                  {m.title}
                </h3>
                <p className="font-body text-[14px] text-surface-500 leading-[1.6] m-0">
                  {m.by}
                </p>
                {m.image && (
                  <img
                    src={m.image}
                    alt={m.title}
                    loading="lazy"
                    className="mt-2 w-full max-w-[320px] rounded-xl object-cover border-4 border-white shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

// Section 4 - Leadership message. The CEO message is included directly on
// this page rather than as a separate main-nav item, per the brief. Quote
// and sign-off are verbatim from src/pages/AboutUs/sections/CeoMessage.jsx
// (also used on the standalone CEO's Message page). "Read Full Leadership
// Message" is included (real destination, the standalone page) rather than
// omitted, since the full real quote is already shown here in full - the
// button is a real cross-link, not a workaround for truncated content.
function LeadershipMessageSection({ onPageChange }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full py-[60px] lg:py-[85px] bg-white">
      <div className="mx-auto max-w-[1000px] w-full px-4 sm:px-6 lg:px-8 flex flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-3 text-center">
          <span className="section-label justify-center">Leadership Message</span>
          <h2 className="font-heading font-bold text-[30px] sm:text-[44px] lg:text-[50px] leading-[1.1] lg:leading-[1.05] text-heading tracking-tight m-0">
            A Message from Our CMD
          </h2>
        </div>

        <motion.div
          {...fadeUp(reduceMotion, { distance: 16, duration: DURATION.sectionEntrance })}
          className="w-full bg-[#fdfbf7] border border-[#eee] rounded-[20px] p-8 sm:p-12 flex flex-col items-center gap-7"
        >
          <div className="w-full relative border-l-4 border-brand-600 pl-7 py-2">
            <motion.span
              aria-hidden="true"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 0.25 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: reduceMotion ? 0.01 : 0.6, ease: EASE_PREMIUM }}
              className="absolute -left-1 -top-2 font-heading font-black text-[48px] leading-none select-none text-brand-600"
            >
              "
            </motion.span>
            <p className="font-body text-[16px] sm:text-[18px] font-medium leading-[1.7] text-surface-700 m-0 italic">
              "SKM EGG Products is a finest example of how a strong value system and drive for excellence can keep you ahead in a competitive environment. Thinking out of the shell was a mantra we adopted consciously not just to give ourselves the edge but also to keep pushing ourselves to innovate. Today, we are one of the Asia's biggest egg processing facility, the future looks both exciting and promising to us."
            </p>
          </div>
          <div className="w-14 h-[3px] rounded-full bg-brand-600" />
          <div className="flex flex-col items-center gap-1 text-center">
            <h4 className="font-heading text-[17px] font-bold text-heading m-0">Mr. SKM Shree Shivkumar</h4>
            <p className="font-body text-[12px] font-bold text-brand-600 m-0 uppercase tracking-widest">Chairman & Managing Director</p>
          </div>
        </motion.div>

        <InternalLink
          route="ceo_message"
          onPageChange={onPageChange}
          className="inline-flex items-center gap-2.5 min-h-[46px] px-7 py-3 rounded-full border border-brand-600 text-brand-600 hover:bg-brand-600/6 font-heading font-bold text-[13px] uppercase tracking-[0.04em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
        >
          Read Full Leadership Message
        </InternalLink>
      </div>
    </div>
  );
}

// Section 5 - Vision, mission and values. Presented as concise principles
// (short lines/tags), not the long separate cards used on the standalone
// Vision & Mission / Core Ideology pages. Vision quote, mission items, and
// core values are all real and verbatim from
// src/pages/AboutUs/sections/VisionMission.jsx and CoreIdeologyPage.jsx.
// No button, per the brief - a full corporate profile PDF is available,
// but its download button already exists in Section 1, so it isn't
// duplicated here.
const MISSION_ITEMS = ['Innovate and excel in what we do.', 'Maximize value for stakeholders.', 'Sustain integrity and honesty.', 'Contribute to social needs.'];
const CORE_VALUES = [
  'Evaluate and establish benchmarks periodically',
  'Develop and improve products and processes',
  'Deliver at a competitive price',
  'Returns by way of dividend and wealth creation',
  'Compensate and motivate employees and partners',
  'Compliance to statutory regulations',
  'Support for social causes',
];

function VisionMissionValuesSection() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full py-[60px] lg:py-[85px]">
      <div className="mx-auto max-w-[1440px] w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <div className="flex flex-col gap-4 max-w-2xl">
          <span className="section-label">Purpose &amp; Direction</span>
          <h2 className="font-heading font-bold text-[30px] sm:text-[44px] lg:text-[50px] leading-[1.1] lg:leading-[1.05] text-heading tracking-tight m-0">
            Vision, Mission and Values
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            {...fadeUp(reduceMotion, { distance: 16, duration: DURATION.sectionEntrance })}
            className="relative flex flex-col gap-3 p-6 rounded-[18px] border border-[#eee] bg-[#fdfbf7] overflow-hidden"
          >
            <span aria-hidden="true" className="absolute top-0 left-6 right-6 h-[2px] bg-brand-600" />
            <span className="font-body text-[11px] font-bold uppercase tracking-widest text-brand-600">Vision</span>
            <p className="font-body text-[16px] font-medium leading-[1.6] text-surface-700 m-0 italic">
              "To be the leader in the sectors we operate with the responsibility of building a healthy society."
            </p>
          </motion.div>

          <motion.div
            {...fadeUp(reduceMotion, { distance: 16, duration: DURATION.sectionEntrance, delay: 0.06 })}
            className="relative flex flex-col gap-3 p-6 rounded-[18px] border border-[#eee] bg-[#fdfbf7] overflow-hidden"
          >
            <span aria-hidden="true" className="absolute top-0 left-6 right-6 h-[2px] bg-brand-600" />
            <span className="font-body text-[11px] font-bold uppercase tracking-widest text-brand-600">Mission</span>
            <ul className="flex flex-col gap-1.5 list-none m-0 p-0">
              {MISSION_ITEMS.map((item) => (
                <li key={item} className="font-body text-[13.5px] text-surface-600 leading-[1.5] pl-4 relative">
                  <span aria-hidden="true" className="absolute left-0 text-brand-600">•</span>
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            {...fadeUp(reduceMotion, { distance: 16, duration: DURATION.sectionEntrance, delay: 0.12 })}
            className="relative flex flex-col gap-3 p-6 rounded-[18px] border border-[#eee] bg-[#fdfbf7] overflow-hidden"
          >
            <span aria-hidden="true" className="absolute top-0 left-6 right-6 h-[2px] bg-brand-600" />
            <span className="font-body text-[11px] font-bold uppercase tracking-widest text-brand-600">Values</span>
            <div className="flex flex-wrap gap-1.5">
              {CORE_VALUES.map((value, i) => (
                <motion.span
                  key={value}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ duration: reduceMotion ? 0.01 : 0.3, ease: EASE_PREMIUM, delay: reduceMotion ? 0 : 0.12 + i * 0.06 }}
                  className="font-body text-[11.5px] font-medium text-surface-600 bg-white border border-surface-200/70 px-2.5 py-1 rounded-[6px]"
                >
                  {value}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

// Section 5 - Integrated business model. Connects feed, farm, plant,
// laboratory, and export operations using real facts already established
// this session (Feed Mill / Poultry Farm / Egg Processing Facility /
// Laboratory pages, and GlobalReachPage's real export/branch facts). "See
// How We Control the Supply Chain" routes to the real Manufacturing and
// Supply hub page.
const BUSINESS_MODEL_STAGES = [
  { label: 'Feed', fact: 'In-house feed mill screens every ingredient for mycotoxins, pesticides, and antibiotic residues before formulation.' },
  { label: 'Egg Production', fact: '2.4 million layers housed across ISO 22000 certified integrated farms, producing approximately 164 million eggs annually.' },
  { label: 'Egg Processing Facility', fact: 'European Union (EU) - Directive compliance processing facility handling up to 2 million eggs per day across dedicated yolk and albumen lines.' },
  { label: 'Branded selling', fact: 'Premium-quality eggs are precisely graded and individually printed with the company seal and Date of Packing (DoP) to ensure quality and traceability.' },
  // Real, verbatim-sourced facts from EggProcessingPlant.jsx / SustainabilityCommunityPage.jsx:
  // integrated biogas facility, 70-tonne poultry litter handling capacity,
  // nutrient-rich liquid fertilizer supplied to farmers at no cost.
  { label: 'Sustainable Energy', fact: 'Integrated biogas facility with 70-tonne poultry litter handling capacity, supplying nutrient-rich liquid fertilizer for farmers.' },
];

function IntegratedBusinessModelSection({ onPageChange }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full py-[60px] lg:py-[85px] bg-white">
      <div className="mx-auto max-w-[1440px] w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <div className="flex flex-col gap-4 max-w-2xl">
          <span className="section-label">One Supply Chain</span>
          <h2 className="font-heading font-bold text-[30px] sm:text-[44px] lg:text-[50px] leading-[1.1] lg:leading-[1.05] text-heading tracking-tight m-0">
            Integrated Operations 
          </h2>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute left-0 right-0 top-[19px] h-px bg-surface-300" aria-hidden="true" />
          <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
            {BUSINESS_MODEL_STAGES.map((stage, i) => {
              const delay = i * 0.12;
              return (
                <motion.div
                  key={stage.label}
                  initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: reduceMotion ? 0.01 : 0.4, delay: reduceMotion ? 0 : delay }}
                  className="flex flex-col gap-3"
                >
                  <span className="relative z-10 w-[38px] h-[38px] rounded-full bg-brand-600 text-white flex items-center justify-center font-heading font-bold text-[13px]">
                    {i + 1}
                  </span>
                  <div className="flex flex-col gap-2 p-6 rounded-[16px] border border-[#eee] bg-[#fdfbf7] flex-1">
                    <h3 className="font-heading font-bold text-[18px] text-heading m-0">{stage.label}</h3>
                    <p className="font-body text-[15px] text-surface-500 leading-[1.6] m-0">{stage.fact}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        <InternalLink
          route="manufacturing_and_supply"
          onPageChange={onPageChange}
          className="self-start inline-flex items-center gap-2.5 min-h-[46px] px-7 py-3 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-heading font-bold text-[13px] uppercase tracking-[0.04em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
        >
          See How We Control the Supply Chain
        </InternalLink>
      </div>
    </div>
  );
}

// Section 7 - Awards and recognitions. Selected major awards (Padma Shree,
// APEDA Golden Trophy, Export Excellence) show initially; the rest of the
// real award list (verbatim from AccoladesPage.jsx `otherAwards`) sits
// behind a real progressive-disclosure toggle, same pattern used elsewhere
// this session. "View All Awards" routes to the real Accolades page. Also
// cross-links "Coffee Table Books" here (its real content - "a premium
// visual archive showcasing our history" - fits this section), since that
// page is no longer reachable from the main nav dropdown.
const MAJOR_AWARDS = [
   { name: 'Padma Bhushan Award', desc: 'Shri SKM Maeilanandhan received the Padma Bhushan Award from the Honourable President of India, Droupadi Murmu.' },
  { name: 'Padma Shree Award', desc: 'Shri S. K. M. Maeilanandhan was honoured with the prestigious Padma Shri Award, presented by the then President of India, Shri Pranab Mukherjee, in 2013.' },
  { name: 'APEDA Golden Trophy', desc: '"Golden Trophy" awarded by APEDA, Ministry of Commerce, Government of India, for 2011–2012 and 2012–2013.' },
  { name: 'Export Excellence Award', desc: 'Awarded at MEPZ, Special Economic Zone – Chennai, 2013.' },
];

const OTHER_AWARDS = [
  'Manufacturing Excellence Silver Award in 2006 and Manufacturing Excellence Gold Award in 2007 & 2008 by Frost & Sullivan.',
  'State Safety Award for the year 2007 by Government of Tamil Nadu.',
  'Best Export Performance Awards in 100% EOU category by MEPZ (Madras Export Processing Zone) for the year 2005-06.',
  'APEDA Silver Trophy since 2001 onwards, recognizing SKM as a leading exporter from India.',
];

function AwardsRecognitionSection({ onPageChange }) {
  const [showAll, setShowAll] = useState(false);
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full py-[60px] lg:py-[85px] bg-white">
      <div className="mx-auto max-w-[1440px] w-full px-4 sm:px-6 lg:px-8 flex flex-col gap-10">
        <div className="flex flex-col gap-4 max-w-2xl">
          <span className="section-label">Awards and recognitions</span>
          <h2 className="font-heading font-bold text-[30px] sm:text-[44px] lg:text-[50px] leading-[1.1] lg:leading-[1.05] text-heading tracking-tight m-0">
            Awards and Recognitions
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {MAJOR_AWARDS.map((award, i) => (
            <motion.div
              key={award.name}
              {...fadeUp(reduceMotion, { distance: 16, duration: DURATION.cardHover, delay: i * 0.1 })}
              className="flex flex-col gap-3 p-6 rounded-[16px] border border-[#eee] bg-[#fdfbf7]"
            >
              <h3 className="font-heading font-bold text-[15px] text-heading m-0">{award.name}</h3>
              <p className="font-body text-[13px] text-surface-500 leading-[1.5] m-0">{award.desc}</p>
            </motion.div>
          ))}
        </div>

        <button
          type="button"
          aria-expanded={showAll}
          onClick={() => setShowAll((prev) => !prev)}
          className="self-start inline-flex items-center gap-2 font-body font-semibold text-[14px] text-brand-600 hover:text-brand-700 bg-transparent border-none p-0 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2 rounded-sm"
        >
          {showAll ? 'Show Fewer Awards' : 'Show More Awards'}
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={`transition-transform duration-200 ${showAll ? 'rotate-180' : ''}`} aria-hidden>
            <path d="M19 9l-7 7-7-7" />
          </svg>
        </button>

        <AnimatePresence initial={false}>
        {showAll && (
          <motion.ul
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: reduceMotion ? 0.01 : 0.4, ease: EASE_PREMIUM }}
            className="flex flex-col gap-4 list-none m-0 p-0 overflow-hidden"
          >
            {OTHER_AWARDS.map((award, i) => (
              <motion.li
                key={award}
                initial={{ opacity: 0, y: reduceMotion ? 0 : -6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: reduceMotion ? 0.01 : 0.3, ease: EASE_PREMIUM, delay: reduceMotion ? 0 : i * 0.06 }}
                className="flex items-start gap-3"
              >
                <span className="mt-[9px] flex-shrink-0 w-1.5 h-1.5 rounded-full bg-brand-600" />
                <p className="font-body text-[14px] text-surface-500 leading-[1.6] m-0">{award}</p>
              </motion.li>
            ))}
          </motion.ul>
        )}
        </AnimatePresence>

        <div className="flex flex-wrap items-center gap-4">
          <InternalLink
            route="accolades"
            onPageChange={onPageChange}
            className="inline-flex items-center gap-2.5 min-h-[46px] px-7 py-3 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-heading font-bold text-[13px] uppercase tracking-[0.04em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
          >
            View All Awards
          </InternalLink>
          <InternalLink
            route="coffee_table_books"
            onPageChange={onPageChange}
            className="inline-flex items-center gap-2 font-body font-semibold text-[14px] text-brand-600 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 rounded-sm"
          >
            See Our Coffee Table Books
          </InternalLink>
        </div>
      </div>
    </div>
  );
}

// Section 8 - Locations and global operations (closing section). "View
// Global Presence" routes to the real Global Reach page (export markets +
// regional offices). "Contact SKM" routes to the real Contact Us page.
function LocationsSection({ onPageChange }) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="w-full py-[60px] lg:py-[85px] text-center px-4">
      <motion.div
        {...fadeUp(reduceMotion, { distance: 18, duration: DURATION.sectionEntrance })}
        className="mx-auto max-w-[600px] flex flex-col items-center gap-5"
      >
        <span className="section-label justify-center">Global Operations</span>
        <h2 className="font-heading font-bold text-[30px] sm:text-[44px] lg:text-[50px] leading-[1.1] lg:leading-[1.05] text-heading m-0 tracking-tight">
          Exporting to 30+ Countries, with Regional Branches in Europe and Russia
        </h2>
        <div className="flex flex-col sm:flex-row items-center gap-4 mt-2">
          <InternalLink
            route="global_reach"
            onPageChange={onPageChange}
            className="inline-flex items-center gap-2.5 min-h-[46px] px-7 py-3 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-heading font-bold text-[13px] uppercase tracking-[0.04em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
          >
            View Global Presence
          </InternalLink>
          <InternalLink
            route="contact-us"
            onPageChange={onPageChange}
            className="inline-flex items-center gap-2.5 min-h-[46px] px-7 py-3 rounded-full border border-brand-600 text-brand-600 hover:bg-brand-600/6 font-heading font-bold text-[13px] uppercase tracking-[0.04em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
          >
            Contact SKM
          </InternalLink>
        </div>
      </motion.div>
    </div>
  );
}

export default function AboutSKMPage({ onPageChange }) {
  const reduceMotion = useReducedMotion();
  const heroScrubRef = useRef(null);

  return (
    <PageWrapper
      seo={{
        title: 'About SKM | Company Overview, History & Leadership',
        description: "SKM Egg Products - Asia's largest integrated egg processing facility since 1997. Company overview, history, leadership message, values, and global operations in one place.",
        keywords: 'SKM Egg Products company, about SKM, egg powder manufacturer history, SKM CEO, SKM vision mission, SKM Egg Products India',
        canonical: 'https://www.skmegg.com/about_skm',
        jsonLd: {
          "@context": "https://schema.org",
          "@type": "AboutPage",
          "name": "About SKM",
          "url": "https://www.skmegg.com/about_skm",
          "description": "Asia's largest integrated egg processing facility since 1997. Company overview, history, leadership message, values, and global operations in one place.",
          "mainEntity": {
            "@type": "Organization",
            "name": "SKM Egg Products",
            "foundingDate": "1997",
            "founder": { "@type": "Person", "name": "Mr. SKM Shree Shivkumar" },
            "url": "https://www.skmegg.com",
          },
        },
      }}
      onPageChange={onPageChange}
    >
      <div className="w-full flex flex-col bg-page">

        {/* Section 1 - Company hero. Background is a scroll-scrubbed frame
            sequence (200 UHD frames of the facility, public/about-skm-sequence),
            pinned via a sticky viewport inside a tall wrapper - same
            scroll-scrub pattern as the Home hero (Home/sections/Hero.jsx). */}
        <section ref={heroScrubRef} className="relative w-full h-[220vh]">
          <div className="sticky top-0 h-[560px] sm:h-[620px] lg:h-[680px] w-full overflow-hidden">
            <ScrollFrameSequence containerRef={heroScrubRef} basePath="/about-skm-sequence" frameCount={200} />

            {/* Left-weighted scrim - copy sits fully clear on the left,
                right/center stays open so the globe footage still reads */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'linear-gradient(90deg, rgba(6,8,14,0.92) 0%, rgba(6,8,14,0.8) 32%, rgba(6,8,14,0.35) 58%, rgba(6,8,14,0.05) 78%, rgba(6,8,14,0) 100%)' }}
            />
            <div
              className="absolute inset-0 sm:hidden pointer-events-none"
              style={{ background: 'linear-gradient(180deg, rgba(6,8,14,0.55) 0%, rgba(6,8,14,0.85) 100%)' }}
            />

            <div className="relative z-10 w-full h-full mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-16 flex items-center text-left">
              <motion.div
                initial="hidden"
                animate="visible"
                variants={{ hidden: {}, visible: { transition: { staggerChildren: reduceMotion ? 0 : 0.1 } } }}
                className="relative flex flex-col items-start gap-6 max-w-[640px]"
              >
                <motion.span
                  variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                  transition={{ duration: reduceMotion ? 0.01 : 0.45, ease: EASE_PREMIUM }}
                  className="section-label"
                >
                  About SKM
                </motion.span>
                <motion.h1
                  variants={{ hidden: { opacity: 0, y: reduceMotion ? 0 : 20 }, visible: { opacity: 1, y: 0 } }}
                  transition={{ duration: reduceMotion ? 0.01 : 0.55, ease: EASE_PREMIUM }}
                  className="font-heading font-bold text-[34px] sm:text-[44px] lg:text-[52px] text-white leading-[1.12] tracking-tight m-0"
                >
                  Asia's Largest Integrated Egg Processing Facility.
                </motion.h1>
                <motion.p
                  variants={{ hidden: { opacity: 0, y: reduceMotion ? 0 : 16 }, visible: { opacity: 1, y: 0 } }}
                  transition={{ duration: reduceMotion ? 0.01 : 0.5, ease: EASE_PREMIUM }}
                  className="font-body text-[16px] sm:text-[17px] text-white/85 leading-[1.7] m-0"
                >
                  Vision, mission, leadership, and values - everything a buyer needs to understand SKM, in one place.
                </motion.p>

                <motion.div
                  variants={{ hidden: { opacity: 0, y: reduceMotion ? 0 : 16 }, visible: { opacity: 1, y: 0 } }}
                  transition={{ duration: reduceMotion ? 0.01 : 0.5, ease: EASE_PREMIUM }}
                  className="flex flex-col sm:flex-row items-start gap-4 mt-3"
                >
                  <a
                    href={CompanyProfilePdf}
                    download
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[46px] px-7 py-3 rounded-full bg-brand-600 hover:bg-brand-700 text-white font-heading font-bold text-[13px] uppercase tracking-[0.04em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-600 focus-visible:ring-offset-2"
                  >
                    Download Company Profile
                  </a>

                  <InternalLink
                    route="products"
                    onPageChange={onPageChange}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 min-h-[46px] px-7 py-3 rounded-full border border-white/70 text-white hover:bg-white/10 font-heading font-bold text-[13px] uppercase tracking-[0.04em] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2"
                  >
                    Explore Our Products
                  </InternalLink>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Section 2 - Company overview */}
        <CompanyOverviewSection onPageChange={onPageChange} />

        <CurvedDivider bg="#fff" fill="#ececec" />
        {/* Section 3 - Company journey */}
        <CompanyJourneySection onPageChange={onPageChange} />

        <CurvedDivider bg="#ececec" fill="#fff" />
        {/* Section 4 - Leadership message */}
        <LeadershipMessageSection onPageChange={onPageChange} />

        <CurvedDivider bg="#fff" fill="#ececec" />
        {/* Section 5 - Vision, mission and values */}
        <VisionMissionValuesSection />

        <CurvedDivider bg="#ececec" fill="#fff" />
        {/* Section 6 - Integrated business model */}
        <IntegratedBusinessModelSection onPageChange={onPageChange} />

        <CurvedDivider bg="#fff" fill="#fff" />
        {/* Section 7 - Awards and recognitions */}
        <AwardsRecognitionSection onPageChange={onPageChange} />

        <CurvedDivider bg="#fff" fill="#ececec" />
        {/* Section 8 - Locations and global operations */}
        <LocationsSection onPageChange={onPageChange} />

      </div>
    </PageWrapper>
  );
}
