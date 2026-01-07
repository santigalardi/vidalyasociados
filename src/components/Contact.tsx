import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export default function Contact() {
  const [isSending, setIsSending] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const target = e.currentTarget;
    setIsSending(true);

    // Simulamos una petición al servidor de 2 segundos
    setTimeout(() => {
      setIsSending(false);
      setIsSent(true);
      target.reset(); // Limpia los campos del formulario

      // Quitamos el mensaje de éxito después de 5 segundos
      setTimeout(() => setIsSent(false), 5000);
    }, 2000);
  };

  return (
    <section id="contacto" className="bg-white py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          
          {/* Columna Información (Restaurada) */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="h-0.5 w-8 bg-vidal-gold"></div>
              <span className="text-vidal-gold font-bold uppercase tracking-[0.2em] text-xs">
                Contacto
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-serif text-vidal-navy mb-8">
              Inicie su consulta <br /> 
              <span className="italic text-vidal-gold">con total reserva.</span>
            </h2>
            <p className="text-slate-500 text-lg mb-12 max-w-md leading-relaxed">
              Nuestro equipo está disponible para evaluar su caso y coordinar una entrevista presencial o virtual en menos de 24 horas.
            </p>

            <div className="space-y-8">
              {/* Dirección */}
              <div className="flex items-start gap-5">
                <div className="h-12 w-12 bg-slate-50 flex items-center justify-center text-vidal-gold border border-slate-100">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-vidal-navy text-lg">Oficina Central</h4>
                  <p className="text-slate-500 text-sm">Diag. Alvear 145, Piso 4, Neuquén Capital</p>
                </div>
              </div>

              {/* Teléfono */}
              <div className="flex items-start gap-5">
                <div className="h-12 w-12 bg-slate-50 flex items-center justify-center text-vidal-gold border border-slate-100">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-vidal-navy text-lg">Teléfono</h4>
                  <p className="text-slate-500 text-sm">+54 (299) 444-5566</p>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-5">
                <div className="h-12 w-12 bg-slate-50 flex items-center justify-center text-vidal-gold border border-slate-100">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif text-vidal-navy text-lg">Email</h4>
                  <p className="text-slate-500 text-sm">consultas@vidalasociados.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* Columna Formulario */}
          <div className="bg-slate-50 p-8 md:p-12 border border-slate-100 relative overflow-hidden">
            
            {/* Overlay de Éxito */}
            {isSent && (
              <div className="absolute inset-0 bg-slate-50 z-20 flex flex-col items-center justify-center text-center p-8 animate-in fade-in duration-500">
                <CheckCircle2 className="w-16 h-16 text-vidal-gold mb-4" />
                <h3 className="text-2xl font-serif text-vidal-navy mb-2">Consulta Enviada</h3>
                <p className="text-slate-500">Gracias por confiar en Vidal & Asociados. <br/> Nos comunicaremos con usted a la brevedad.</p>
              </div>
            )}

            <form className={`space-y-6 transition-opacity duration-300 ${isSending ? 'opacity-50 pointer-events-none' : 'opacity-100'}`} onSubmit={handleSubmit}>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-vidal-navy">Nombre Completo</label>
                  <input required type="text" name="nombre" className="bg-white border border-slate-200 p-3 outline-none focus:border-vidal-gold transition-colors" placeholder="Ej: Juan Pérez" />
                </div>
                <div className="flex flex-col gap-2">
                  <label className="text-xs uppercase tracking-widest font-bold text-vidal-navy">Email</label>
                  <input required type="email" name="email" className="bg-white border border-slate-200 p-3 outline-none focus:border-vidal-gold transition-colors" placeholder="juan@email.com" />
                </div>
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest font-bold text-vidal-navy">Asunto / Área de interés</label>
                <select name="asunto" className="bg-white border border-slate-200 p-3 outline-none focus:border-vidal-gold transition-colors text-slate-500">
                  <option>Derecho Laboral</option>
                  <option>Energía & Minería</option>
                  <option>Derecho Civil</option>
                  <option>Otros</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs uppercase tracking-widest font-bold text-vidal-navy">Breve resumen del caso</label>
                <textarea required name="mensaje" rows={4} className="bg-white border border-slate-200 p-3 outline-none focus:border-vidal-gold transition-colors resize-none"></textarea>
              </div>

              <button 
                type="submit"
                disabled={isSending}
                className="w-full bg-vidal-navy text-white font-bold py-4 flex items-center justify-center gap-3 hover:bg-vidal-gold transition-all duration-300 disabled:bg-slate-400"
              >
                {isSending ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    ENVIANDO...
                  </span>
                ) : (
                  <>ENVIAR CONSULTA <Send className="w-4 h-4" /></>
                )}
              </button>
              <p className="text-[10px] text-slate-400 text-center uppercase tracking-widest">
                Su información está protegida por secreto profesional.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}