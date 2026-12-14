import { useEffect, useState } from "react";
import Lenis from "lenis";
import "@/App.css";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { Catalog } from "@/components/site/Catalog";
import { Perks } from "@/components/site/Perks";
import { OrderBuilder } from "@/components/site/OrderBuilder";
import { Footer } from "@/components/site/Footer";
import { setLenis } from "@/components/site/scroll";

function App() {
  const [cart, setCart] = useState({});

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.2, smoothWheel: true });
    setLenis(lenis);
    let id;
    const raf = (t) => { lenis.raf(t); id = requestAnimationFrame(raf); };
    id = requestAnimationFrame(raf);
    return () => { cancelAnimationFrame(id); lenis.destroy(); setLenis(null); };
  }, []);

  const setQty = (pid, q) => setCart((c) => ({ ...c, [pid]: Math.max(0, q) }));
  const add = (pid) => setCart((c) => ({ ...c, [pid]: (c[pid] || 0) + 1 }));
  const count = Object.values(cart).reduce((s, n) => s + n, 0);

  return (
    <div className="App bg-cream text-choco font-sans">
      <Navbar count={count} />
      <main>
        <Hero />
        <Marquee />
        <Catalog onAdd={add} />
        <Perks />
        <OrderBuilder cart={cart} setQty={setQty} />
      </main>
      <Footer />
      <Toaster position="bottom-center" richColors />
    </div>
  );
}

export default App;
