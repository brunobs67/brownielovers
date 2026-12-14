import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Clock, Truck, Heart } from "lucide-react";
import { DRIP_IMG } from "./data";
import { Reveal } from "./Reveal";

const Card = ({ icon: Icon, title, text, className = "", dark, testId }) => (
  <div
    data-testid={testId}
    className={`h-full rounded-[2rem] p-7 sm:p-9 flex flex-col justify-between gap-10 transition-transform duration-500 hover:-translate-y-1.5 ${
      dark ? "bg-choco text-cream" : "bg-blush text-choco"
    } ${className}`}
  >
    <span className={`grid place-items-center w-12 h-12 rounded-full ${dark ? "bg-raspberry text-white" : "bg-cream text-raspberry-deep"}`}>
      <Icon className="w-5 h-5" />
    </span>
    <div>
      <h3 className="font-display text-3xl sm:text-4xl font-medium leading-tight">{title}</h3>
      <p className={`mt-3 text-sm sm:text-base leading-relaxed ${dark ? "text-cream/85" : "text-choco-soft"}`}>{text}</p>
    </div>
  </div>
);

export const Perks = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-12%", "12%"]);

  return (
    <section className="pb-24 sm:pb-32" data-testid="perks-section">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 grid grid-cols-1 md:grid-cols-3 md:auto-rows-[minmax(280px,auto)] gap-5 lg:gap-6">
        <Reveal className="md:col-span-2 md:row-span-1 min-h-[320px]">
          <div ref={ref} className="relative h-full min-h-[320px] overflow-hidden rounded-[2rem]">
            <motion.img style={{ y, scale: 1.25 }} src={DRIP_IMG} alt="Brownie con chocolate derretido y fresa" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-choco/85 via-choco/40 to-transparent" />
            <div className="relative h-full flex flex-col justify-end p-7 sm:p-10 max-w-md">
              <p className="font-script text-3xl text-rose">el secreto</p>
              <h3 className="font-display text-3xl sm:text-5xl text-cream font-medium leading-[1.05]">Chocolate que se derrite, amor que se nota.</h3>
            </div>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <Card testId="perk-24h" dark icon={Clock} title="24 horas" text="Atendemos tus antojos dulces a cualquier hora del día o de la noche." />
        </Reveal>
        <Reveal delay={0.05}>
          <Card testId="perk-amor" icon={Heart} title="Hechos con amor" text="Cada brownie se hornea de forma artesanal, en pequeñas tandas y con ingredientes frescos." />
        </Reveal>
        <Reveal delay={0.15} className="md:col-span-2">
          <Card
            testId="perk-delivery"
            icon={Truck}
            title="Envíos a domicilio desde 3 pedidos"
            text="Arma tu pedido con 3 productos o más y te lo llevamos directo a tu puerta."
            className="bg-rose"
          />
        </Reveal>
      </div>
    </section>
  );
};
