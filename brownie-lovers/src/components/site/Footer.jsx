import { motion } from "framer-motion";
import { Instagram, Facebook, Clock, Truck } from "lucide-react";
import { Logo, WhatsIcon } from "./Logo";
import { WHATSAPP_DISPLAY, waLink } from "./data";
import { scrollToId } from "./scroll";

const TikTok = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.6c.27 0 .53.04.78.12V9.77a5.7 5.7 0 1 0 4.9 5.63V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3a4.3 4.3 0 0 1-3.24-1.48z" />
  </svg>
);

const SOCIAL = [
  { id: "instagram", label: "Instagram", icon: Instagram },
  { id: "tiktok", label: "TikTok", icon: TikTok },
  { id: "facebook", label: "Facebook", icon: Facebook },
];

export const Footer = () => (
  <footer className="relative bg-choco text-cream pt-20 pb-8 overflow-hidden" data-testid="footer">
    <div className="mx-auto max-w-7xl px-5 sm:px-8">
      <div className="grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <Logo light testId="footer-logo" onClick={(e) => scrollToId(e, "inicio")} />
          <p className="font-script text-3xl text-rose mt-6">Hechos con amor, irresistibles siempre.</p>
          <motion.a whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }}
            href={waLink("¡Hola Brownie Lovers!")} target="_blank" rel="noopener noreferrer"
            data-testid="footer-whatsapp-link"
            className="btn-raspberry mt-8 inline-flex items-center gap-3 rounded-full px-6 py-3.5 font-semibold">
            <WhatsIcon className="w-5 h-5" /> {WHATSAPP_DISPLAY}
          </motion.a>
        </div>
        <div className="lg:col-span-3">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-rose mb-5">Horarios</p>
          <p className="flex items-center gap-2 text-cream"><Clock className="w-4 h-4 text-rose" /> Atención 24 horas</p>
          <p className="flex items-center gap-2 text-cream/85 mt-3"><Truck className="w-4 h-4 text-rose" /> Envíos a domicilio desde 3 pedidos</p>
        </div>
        <div className="lg:col-span-4">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-rose mb-5">Síguenos</p>
          <div className="flex gap-3">
            {SOCIAL.map(({ id, label, icon: Icon }) => (
              <a key={id} href="#" aria-label={label} data-testid={`footer-social-${id}`}
                className="grid place-items-center w-12 h-12 rounded-full border border-cream/25 text-cream hover:bg-rose hover:text-choco hover:-translate-y-1 transition-[background-color,color,transform] duration-300">
                <Icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-16 font-display font-medium leading-none tracking-tight text-[17vw] lg:text-[13rem] text-cream/[0.07] select-none whitespace-nowrap" aria-hidden="true">
        Brownie Lovers
      </p>
      <div className="mt-6 pt-6 border-t border-cream/15 flex flex-col sm:flex-row justify-between gap-2 text-xs text-cream/75">
        <p>© {new Date().getFullYear()} Brownie Lovers. Todos los derechos reservados.</p>
        <p>Repostería artesanal · Bolivia</p>
      </div>
    </div>
  </footer>
);
