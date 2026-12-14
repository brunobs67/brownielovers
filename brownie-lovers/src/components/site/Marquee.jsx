const WORDS = ["Brownies clásicos", "Cake pops", "Fresas con crema", "Hechos con amor", "Atención 24 horas", "Envíos a domicilio"];

const Row = ({ hidden }) => (
  <div className="flex shrink-0 items-center" aria-hidden={hidden}>
    {WORDS.map((w, i) => (
      <span key={w} className="flex items-center">
        <span className={`px-8 font-display text-4xl sm:text-6xl whitespace-nowrap ${i % 2 ? "italic text-raspberry-deep" : "text-choco"}`}>
          {w}
        </span>
        <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-8 sm:h-8 fill-raspberry shrink-0">
          <path d="M12 21C4 15 4.5 7 12 10.5 19.5 7 20 15 12 21Z" />
        </svg>
      </span>
    ))}
  </div>
);

export const Marquee = () => (
  <section className="relative py-8 sm:py-10 bg-blush border-y border-rose overflow-hidden" data-testid="marquee">
    <div className="flex w-max animate-marquee">
      <Row />
      <Row hidden />
    </div>
  </section>
);
