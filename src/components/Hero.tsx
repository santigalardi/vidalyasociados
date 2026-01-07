export default function Hero() {
  const phoneNumber = '542994445566';
  const message = 'Hola, me contacto desde la web de Vidal & Asociados. Me gustaría realizar una consulta legal.';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <section id="inicio" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Fondo con Decoración Sutil */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-vidal-navy/90 z-10"></div>
        <img
          src="https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&q=80&w=2000"
          className="w-full h-full object-cover"
          alt="Estudio Jurídico"
        />
      </div>

      <div className="relative z-20 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="animate-in fade-in slide-in-from-left duration-1000">
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-vidal-gold"></div>
            <span className="text-vidal-gold uppercase tracking-[0.3em] text-xs font-bold">Neuquén & Patagonia</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-serif text-white mb-8 leading-[1.1]">
            Compromiso Legal <br />
            <span className="italic text-vidal-gold">Sin Fronteras.</span>
          </h1>

          <p className="text-vidal-slate text-lg md:text-xl mb-10 max-w-lg leading-relaxed">
            Especialistas en soluciones complejas. En Vidal & Asociados transformamos los desafíos legales en
            tranquilidad para nuestros clientes.
          </p>

          <div className="flex flex-wrap gap-5">
            {/* CTA 1: Ahora apunta a WhatsApp con nuevo copy */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-vidal-gold text-vidal-navy px-10 py-4 font-bold hover:bg-white transition-all duration-300 shadow-xl shadow-vidal-gold/10 text-center"
            >
              CONSULTAR POR WHATSAPP
            </a>

            {/* CTA 2: Ahora apunta al ID de servicios */}
            <a
              href="#servicios"
              className="group flex items-center gap-3 text-white font-semibold hover:text-vidal-gold transition-colors"
            >
              <span className="h-10 w-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-vidal-gold">
                ▶
              </span>
              Ver Áreas de Práctica
            </a>
          </div>
        </div>

        {/* Badge de Confianza */}
        <div className="hidden md:flex justify-end">
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-sm">
            <p className="text-vidal-gold text-4xl font-serif mb-2">15+</p>
            <p className="text-white text-sm uppercase tracking-widest">Años de Trayectoria</p>
            <div className="h-px w-full bg-white/10 my-6"></div>
            <p className="text-vidal-gold text-4xl font-serif mb-2">98%</p>
            <p className="text-white text-sm uppercase tracking-widest">Casos Exitosos</p>
          </div>
        </div>
      </div>
    </section>
  );
}
