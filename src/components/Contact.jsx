import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const Contact = () => {
  const ref = useRef(null);
  const [formData, setFormData] = useState({ firstName: '', lastName: '', email: '', phone: '', discipline: '', message: '' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '20%']);
  const handleChange = event => setFormData(previous => ({ ...previous, [event.target.name]: event.target.value }));
  const handleSubmit = event => event.preventDefault();
  const fieldClass = 'w-full bg-transparent border-b border-white/20 pb-3 text-base focus:outline-none focus:border-red-600 transition-colors placeholder-white/40 rounded-none text-white';
  return (
    <section ref={ref} id="contact" className="bg-[#0b0b0b] w-full min-h-screen relative overflow-hidden flex items-center justify-center px-4 sm:px-6 py-24 md:py-32 border-t border-white/10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/15 rounded-full blur-[160px] pointer-events-none z-0"/>
      <motion.div style={{ y }} className="absolute top-0 left-0 w-full h-full flex justify-start items-start overflow-hidden pointer-events-none z-0 pt-16 md:pt-12 opacity-[.08]"><h2 className="text-[20vw] leading-[.8] font-black text-red-600 uppercase tracking-tighter whitespace-nowrap" style={{ fontFamily: "'Bebas Neue','Impact',sans-serif" }}>IRON ROUND</h2></motion.div>
      <div className="relative z-10 w-full flex justify-center items-center">
        <motion.div initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: 0.8, ease: 'easeOut' }} className="bg-[#141414]/95 backdrop-blur-2xl border border-white/15 w-full max-w-5xl p-7 sm:p-10 md:p-16 text-white flex flex-col justify-between rounded-2xl md:rounded-3xl shadow-[0_25px_60px_rgba(0,0,0,.7)] relative overflow-hidden">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent"/>
          <div className="flex items-center justify-between mb-10 md:mb-14"><div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded bg-red-600/10 border border-red-600/30 text-[10px] font-mono uppercase tracking-widest text-red-500"><span className="w-1.5 h-1.5 rounded-full bg-red-600 animate-ping"/><span>EL PRÓXIMO ROUND</span></div><span className="hidden md:block text-[10px] font-mono text-white/35 tracking-wider">BOXING CLUB · IRON ROUND</span></div>
          <div className="mb-10"><h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-[.95]">TU PRÓXIMO ROUND<br/><span className="text-red-600">EMPIEZA ACÁ.</span></h2><p className="mt-4 text-sm text-white/55">Contanos qué te interesa y consultá por tu primera clase.</p></div>
          <form onSubmit={handleSubmit} className="flex flex-col gap-9 md:gap-12 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-x-16 md:gap-y-10">
              <label className="sr-only" htmlFor="firstName">Nombre</label><input className={fieldClass} type="text" id="firstName" name="firstName" autoComplete="given-name" value={formData.firstName} onChange={handleChange} placeholder="Nombre" required />
              <label className="sr-only" htmlFor="lastName">Apellido</label><input className={fieldClass} type="text" id="lastName" name="lastName" autoComplete="family-name" value={formData.lastName} onChange={handleChange} placeholder="Apellido" required />
              <label className="sr-only" htmlFor="email">Correo electrónico</label><input className={fieldClass} type="email" id="email" name="email" autoComplete="email" value={formData.email} onChange={handleChange} placeholder="Correo electrónico" required />
              <label className="sr-only" htmlFor="phone">Teléfono</label><input className={fieldClass} type="tel" id="phone" name="phone" autoComplete="tel" value={formData.phone} onChange={handleChange} placeholder="Teléfono" />
              <label className="sr-only" htmlFor="discipline">Disciplina de interés</label><select className={`${fieldClass} appearance-none`} id="discipline" name="discipline" value={formData.discipline} onChange={handleChange} required><option value="" disabled>Disciplina de interés</option>{['Boxeo recreativo', 'Boxeo competitivo', 'Kickboxing', 'Preparación física', 'Entrenamiento personalizado', 'Otra modalidad'].map(item => <option key={item} value={item} className="bg-[#141414]">{item}</option>)}</select>
              <label className="sr-only" htmlFor="message">Mensaje</label><textarea className={`${fieldClass} resize-y min-h-12`} id="message" name="message" value={formData.message} onChange={handleChange} placeholder="Mensaje" rows="1" required />
            </div>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-6 mt-2 pt-6 border-t border-white/10"><p className="max-w-lg text-xs text-white/45 leading-relaxed">Este formulario es una muestra conceptual y todavía no está conectado a un sistema de reservas. No se enviará ni almacenará la información ingresada.</p><button type="submit" className="px-7 py-4 rounded bg-red-600 text-white font-bold uppercase tracking-[.15em] text-[10px] flex items-center justify-center gap-3 hover:bg-red-700 transition-all shadow-[0_0_20px_rgba(229,9,20,.35)] whitespace-nowrap group">Reservar mi clase<svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg></button></div>
          </form>
        </motion.div>
      </div>
    </section>
  );
};
export default Contact;
