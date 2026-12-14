export const WHATSAPP_NUMBER = "59178280777";
export const WHATSAPP_DISPLAY = "+591 78280777";
export const DELIVERY_MIN = 3;

export const HERO_IMG =
  "https://images.unsplash.com/photo-1589734836710-b40d84375687?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1400";
export const DRIP_IMG =
  "https://images.unsplash.com/photo-1630384057168-b537be58939c?crop=entropy&cs=srgb&fm=jpg&ixlib=rb-4.1.0&q=85&w=1400";

export const PRODUCTS = [
  {
    id: "brownies",
    name: "Brownies Clásicos",
    price: 10,
    tag: "El favorito",
    desc: "Brownies húmedos y chocolatosos por dentro, con esa capa crujiente perfecta por fuera.",
    img: "https://customer-assets-cm19k8pv.emergentagent.net/job_6c16d0fd-2468-4f1b-9c36-29219eb46e75/artifacts/6a8489395d0cc0e1_WhatsApp%20Image%202026-12-12%20at%203.10.49%20PM.jpeg",
    pos: "62% 60%",
  },
  {
    id: "cakepops",
    name: "Cake Pops",
    price: 8,
    tag: "Bocado feliz",
    desc: "Esferas esponjosas de bizcocho cubiertas de chocolate y decoradas con detalles dulces.",
    img: "https://customer-assets-cm19k8pv.emergentagent.net/job_6c16d0fd-2468-4f1b-9c36-29219eb46e75/artifacts/15cd8fa184066272_WhatsApp%20Image%202026-12-01%20at%206.29.07%20PM.jpeg",
    pos: "60% 50%",
  },
  {
    id: "fresas",
    name: "Fresas con Crema + Brownies",
    price: 20,
    tag: "Especial de la casa",
    desc: "La combinación perfecta de fresas frescas, crema suave y trozos de nuestro brownie artesanal.",
    img: "https://customer-assets-cm19k8pv.emergentagent.net/job_6c16d0fd-2468-4f1b-9c36-29219eb46e75/artifacts/6c216835f52e537b_WhatsApp%20Image%202026-12-09%20at%203.02.47%20PM.jpeg",
    pos: "30% 55%",
  },
];

export const buildMessage = (cart, { name = "", address = "", note = "" } = {}) => {
  const lines = PRODUCTS.filter((p) => cart[p.id] > 0).map(
    (p) => `• ${cart[p.id]} x ${p.name} (${cart[p.id] * p.price} Bs)`
  );
  const total = PRODUCTS.reduce((s, p) => s + (cart[p.id] || 0) * p.price, 0);
  let msg = `¡Hola Brownie Lovers! Me gustaría hacer el siguiente pedido:\n${lines.join("\n")}\nTotal: ${total} Bs`;
  if (name.trim()) msg += `\nNombre: ${name.trim()}`;
  if (address.trim()) msg += `\nDirección: ${address.trim()}`;
  if (note.trim()) msg += `\nNota: ${note.trim()}`;
  return msg;
};

export const waLink = (msg) =>
  `https://wa.me/${WHATSAPP_NUMBER}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`;
