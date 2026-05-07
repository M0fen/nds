export default function Marquee() {
  const msg =
    "ENVÍO GRATIS DESDE $100.000 COP  ✦  NEVER DIE SKATEBOARDING  ✦  EVENTOS CADA MES  ✦  TIENDA ONLINE 24/7  ✦  SKATE OR DIE  ✦  ";
  const repeated = msg.repeat(4);

  return (
    <div className="bg-fucsia overflow-hidden py-2.5 relative z-10">
      <div className="marquee-track">
        <span className="font-subhead font-black text-[15px] tracking-[0.08em] text-black block">
          {repeated}
        </span>
        <span className="font-subhead font-black text-[15px] tracking-[0.08em] text-black block">
          {repeated}
        </span>
      </div>
    </div>
  );
}
