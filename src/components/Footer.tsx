import { FOOTER_COLUMNS, STORE_INFO } from "@/lib/data";

export default function Footer() {
  return (
    <footer className="w-full border-t border-fucsia/10 bg-[#0a0a0a] mt-12">
      <div className="max-w-[1280px] mx-auto px-6 py-8 md:py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-8 mb-8">
          
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
            <p className="font-display text-[26px] mb-2 tracking-wide text-white">
              NEVER DIE<span className="text-fucsia">★</span>
            </p>
            <p className="text-zinc-500 text-xs leading-relaxed max-w-[240px]">
              Skateboarding, música y cultura urbana. La tienda del crew que nunca para.
            </p>
          </div>

          {/* Link columns */}
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="col-span-1">
              <p className="font-subhead font-bold text-xs tracking-[0.1em] text-white mb-3">{col.title}</p>
              <div className="flex flex-col gap-2">
                {col.links.map((l) => (
                  <a key={l} href="#" className="text-zinc-400 text-[13px] no-underline transition-colors hover:text-fucsia">{l}</a>
                ))}
              </div>
            </div>
          ))}

          {/* Contact column */}
          <div className="col-span-2 md:col-span-1">
            <p className="font-subhead font-bold text-xs tracking-[0.1em] text-white mb-3">CONTACTO</p>
            <div className="flex flex-col gap-2 text-[13px] text-zinc-400">
              <p>{STORE_INFO.address}</p>
              <p>{STORE_INFO.whatsappNumber}</p>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row gap-5 justify-between items-center border-t border-white/[0.05] pt-6">
          <p className="text-zinc-500 text-[11px] md:text-xs">© 2026 Never Die. Todos los derechos reservados.</p>
          
          {/* Minimalist Social Links */}
          <div className="flex gap-5 items-center">
            <a
              href={STORE_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="text-zinc-500 hover:text-fucsia transition-colors"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" />
                <circle cx="12" cy="12" r="5" />
                <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a
              href={STORE_INFO.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="text-zinc-500 hover:text-[#25D366] transition-colors"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                <path d="M12 2C6.477 2 2 6.477 2 12c0 1.89.525 3.66 1.438 5.168L2 22l4.932-1.41A9.953 9.953 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2z" />
              </svg>
            </a>
          </div>

          <p className="text-zinc-500 text-[11px] font-subhead tracking-[0.1em] hidden md:block">SKATE OR DIE <span className="text-fucsia">✦</span></p>
        </div>
      </div>
    </footer>
  );
}
