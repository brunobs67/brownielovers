import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ShoppingBag } from "lucide-react";
import { Logo } from "./Logo";
import { scrollToId } from "./scroll";

const LINKS = [
  { id: "inicio", label: "Inicio" },
  { id: "catalogo", label: "Catálogo" },
  { id: "pedido", label: "Hacer Pedido" },
];

export const Navbar = ({ count }) => {
  const [open, setOpen] = useState(false);
  const go = (e, id) => { setOpen(false); scrollToId(e, id); };

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
      className="fixed top-3 inset-x-3 sm:inset-x-6 z-50"
      data-testid="navbar"
    >
      <nav className="mx-auto max-w-7xl flex items-center justify-between rounded-full bg-cream/90 backdrop-blur-xl border border-blush px-4 sm:px-6 py-2.5 shadow-soft">
        <Logo onClick={(e) => go(e, "inicio")} />
        <ul className="hidden md:flex items-center gap-1">
          {LINKS.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                onClick={(e) => go(e, l.id)}
                data-testid={`nav-link-${l.id}`}
                className="nav-link relative px-4 py-2 text-sm font-medium text-choco"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="flex items-center gap-2">
          <span className="hidden lg:flex items-center gap-2 text-xs font-semibold text-choco/80 px-3">
            <span className="relative flex w-2 h-2">
              <span className="absolute inset-0 rounded-full bg-raspberry animate-ping opacity-60" />
              <span className="relative w-2 h-2 rounded-full bg-raspberry" />
            </span>
            Atención 24 h
          </span>
          <motion.a
            whileTap={{ scale: 0.94 }}
            href="#pedido"
            onClick={(e) => go(e, "pedido")}
            data-testid="nav-cart-button"
            className="btn-raspberry flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="hidden sm:inline">Mi pedido</span>
            <span data-testid="nav-cart-count" className="grid place-items-center min-w-5 h-5 px-1 rounded-full bg-cream text-raspberry-deep text-xs">
              {count}
            </span>
          </motion.a>
          <button
            onClick={() => setOpen((o) => !o)}
            data-testid="nav-mobile-toggle"
            aria-label="Abrir menú"
            className="md:hidden grid place-items-center w-10 h-10 rounded-full border border-blush text-choco"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>
      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden mt-2 rounded-3xl bg-cream border border-blush p-3 shadow-soft"
            data-testid="nav-mobile-menu"
          >
            {LINKS.map((l) => (
              <li key={l.id}>
                <a
                  href={`#${l.id}`}
                  onClick={(e) => go(e, l.id)}
                  data-testid={`nav-mobile-link-${l.id}`}
                  className="block rounded-2xl px-4 py-3 font-display text-lg text-choco hover:bg-blush/60 transition-colors"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </motion.header>
  );
};
