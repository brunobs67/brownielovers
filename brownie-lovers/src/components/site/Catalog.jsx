import { motion } from "framer-motion";
import { Plus, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { PRODUCTS, buildMessage, waLink } from "./data";
import { Reveal } from "./Reveal";
import { WhatsIcon } from "./Logo";

const ProductCard = ({ p, i, onAdd }) => {
  const [added, setAdded] = useState(false);
  const add = () => {
    onAdd(p.id);
    setAdded(true);
    toast.success(`${p.name} agregado a tu pedido`);
    setTimeout(() => setAdded(false), 1400);
  };
  const spot = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
  };

  return (
    <Reveal delay={i * 0.12} className="h-full">
      <article
        onMouseMove={spot}
        data-testid={`product-card-${p.id}`}
        className="product-card group relative h-full flex flex-col rounded-[2rem] bg-white border border-blush p-3 shadow-soft"
      >
        <div className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] rounded-t-[999px]">
          <img
            src={p.img}
            alt={p.name}
            loading="lazy"
            style={{ objectPosition: p.pos }}
            className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
          />
          <span className="absolute bottom-4 left-4 rounded-full bg-cream/95 backdrop-blur px-3 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-raspberry-deep shadow-soft whitespace-nowrap">
            {p.tag}
          </span>
        </div>
        <div className="relative flex flex-1 flex-col px-3 pt-6 pb-3">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-2xl font-semibold text-choco leading-tight">{p.name}</h3>
            <p className="shrink-0 font-display text-3xl font-semibold text-raspberry-deep leading-none" data-testid={`product-price-${p.id}`}>
              {p.price}<span className="text-base ml-0.5">Bs</span>
            </p>
          </div>
          <p className="mt-3 text-sm sm:text-base text-choco-soft leading-relaxed flex-1">{p.desc}</p>
          <div className="mt-6 flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={add}
              data-testid={`add-to-order-${p.id}`}
              className="btn-raspberry flex-1 inline-flex items-center justify-center gap-2 rounded-full py-3 text-sm font-semibold"
            >
              {added ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              {added ? "¡Agregado!" : "Agregar al pedido"}
            </motion.button>
            <motion.a
              whileTap={{ scale: 0.92 }}
              whileHover={{ rotate: -8 }}
              href={waLink(buildMessage({ [p.id]: 1 }))}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Pedido rápido de ${p.name} por WhatsApp`}
              title="Pedido rápido por WhatsApp"
              data-testid={`quick-order-${p.id}`}
              className="grid place-items-center w-12 h-12 rounded-full border-2 border-choco/80 text-choco hover:bg-choco hover:text-cream transition-colors duration-300"
            >
              <WhatsIcon className="w-5 h-5" />
            </motion.a>
          </div>
        </div>
      </article>
    </Reveal>
  );
};

export const Catalog = ({ onAdd }) => (
  <section id="catalogo" className="relative py-24 sm:py-32" data-testid="catalog-section">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="grid lg:grid-cols-12 gap-6 items-end mb-14 sm:mb-20">
        <Reveal className="lg:col-span-7">
          <p className="eyebrow mb-4">Nuestro catálogo</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-choco tracking-tight leading-[1.02]">
            Pequeños bocados de <em className="italic text-raspberry-deep">gran felicidad</em>
          </h2>
        </Reveal>
        <Reveal className="lg:col-span-5" delay={0.1}>
          <p className="text-base md:text-lg text-choco-soft leading-relaxed lg:pl-10 lg:border-l border-rose">
            Tres antojos, hechos a mano y con amor. Agrégalos a tu pedido o pídelos al instante por WhatsApp.
          </p>
        </Reveal>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
        {PRODUCTS.map((p, i) => <ProductCard key={p.id} p={p} i={i} onAdd={onAdd} />)}
      </div>
    </div>
  </section>
);
