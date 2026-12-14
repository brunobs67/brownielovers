import { useState } from "react";
import { motion } from "framer-motion";
import { Minus, Plus, Truck, Store } from "lucide-react";
import { toast } from "sonner";
import { PRODUCTS, DELIVERY_MIN, buildMessage, waLink } from "./data";
import { Reveal } from "./Reveal";
import { WhatsIcon } from "./Logo";

const QtyRow = ({ p, qty, setQty }) => (
  <div className="flex items-center gap-4 py-4 border-b border-blush last:border-0" data-testid={`order-row-${p.id}`}>
    <img src={p.img} alt="" style={{ objectPosition: p.pos }} className="w-14 h-14 rounded-2xl object-cover shrink-0" />
    <div className="flex-1 min-w-0">
      <p className="font-display text-lg text-choco leading-tight">{p.name}</p>
      <p className="text-sm text-choco-soft">{p.price} Bs c/u</p>
    </div>
    <div className="flex items-center gap-1 rounded-full bg-blush/70 p-1">
      <motion.button whileTap={{ scale: 0.85 }} onClick={() => setQty(p.id, qty - 1)} disabled={!qty}
        data-testid={`qty-decrease-${p.id}`} aria-label={`Quitar ${p.name}`}
        className="grid place-items-center w-9 h-9 rounded-full bg-cream text-choco disabled:opacity-40 transition-opacity">
        <Minus className="w-4 h-4" />
      </motion.button>
      <motion.span key={qty} initial={{ scale: 1.5 }} animate={{ scale: 1 }}
        className="w-7 text-center font-display text-lg font-semibold text-choco" data-testid={`qty-value-${p.id}`}>
        {qty}
      </motion.span>
      <motion.button whileTap={{ scale: 0.85 }} onClick={() => setQty(p.id, qty + 1)}
        data-testid={`qty-increase-${p.id}`} aria-label={`Agregar ${p.name}`}
        className="grid place-items-center w-9 h-9 rounded-full bg-raspberry text-white">
        <Plus className="w-4 h-4" />
      </motion.button>
    </div>
  </div>
);

const Field = ({ label, ...props }) => (
  <label className="block">
    <span className="text-xs font-bold uppercase tracking-[0.16em] text-choco/80">{label}</span>
    <input {...props} className="mt-2 w-full rounded-2xl border border-rose bg-cream px-4 py-3 text-choco placeholder:text-choco/45 outline-none focus:border-raspberry focus:ring-4 focus:ring-raspberry/15 transition" />
  </label>
);

export const OrderBuilder = ({ cart, setQty }) => {
  const [info, setInfo] = useState({ name: "", address: "", note: "" });
  const items = PRODUCTS.reduce((s, p) => s + (cart[p.id] || 0), 0);
  const total = PRODUCTS.reduce((s, p) => s + (cart[p.id] || 0) * p.price, 0);
  const delivery = items >= DELIVERY_MIN;
  const msg = buildMessage(cart, info);
  const set = (k) => (e) => setInfo((v) => ({ ...v, [k]: e.target.value }));

  const send = () => {
    if (!items) { toast.error("Agrega al menos un producto a tu pedido"); return; }
    window.open(waLink(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="pedido" className="relative py-24 sm:py-32 bg-blush/50 grain" data-testid="order-section">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl mb-12 sm:mb-16">
          <p className="eyebrow mb-4">Hacer pedido</p>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-choco tracking-tight leading-[1.02]">
            Arma tu <em className="italic text-raspberry-deep">cajita dulce</em>
          </h2>
          <p className="mt-5 text-base md:text-lg text-choco-soft">Elige tus postres, revisa tu mensaje y lo enviamos directo a nuestro WhatsApp.</p>
        </Reveal>
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          <Reveal className="lg:col-span-7">
            <div className="rounded-[2rem] bg-white border border-blush p-5 sm:p-8 shadow-soft">
              {PRODUCTS.map((p) => <QtyRow key={p.id} p={p} qty={cart[p.id] || 0} setQty={setQty} />)}
              <div className="grid sm:grid-cols-2 gap-4 mt-6">
                <Field label="Tu nombre" placeholder="Ej. Camila" value={info.name} onChange={set("name")} data-testid="order-name-input" />
                <Field label="Dirección (para envío)" placeholder="Zona, calle, referencia" value={info.address} onChange={set("address")} data-testid="order-address-input" />
                <div className="sm:col-span-2">
                  <Field label="Nota especial" placeholder="Ej. Es para regalo" value={info.note} onChange={set("note")} data-testid="order-note-input" />
                </div>
              </div>
            </div>
          </Reveal>
          <Reveal className="lg:col-span-5 lg:sticky lg:top-28" delay={0.1}>
            <div className="rounded-[2rem] bg-choco text-cream p-6 sm:p-8 shadow-deep" data-testid="order-summary">
              <div className="flex items-end justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-rose">Total</p>
                  <motion.p key={total} initial={{ y: 10, opacity: 0.4 }} animate={{ y: 0, opacity: 1 }}
                    className="font-display text-6xl font-medium leading-none mt-2" data-testid="order-total">
                    {total}<span className="text-2xl ml-1">Bs</span>
                  </motion.p>
                </div>
                <p className="text-sm text-cream/85" data-testid="order-items-count">{items} {items === 1 ? "producto" : "productos"}</p>
              </div>
              <div className={`mt-6 flex items-start gap-3 rounded-2xl p-4 transition-colors duration-500 ${delivery ? "bg-emerald-100 text-emerald-900" : "bg-cream/10 text-cream"}`} data-testid="order-delivery-status">
                {delivery ? <Truck className="w-5 h-5 shrink-0 mt-0.5" /> : <Store className="w-5 h-5 shrink-0 mt-0.5" />}
                <p className="text-sm leading-relaxed">
                  {delivery
                    ? "¡Tu pedido califica para envío a domicilio!"
                    : `Envíos a domicilio a partir de ${DELIVERY_MIN} pedidos. Te faltan ${DELIVERY_MIN - items}.`}
                </p>
              </div>
              <div className="mt-3 h-1.5 rounded-full bg-cream/15 overflow-hidden">
                <motion.div className="h-full bg-raspberry" animate={{ width: `${Math.min(items / DELIVERY_MIN, 1) * 100}%` }} transition={{ type: "spring", stiffness: 120, damping: 20 }} />
              </div>
              <p className="mt-6 text-xs font-bold uppercase tracking-[0.18em] text-rose">Vista previa del mensaje</p>
              <pre className="mt-3 whitespace-pre-wrap font-sans text-sm leading-relaxed rounded-2xl bg-cream/10 p-4 text-cream/90 max-h-56 overflow-auto" data-testid="order-message-preview">
                {items ? msg : "Tu pedido aparecerá aquí ✦"}
              </pre>
              <motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} onClick={send}
                data-testid="whatsapp-order-submit-button"
                className="btn-raspberry mt-6 w-full inline-flex items-center justify-center gap-3 rounded-full py-4 text-base font-semibold">
                <WhatsIcon className="w-5 h-5" /> Enviar pedido por WhatsApp
              </motion.button>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
