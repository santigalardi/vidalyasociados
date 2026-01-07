import { Facebook, Instagram, Linkedin, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-vidal-navy text-white pt-16 pb-8 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Columna 1: Branding */}
          <div className="col-span-1 md:col-span-1">
            <div className="flex flex-col mb-6">
              <span className="text-vidal-gold font-serif text-2xl tracking-tighter leading-none">
                VIDAL <span className="text-white">&</span>
              </span>
              <span className="text-white font-sans text-xs tracking-[0.4em] uppercase">Asociados</span>
            </div>
            <p className="text-vidal-slate text-sm leading-relaxed italic">
              Excelencia y compromiso legal en el corazón de la Patagonia.
            </p>
          </div>

          {/* Columna 2: Enlaces Rápidos */}
          <div>
            <h4 className="text-vidal-gold uppercase tracking-widest text-xs font-bold mb-6">Navegación</h4>
            <ul className="space-y-4 text-sm text-vidal-slate">
              <li>
                <a href="#inicio" className="hover:text-white transition-colors">
                  Inicio
                </a>
              </li>
              <li>
                <a href="#servicios" className="hover:text-white transition-colors">
                  Áreas de Práctica
                </a>
              </li>
              <li>
                <a href="#nosotros" className="hover:text-white transition-colors">
                  Nuestro Estudio
                </a>
              </li>
              <li>
                <a href="#contacto" className="hover:text-white transition-colors">
                  Contacto
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 3: Legal */}
          <div>
            <h4 className="text-vidal-gold uppercase tracking-widest text-xs font-bold mb-6">Información</h4>
            <ul className="space-y-4 text-sm text-vidal-slate">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Términos de Servicio
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Política de Privacidad
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Honorarios Sugeridos
                </a>
              </li>
            </ul>
          </div>

          {/* Columna 4: Redes y Scroll Up */}
          <div className="flex flex-col items-start md:items-end">
            <h4 className="text-vidal-gold uppercase tracking-widest text-xs font-bold mb-6">Síganos</h4>
            <div className="flex gap-4 mb-8">
              <a
                href="#"
                className="h-10 w-10 border border-white/10 flex items-center justify-center rounded-full hover:bg-vidal-gold hover:text-vidal-navy transition-all"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="h-10 w-10 border border-white/10 flex items-center justify-center rounded-full hover:bg-vidal-gold hover:text-vidal-navy transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="h-10 w-10 border border-white/10 flex items-center justify-center rounded-full hover:bg-vidal-gold hover:text-vidal-navy transition-all"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
            <button
              onClick={scrollToTop}
              className="group flex items-center gap-2 text-vidal-slate text-xs uppercase tracking-widest hover:text-vidal-gold transition-colors"
            >
              Volver arriba <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Línea Final: Créditos */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Movemos DigitalYa a la izquierda para evitar el botón de WhatsApp */}
          <p className="text-vidal-slate text-[10px] uppercase tracking-widest order-2 md:order-1">
            Diseñado y Desarrollado por{' '}
            <a
              href="https://digitalya.com.ar"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white font-bold tracking-normal hover:text-vidal-gold transition-colors underline decoration-vidal-gold/30 underline-offset-4"
            >
              DigitalYa
            </a>
          </p>

          {/* El Copyright queda a la derecha/centro */}
          <p className="text-vidal-slate text-[10px] uppercase tracking-widest order-1 md:order-2 text-center md:text-right">
            © {new Date().getFullYear()} VIDAL & ASOCIADOS. TODOS LOS DERECHOS RESERVADOS.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
