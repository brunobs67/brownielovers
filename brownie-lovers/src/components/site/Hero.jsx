import { useRef } from "react";
import { motion, useScroll, useTransform, useMotionValue, useSpring } from "framer-motion";
import { ArrowDownRight, Clock, Truck } from "lucide-react";
import { HERO_IMG } from "./data";
import { scrollToId } from "./scroll";
import { WhatsIcon } from "./Logo";

const EASE = [0.22, 1, 0.36, 1];
const LINES = [
  <>El rincón</>,
  <>favorito de los</>,
  <><em className="italic font-normal text-raspberry">amantes</em> del</>,
  <>chocolate<span className="text-raspberry">.</span></>,
];

const MaskLine = ({ children, i }) => (
  <span className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
    <motion.span
      className="block"
      initial={{ y: "110%", rotate: 3 }}
      animate={{ y: "0%", rotate: 0 }}
      transition={{ duration: 1.1, ease: EASE, delay: 0.35 + i * 0.12 }}
    >
      {children}
    </motion.span>
  </span>
);

const HeroPhoto = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 120, damping: 18 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 120, damping: 18 });
  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
  };
  const reset = () => { mx.set(0); my.set(0); };

  return (
    <div ref={ref} className="relative [perspective:1200px]" onMouseMove={onMove} onMouseLeave={reset}>
      <motion.div
        style={{ rotateX: rx, rotateY: ry }}
        initial={{ clipPath: "inset(100% 0% 0% 0% round 999px 999px 40px 40px)" }}
        animate={{ clipPath: "inset(0% 0% 0% 0% round 999px 999px 40px 40px)" }}
        transition={{ duration: 1.4, ease: EASE, delay: 0.5 }}
        className="relative aspect-[4/5] w-full overflow-hidden shadow-deep [transform-style:preserve-3d]"
        data-testid="hero-image"
      >
        <motion.img
          style={{ y, scale: 1.2 }}
          src={HERO_IMG}
          alt="Brownie artesanal con fresas frescas"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-choco/40 via-transparent to-transparent" />
      </motion.div>
      <motion.div
        initial={{ scale: 0, rotate: -40 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ duration: 0.9, ease: EASE, delay: 1.4 }}
        className="absolute -left-4 sm:-left-10 bottom-10 sm:bottom-16"
      >
        <div className="scallop grid place-items-center w-28 h-28 sm:w-36 sm:h-36 text-center animate-spin-slow">
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full">
            <defs><path id="circ" d="M50 50 m-36 0 a36 36 0 1 1 72 0 a36 36 0 1 1 -72 0" /></defs>
            <text className="fill-choco text-[9.5px] font-semibold tracking-[0.28em] uppercase">
              <textPath href="#circ">Hechos con amor · Hechos con amor ·</textPath>
            </text>
          </svg>
        </div>
        <div className="absolute inset-0 grid place-items-center pointer-events-none">
          <span className="font-display text-choco leading-none text-center">
            <span className="block text-[10px] font-sans font-bold uppercase tracking-widest text-raspberry-deep">desde</span>
            <span className="text-3xl sm:text-4xl font-semibold">8<span className="text-base">Bs</span></span>
          </span>
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: EASE, delay: 1.6 }}
        className="absolute -right-2 sm:-right-6 top-10 rounded-2xl bg-cream/95 backdrop-blur px-4 py-3 shadow-soft border border-blush"
      >
        <p className="font-script text-2xl text-raspberry-deep leading-none">¡recién horneados!</p>
      </motion.div>
    </div>
  );
};

export const Hero = () => (
  <section id="inicio" className="relative overflow-hidden pt-32 sm:pt-36 pb-20 lg:pb-28 grain" data-testid="hero-section">
    <div className="blob w-[520px] h-[520px] -top-40 -left-40 bg-blush" />
    <div className="blob w-[420px] h-[420px] top-1/3 right-[-120px] bg-rose" />
    <div className="relative mx-auto max-w-7xl px-5 sm:px-8 grid lg:grid-cols-12 gap-14 lg:gap-10 items-center">
      <div className="lg:col-span-7">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="eyebrow mb-6"
        >
          Repostería artesanal · Bolivia
        </motion.p>
        <h1 className="font-display font-medium text-choco tracking-tight leading-[0.95] text-[2.9rem] sm:text-6xl lg:text-[5.6rem]" data-testid="hero-title">
          {LINES.map((l, i) => <MaskLine key={i} i={i}>{l}</MaskLine>)}
        </h1>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-7 max-w-lg text-base md:text-lg text-choco-soft leading-relaxed"
        >
          Horneamos cada día con chocolate de verdad y fresas frescas, para que cada bocado llegue húmedo, tierno y recién hecho a tus manos.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.15 }}
          className="mt-9 flex flex-wrap items-center gap-3"
        >
          <motion.a
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            href="#catalogo"
            onClick={(e) => scrollToId(e, "catalogo")}
            data-testid="hero-cta-catalog"
            className="btn-raspberry group inline-flex items-center gap-3 rounded-full pl-7 pr-2 py-2 font-semibold"
          >
            Ver catálogo
            <span className="grid place-items-center w-10 h-10 rounded-full bg-cream text-raspberry-deep transition-transform duration-300 group-hover:rotate-[-45deg]">
              <ArrowDownRight className="w-5 h-5" />
            </span>
          </motion.a>
          <motion.a
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.96 }}
            href="#pedido"
            onClick={(e) => scrollToId(e, "pedido")}
            data-testid="hero-cta-order"
            className="inline-flex items-center gap-2 rounded-full border-2 border-choco/80 px-6 py-3.5 font-semibold text-choco hover:bg-choco hover:text-cream transition-colors duration-300"
          >
            <WhatsIcon className="w-4 h-4" /> Armar mi pedido
          </motion.a>
        </motion.div>
        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 1.35 }}
          className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-choco"
        >
          <li className="flex items-center gap-2"><Clock className="w-4 h-4 text-raspberry" /> Atención 24 horas</li>
          <li className="flex items-center gap-2"><Truck className="w-4 h-4 text-raspberry" /> Envíos a domicilio desde 3 pedidos</li>
        </motion.ul>
      </div>
      <div className="lg:col-span-5 px-6 sm:px-12 lg:px-0">
        <HeroPhoto />
      </div>
    </div>
  </section>
);
