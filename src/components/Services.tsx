import { Scale, Fuel, Gavel, Briefcase, ChevronRight } from 'lucide-react';

const areas = [
  {
    title: 'Derecho Laboral',
    desc: 'Especialistas en despidos, accidentes de trabajo y asesoramiento preventivo para empresas.',
    icon: <Briefcase className="w-8 h-8" />,
  },
  {
    title: 'Energía & Minería',
    desc: 'Asesoría estratégica en regulaciones de hidrocarburos y contratos del sector energético.',
    icon: <Fuel className="w-8 h-8" />,
  },
  {
    title: 'Derecho Civil',
    desc: 'Gestión de sucesiones, divorcios y contratos complejos con máxima confidencialidad.',
    icon: <Scale className="w-8 h-8" />,
  },
  {
    title: 'Derecho Penal',
    desc: 'Defensa penal corporativa y representación en litigios de alta complejidad.',
    icon: <Gavel className="w-8 h-8" />,
  },
];

export default function Services() {
  return (
    <section id="servicios" className="bg-slate-50 py-24 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Encabezado con diseño moderno */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-20">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-4">
              <div className="h-0.5 w-8 bg-vidal-gold"></div>
              <span className="text-vidal-gold font-bold uppercase tracking-[0.2em] text-xs">Especialidades</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-serif text-vidal-navy leading-tight">
              Excelencia en cada <br />
              <span className="italic">rama del derecho.</span>
            </h2>
          </div>
          <div className="mt-8 md:mt-0">
            <button className="group flex items-center gap-2 text-vidal-navy font-bold uppercase text-xs tracking-widest border-b-2 border-vidal-gold pb-2 hover:text-vidal-gold transition-all">
              Ver todas las áreas <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>

        {/* Grilla de Tarjetas Pro */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4">
          {areas.map((area, index) => (
            <div
              key={index}
              className="group relative p-12 bg-white border-r border-b border-slate-100 last:border-r-0 lg:[&:nth-child(4)]:border-r-0 overflow-hidden transition-all duration-500"
            >
              {/* Efecto de fondo al hacer hover */}
              <div className="absolute inset-0 bg-vidal-navy translate-y-full group-hover:translate-y-0 transition-transform duration-500"></div>

              <div className="relative z-10">
                <div className="text-vidal-gold mb-8 group-hover:text-white transition-colors duration-500">
                  {area.icon}
                </div>

                <h3 className="text-2xl font-serif text-vidal-navy mb-6 group-hover:text-white transition-colors duration-500">
                  {area.title}
                </h3>

                <p className="text-slate-500 text-sm leading-relaxed mb-8 group-hover:text-slate-300 transition-colors duration-500">
                  {area.desc}
                </p>

                <div className="flex items-center gap-2 text-vidal-gold font-bold text-xs uppercase tracking-widest opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                  Consultar <ChevronRight className="w-4 h-4" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
