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
    <nav className="fixed w-full z-50 bg-vidal-navy border-b border-white/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <a href="#inicio" className="flex flex-col group cursor-pointer">
          <span className="text-vidal-gold font-serif text-2xl tracking-tighter leading-none">
            VIDAL <span className="text-white">&</span>
          </span>
          <span className="text-white font-sans text-xs tracking-[0.4em] uppercase">Asociados</span>
        </a>

        {/* Menú Desktop */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="hover:text-vidal-gold transition-colors font-serif text-base"
            >
              {link.name}
            </a>
          ))}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="border border-vidal-gold text-vidal-gold px-5 py-2 hover:bg-vidal-gold hover:text-vidal-navy transition-all duration-300 font-bold cursor-pointer"
          >
            CONSULTA GRATUITA
          </a>
        </div>

        {/* Botón Hamburguesa (Mobile) */}
        <button
          className="md:hidden text-vidal-gold p-2 cursor-pointer transition-transform active:scale-90"
          onClick={() => setIsOpen(true)}
          aria-label="Abrir menú"
        >
          <Menu size={32} strokeWidth={1.5} />
        </button>

        {/* Overlay Oscuro Sólido (Fondo del menú cuando está abierto) */}
        <div
          className={`fixed inset-0 bg-black/80 transition-opacity duration-500 md:hidden z-55 ${
            isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
          }`}
          onClick={() => setIsOpen(false)}
        />

        {/* Panel Lateral Sólido (Drawer) */}
        <div
          className={`
          fixed top-0 right-0 h-full w-[85%] max-w-xs bg-vidal-navy p-10 z-60
          transform transition-transform duration-500 ease-in-out md:hidden
          ${isOpen ? 'translate-x-0 shadow-[-20px_0_50px_rgba(0,0,0,0.5)]' : 'translate-x-full'}
        `}
        >
          {/* Botón Cerrar */}
          <button
            className="absolute top-6 right-6 text-vidal-gold cursor-pointer hover:rotate-90 transition-transform duration-300"
            onClick={() => setIsOpen(false)}
            aria-label="Cerrar menú"
          >
            <X size={32} strokeWidth={1.5} />
          </button>

          <div className="flex flex-col h-full mt-10">
            {/* Logo en Menú */}
            <div className="flex flex-col mb-12">
              <span className="text-vidal-gold font-serif text-xl tracking-tighter leading-none">
                VIDAL <span className="text-white">&</span>
              </span>
              <span className="text-white font-sans text-[10px] tracking-[0.3em] uppercase">Asociados</span>
            </div>

            {/* Links */}
            <div className="flex flex-col gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="text-2xl font-serif text-white hover:text-vidal-gold transition-colors cursor-pointer"
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* CTA Móvil */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-12 bg-vidal-gold text-vidal-navy px-6 py-4 font-bold text-center uppercase tracking-widest text-xs cursor-pointer hover:bg-white transition-colors"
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
