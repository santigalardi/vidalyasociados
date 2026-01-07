export default function About() {
  return (
    <section id="nosotros" className="bg-vidal-navy py-24 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
        
        {/* Imagen con marco decorativo */}
        <div className="relative w-full md:w-1/2">
          <div className="absolute -top-4 -left-4 w-full h-full border border-vidal-gold/30 z-0"></div>
          <img 
            src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=800" 
            alt="Dr. Roberto Vidal" 
            className="relative z-10 w-full grayscale hover:grayscale-0 transition-all duration-700 shadow-2xl"
          />
          <div className="absolute -bottom-6 -right-6 bg-vidal-gold p-8 hidden lg:block z-20">
            <p className="text-vidal-navy font-serif text-3xl italic">"La justicia es la constante y perpetua voluntad de dar a cada uno lo suyo."</p>
          </div>
        </div>

        {/* Texto descriptivo */}
        <div className="w-full md:w-1/2">
          <span className="text-vidal-gold font-bold uppercase tracking-widest text-sm italic">
            Nuestra Trayectoria
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-white mt-4 mb-8">
            Liderazgo y Ética en <br /> el Alto Valle.
          </h2>
          <div className="space-y-6 text-vidal-slate text-lg leading-relaxed">
            <p>
              Fundado por el <span className="text-white font-semibold">Dr. Roberto Vidal</span>, nuestro estudio ha sido un pilar de la abogacía en Neuquén por más de dos décadas. No solo resolvemos conflictos, diseñamos estrategias preventivas para evitar que surjan.
            </p>
            <p>
              Creemos en una abogacía moderna: transparente, directa y orientada a resultados. Cada cliente que entra a Vidal & Asociados recibe un trato exclusivo, porque entendemos que detrás de cada expediente hay una historia y un futuro.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
            <div>
              <p className="text-white font-serif text-2xl">250+</p>
              <p className="text-vidal-gold text-xs uppercase tracking-widest">Empresas Asesoradas</p>
            </div>
            <div>
              <p className="text-white font-serif text-2xl">Neuquén</p>
              <p className="text-vidal-gold text-xs uppercase tracking-widest">Sede Central</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 