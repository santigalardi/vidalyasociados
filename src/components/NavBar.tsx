import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const phoneNumber = '542994445566';
  const message = 'Hola, me contacto desde la web de Vidal & Asociados para realizar una consulta gratuita.';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  const navLinks = [
    { name: 'Inicio', href: '#inicio' },
    { name: 'Servicios', href: '#servicios' },
    { name: 'Nosotros', href: '#nosotros' },
    { name: 'Contacto', href: '#contacto' },
  ];

  return (
    <nav className="fixed w-full z-50 bg-vidal-navy border-b border-white/5 backdrop-blur-md bg-opacity-95">
      <div className="max-w-7xl mx-auto px-6 h-24 md:h-20 flex items-center justify-between">
        {/* === NUEVO LOGO (Opción 3) === */}
        <a href="#inicio" className="flex gap-3 group cursor-pointer select-none h-11 items-center">
          {/* Barra Vertical */}
          <div className="w-[3px] h-full bg-vidal-gold"></div>

          <div className="flex flex-col justify-center">
            <span className="text-white font-serif text-2xl leading-none tracking-tight">VIDAL</span>
            <div className="flex items-center gap-1 mt-0.5">
              <span className="text-vidal-gold text-xs font-serif italic">&</span>
              <span className="text-gray-400 font-sans text-[0.6rem] uppercase tracking-[0.2em] group-hover:text-white transition-colors">
                Asociados
              </span>
            </div>
          </div>
        </a>
        {/* ============================= */}

        {/* Menú Desktop */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative hover:text-vidal-gold transition-colors font-serif text-base tracking-wide after:content-[''] after:absolute after:-bottom-1 after:left-0 after:w-0 after:h-[1px] after:bg-vidal-gold after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.name}
            </a>
          ))}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-vidal-gold text-vidal-gold px-6 py-2.5 text-xs hover:bg-vidal-gold hover:text-vidal-navy transition-all duration-300 font-bold tracking-widest cursor-pointer rounded-sm"
          >
            CONSULTA GRATUITA
          </a>
        </div>

        {/* Botón Hamburguesa (Mobile) */}
        <button
          className="md:hidden text-vidal-gold p-2 cursor-pointer transition-transform active:scale-90 hover:bg-white/5 rounded-full"
          onClick={() => setIsOpen(true)}
          aria-label="Abrir menú"
        >
          <Menu size={28} strokeWidth={1} />
        </button>

        {/* Overlay Oscuro */}
        <div
          className={`fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 md:hidden z-55 ${
            isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          onClick={() => setIsOpen(false)}
        />

        {/* Panel Lateral (Drawer) */}
        <div
          className={`
          fixed top-0 right-0 h-full w-[85%] max-w-sm bg-vidal-navy p-10 z-60 border-l border-white/10
          transform transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) md:hidden shadow-2xl
          ${isOpen ? 'translate-x-0' : 'translate-x-full'}
        `}
        >
          <button
            className="absolute top-6 right-6 text-vidal-gold cursor-pointer hover:rotate-90 transition-transform duration-300 p-2"
            onClick={() => setIsOpen(false)}
            aria-label="Cerrar menú"
          >
            <X size={28} strokeWidth={1} />
          </button>

          <div className="flex flex-col h-full mt-10">
            {/* Logo en Menú Móvil (Replicado para consistencia) */}
            <div className="flex flex-col mb-16 border-b border-white/10 pb-8">
              <span className="text-white font-serif text-3xl font-medium tracking-tight leading-none">
                VIDAL <span className="text-vidal-gold italic">&</span>
              </span>
              <span className="text-gray-400 font-sans text-[0.6rem] tracking-[0.3em] uppercase mt-2">Asociados</span>
            </div>

            {/* Links */}
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-xl font-serif text-white hover:text-vidal-gold transition-colors cursor-pointer flex items-center justify-between group"
                >
                  {link.name}
                  <span className="h-[1px] w-0 bg-vidal-gold group-hover:w-4 transition-all duration-300"></span>
                </a>
              ))}
            </div>

            {/* CTA Móvil */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto border border-vidal-gold/30 bg-vidal-gold/10 text-vidal-gold px-6 py-4 font-bold text-center uppercase tracking-widest text-xs cursor-pointer hover:bg-vidal-gold hover:text-vidal-navy transition-all duration-300"
            >
              Consulta Gratuita
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;
