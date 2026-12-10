const links = [['Inicio', 'home'], ['El club', 'about'], ['Disciplinas', 'disciplines'], ['Entrenadores', 'trainers'], ['Membresías', 'memberships'], ['Contacto', 'contact']];
const Footer = () => (
  <footer className="bg-[#050505] text-white py-12 md:py-16 px-6 md:px-12 border-t border-white/10 relative z-10">
    <div className="max-w-7xl mx-auto flex flex-col gap-9">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-9 border-b border-white/10">
        <a href="#home" className="space-y-2"><span className="block text-2xl font-black tracking-tight">IRON <span className="text-red-600">ROUND</span></span><span className="block text-[9px] font-mono text-white/45 tracking-[.3em] uppercase">BOXING CLUB</span></a>
        <nav aria-label="Navegación del pie de página" className="flex flex-wrap gap-x-6 gap-y-4 text-[10px] font-mono uppercase tracking-widest text-white/65">{links.map(([label, id]) => <a key={id} href={`#${id}`} className="hover:text-red-500 transition-colors">{label}</a>)}</nav>
      </div>
      <div className="flex flex-col sm:flex-row justify-between gap-4 text-[10px] font-mono uppercase tracking-[.15em] text-white/40"><p>Marca conceptual · Una invitación a entrenar</p><a href="#contact" className="text-red-500/80 hover:text-red-400">Tu próximo round empieza acá ↗</a></div>
      <div className="pt-5 border-t border-white/5 flex flex-col sm:flex-row justify-between gap-3 text-[9px] font-mono text-white/30 uppercase tracking-widest"><p>© {new Date().getFullYear()} IRON ROUND — BOXING CLUB</p><p>Entrená con propósito.</p></div>
    </div>
  </footer>
);
export default Footer;
