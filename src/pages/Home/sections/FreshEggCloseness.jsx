import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import SafeImage from '../../../components/common/SafeImage';
import EmptyTrayImage from '../../../assets/1. HOME PAGE/FreshEggEmptyTray.webp';
import SingleEggImage from '../../../assets/1. HOME PAGE/FreshEggSingle.webp';

// "How close are we to fresh egg" - interactive egg tray.
//
// The tray is an empty-tray photo (1672x851, cropped from the 1672x941
// original: CROP_TOP px removed from the top). Each of the ten eggs is the
// same cut-out egg image placed in a cavity. A copy of the tray's front wall,
// clipped along the cavity rims, is layered over the resting eggs so they
// look nested in the cavities. Clicking an egg floats it up into the air
// above the tray (the tray area opens smoothly to make room) and its point
// appears beside it as plain floating text. Copy is supplied verbatim by
// the client.
const IMG_W = 1672;
const IMG_H = 851;
const CROP_TOP = 90;
const RATIO = IMG_H / IMG_W; // image height in units of its width
const BACK_W = 15.5; // egg widths as % of tray image width (back row a little larger so more of it shows)
const FRONT_W = 17.5;
const EGG_ASPECT = 1.2; // egg height / width - matches the eggs in the tray photo
// Resting eggs are slightly squashed to sit in the cavities; once lifted they
// return to the cut-out's natural egg proportions (942 / 700).
const EGG_NATURAL_STRETCH = (942 / 700) / 1.2;
const HOVER_CENTER_W = -0.075; // floating egg centre, in tray widths from the image top
const FLOAT_SCALE = 1.1;
const OPEN_PAD = '19%'; // headroom above the tray while an egg is floating
const IDLE_PAD = '1.5%';

const BACK_Y = ((285 - CROP_TOP) / IMG_H) * 100;
const FRONT_Y = ((483 - CROP_TOP) / IMG_H) * 100;
const withW = (list) => list.map((p) => ({ ...p, w: p.y === BACK_Y ? BACK_W : FRONT_W }));

// Front-wall overlay outline (px in the original 1672x941 tray image): dips
// at each cavity centre, rises over each ridge.
const RIM_PX = [
  [0, 640], [80, 560], [150, 598], [230, 603], [310, 598], [385, 540],
  [460, 598], [530, 603], [600, 598], [675, 540], [750, 598], [820, 603],
  [900, 598], [970, 540], [1050, 598], [1130, 603], [1210, 598], [1290, 540],
  [1360, 598], [1425, 603], [1500, 598], [1580, 560], [1672, 640],
  [1672, 941], [0, 941],
];
const FRONT_WALL_CLIP = `polygon(${RIM_PX.map(
  ([x, y]) => `${((x / IMG_W) * 100).toFixed(2)}% ${(((y - CROP_TOP) / IMG_H) * 100).toFixed(2)}%`
).join(', ')})`;

const POINTS = withW([
  { title: 'Nutritional Integrity', text: 'Retention of essential proteins, amino acids, vitamins and minerals.', x: 15.0, y: BACK_Y },
  { title: 'Functional Performance', text: 'Retention of foaming, whipping, emulsification, binding and coagulation properties.', x: 32.6, y: BACK_Y },
  { title: 'Sensory Characteristics', text: 'Retention of natural colour, taste and flavour.', x: 50.1, y: BACK_Y },
  { title: 'Protein Quality', text: 'Controlled thermal processing to minimise undesirable protein denaturation.', x: 67.9, y: BACK_Y },
  { title: 'Reconstitution Quality', text: 'High-quality egg powders that, when reconstituted, deliver performance comparable to fresh eggs for the intended application.', x: 84.9, y: BACK_Y },
  { title: 'Food Safety', text: 'Validated pasteurisation and controlled processing to minimise microbiological hazards.', x: 13.8, y: FRONT_Y },
  { title: 'Homogeneity and Uniformity', text: 'Consistent product composition, viscosity, colour and functional performance across batches.', x: 31.7, y: FRONT_Y },
  { title: 'Product Stability and Shelf Life', text: 'Controlled processing, spray drying, freezing and appropriate storage conditions to minimise quality deterioration, maintain product integrity and extend shelf life.', x: 49.0, y: FRONT_Y },
  { title: 'Operational Convenience', text: 'Ease of handling, accurate dosing, simplified formulation and reduced product wastage.', x: 67.6, y: FRONT_Y },
  { title: 'Supply Chain Efficiency', text: 'Improved storage, transportation, inventory management and year-round product availability.', x: 85.2, y: FRONT_Y },
]);

// translateY (in % of the egg's own height) that moves an egg from its
// cavity (centre at y% of the image height) to the floating spot.
function floatY(yPct, w) {
  const restW = (yPct / 100) * RATIO;
  return `${-50 + ((HOVER_CENTER_W - restW) / ((w / 100) * EGG_ASPECT)) * 100}%`;
}

function FloatingText({ point, reduceMotion, className = '', style }) {
  return (
    <motion.div
      key={point.title}
      initial={{ opacity: 0, y: reduceMotion ? 0 : 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0.01 : 0.45, delay: reduceMotion ? 0 : 0.25 }}
      style={style}
      className={className}
      role="status"
    >
      <motion.div
        animate={reduceMotion ? undefined : { y: [0, -8, 0] }}
        transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
      >
        <span className="block h-[3px] w-10 rounded-full bg-brand-600 mb-3" aria-hidden="true" />
        <h3 className="font-heading font-bold text-[20px] sm:text-[24px] lg:text-[28px] leading-[1.15] text-heading m-0">
          {point.title}
        </h3>
        <p className="mt-2 mb-0 text-[15px] lg:text-[17px] leading-relaxed text-[#555]">{point.text}</p>
      </motion.div>
    </motion.div>
  );
}

export default function FreshEggCloseness() {
  const reduceMotion = useReducedMotion();
  const [active, setActive] = useState(null);
  const stageRef = useRef(null);

  useEffect(() => {
    if (active === null) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setActive(null); };
    const onDown = (e) => {
      if (stageRef.current && !stageRef.current.contains(e.target)) setActive(null);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [active]);

  const point = active === null ? null : POINTS[active];
  const textOnRight = point ? point.x < 50 : true;
  const sideOffset = point ? (point.w * FLOAT_SCALE) / 2 + 3 : 0;
  const hoverTopPct = (HOVER_CENTER_W / RATIO) * 100; // floating egg centre, % of image height

  return (
    <section
      id="fresh-egg-closeness"
      className="w-full overflow-x-hidden bg-white border-t border-surface-200 py-14 lg:py-20"
    >
      <div className="mx-auto max-w-[1680px] w-full px-6 sm:px-10 lg:px-16 flex flex-col gap-4 lg:gap-6">
        <motion.div
          initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: reduceMotion ? 0.01 : 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-3"
        >
          <h2 className="font-heading font-bold text-[30px] sm:text-[44px] lg:text-[50px] leading-[1.1] lg:leading-[1.05] text-heading tracking-tight m-0">
            How close are we to fresh egg
          </h2>
          <p className="m-0 text-[15px] text-[#666]">Click on an egg to lift it out of the tray.</p>
        </motion.div>

        <div ref={stageRef} className="mx-auto w-full max-w-[1100px]">
          {/* Headroom above the tray opens while an egg is floating */}
          <motion.div
            className="relative w-full"
            initial={false}
            animate={{ paddingTop: point ? OPEN_PAD : IDLE_PAD }}
            transition={{ duration: reduceMotion ? 0.01 : 0.45, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="relative w-full">
              <SafeImage
                src={EmptyTrayImage}
                alt="Empty molded pulp egg tray"
                width={IMG_W}
                height={IMG_H}
                loading="lazy"
                className="block w-full h-auto select-none"
              />

              {/* Eggs */}
              {POINTS.map((p, i) => {
                const isActive = active === i;
                return (
                  <motion.button
                    key={p.title}
                    type="button"
                    onClick={() => setActive(isActive ? null : i)}
                    aria-label={`${p.title} - show details`}
                    aria-expanded={isActive}
                    style={{
                      left: `${p.x}%`,
                      top: `${p.y}%`,
                      width: `${p.w}%`,
                      aspectRatio: `1 / ${EGG_ASPECT}`,
                      zIndex: isActive ? 30 : p.y === BACK_Y ? 1 : 2,
                    }}
                    initial={false}
                    animate={{
                      x: '-50%',
                      y: isActive ? floatY(p.y, p.w) : '-50%',
                      scale: isActive ? FLOAT_SCALE : 1,
                    }}
                    transition={{
                      y: { type: 'spring', stiffness: 90, damping: 15 },
                      scale: { type: 'spring', stiffness: 120, damping: 16 },
                    }}
                    whileHover={isActive || reduceMotion ? undefined : { y: '-53%' }}
                    className="absolute block p-0 border-0 bg-transparent cursor-pointer focus-visible:outline-none"
                  >
                    {/* continuous gentle float + sway while lifted */}
                    <motion.span
                      className="relative block w-full h-full"
                      animate={
                        isActive
                          ? (reduceMotion
                              ? { y: 0, rotate: 0, scaleY: EGG_NATURAL_STRETCH }
                              : { y: [0, -12, 0], rotate: [-2, 2, -2], scaleY: EGG_NATURAL_STRETCH })
                          : { y: 0, rotate: 0, scaleY: 1 }
                      }
                      transition={isActive && !reduceMotion
                        ? {
                            y: { duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
                            rotate: { duration: 3.2, repeat: Infinity, ease: 'easeInOut', delay: 0.5 },
                            scaleY: { duration: 0.5, ease: 'easeOut' },
                          }
                        : { duration: 0.25 }}
                    >
                      <img
                        src={SingleEggImage}
                        alt=""
                        draggable="false"
                        className="block w-full h-full object-fill select-none"
                        style={{
                          filter: isActive
                            ? 'drop-shadow(0 26px 20px rgba(0,0,0,0.22))'
                            : 'drop-shadow(0 2px 3px rgba(0,0,0,0.12))',
                          transition: 'filter 0.3s',
                        }}
                      />
                      {/* ambient shading where the egg sinks into the cavity, fades when lifted */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
                        style={{
                          opacity: isActive ? 0 : 1,
                          background: [
                            'linear-gradient(to bottom, rgba(90,62,30,0) 40%, rgba(90,62,30,0.5) 100%)',
                            'linear-gradient(to right, rgba(60,40,20,0.16), rgba(60,40,20,0) 32%, rgba(60,40,20,0) 68%, rgba(60,40,20,0.2))',
                          ].join(', '),
                          WebkitMaskImage: `url(${SingleEggImage})`,
                          maskImage: `url(${SingleEggImage})`,
                          WebkitMaskSize: '100% 100%',
                          maskSize: '100% 100%',
                        }}
                      />
                    </motion.span>
                  </motion.button>
                );
              })}

              {/* Front wall of the tray, clipped along the cavity rims and
                  layered over resting eggs so they look nested */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{ zIndex: 10, filter: 'drop-shadow(0 -6px 7px rgba(55,35,10,0.45))', clipPath: 'inset(0 5.5% 28% 5.5%)' }}
              >
                <img
                  src={EmptyTrayImage}
                  alt=""
                  draggable="false"
                  className="block w-full h-full select-none"
                  style={{ clipPath: FRONT_WALL_CLIP }}
                />
              </div>

              {/* Desktop: floating text beside the floating egg */}
              {point && (
                <FloatingText
                  point={point}
                  reduceMotion={reduceMotion}
                  className="hidden md:block absolute z-40 w-[34%] -translate-y-1/2"
                  style={{
                    top: `${hoverTopPct}%`,
                    ...(textOnRight
                      ? { left: `${point.x + sideOffset}%` }
                      : { right: `${100 - point.x + sideOffset}%`, textAlign: 'right' }),
                  }}
                />
              )}
            </div>
          </motion.div>

          {/* Mobile: floating text below the tray */}
          <div className="md:hidden mt-5 min-h-[1px]" aria-live="polite">
            {point ? <FloatingText point={point} reduceMotion={reduceMotion} /> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
