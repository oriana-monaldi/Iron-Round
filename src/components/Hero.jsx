import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';

const navItems = [['Inicio', 'home'], ['El club', 'about'], ['Disciplinas', 'disciplines'], ['Entrenadores', 'trainers'], ['Membresías', 'memberships'], ['Contacto', 'contact']];

const Hero = () => {
  const sectionRef = useRef(null);
  const cardRef = useRef(null);
  const glareRef = useRef(null);
  const spotlightRef = useRef(null);
  const contentRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const card = cardRef.current;
    const content = contentRef.current;
    if (!section || !card || !content) return undefined;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });
      tl.fromTo(section.querySelector('header'), { y: -60, opacity: 0 }, { y: 0, opacity: 1, duration: 1 })
        .fromTo(content.querySelectorAll('.hero-anim-item'), { y: 50, opacity: 0, filter: 'blur(10px)' }, { y: 0, opacity: 1, filter: 'blur(0px)', duration: 1.1, stagger: 0.12 }, '-=0.7')
        .fromTo(card, { scale: 0.75, opacity: 0, rotationY: 35, rotationX: -15 }, { scale: 1, opacity: 1, rotationY: 0, rotationX: 0, duration: 1.4, ease: 'back.out(1.2)' }, '-=0.9');
      const tiltX = gsap.quickTo(card, 'rotationX', { duration: 0.4, ease: 'power3.out' });
      const tiltY = gsap.quickTo(card, 'rotationY', { duration: 0.4, ease: 'power3.out' });
      const glareX = gsap.quickTo(glareRef.current, 'x', { duration: 0.3, ease: 'power2.out' });
      const glareY = gsap.quickTo(glareRef.current, 'y', { duration: 0.3, ease: 'power2.out' });
      const move = (event) => {
        const rect = section.getBoundingClientRect();
        const x = event.clientX - rect.left;
        const y = event.clientY - rect.top;
        spotlightRef.current.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`;
        const cardRect = card.getBoundingClientRect();
        const cx = cardRect.left + cardRect.width / 2 - rect.left;
        const cy = cardRect.top + cardRect.height / 2 - rect.top;
        tiltX(-((y - cy) / (cardRect.height / 2)) * 10);
        tiltY(((x - cx) / (cardRect.width / 2)) * 10);
        glareX(x - (cardRect.left - rect.left) - cardRect.width / 2);
        glareY(y - (cardRect.top - rect.top) - cardRect.height / 2);
      };
      const enter = () => gsap.to(spotlightRef.current, { opacity: 1, duration: 0.3 });
      const leave = () => { gsap.to(spotlightRef.current, { opacity: 0, duration: 0.3 }); tiltX(0); tiltY(0); };
      section.addEventListener('mousemove', move);
      section.addEventListener('mouseenter', enter);
      section.addEventListener('mouseleave', leave);
      return () => {
        section.removeEventListener('mousemove', move);
        section.removeEventListener('mouseenter', enter);
        section.removeEventListener('mouseleave', leave);
      };
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <section id="home" ref={sectionRef} className="relative min-h-[100svh] bg-[#050505] overflow-hidden flex flex-col justify-between select-none">
      <style>{`@keyframes marquee{0%{transform:translateX(0)}100%{transform:translateX(-50%)}}.animate-marquee{display:flex;width:max-content;animation:marquee 35s linear infinite}`}</style>
      <div className="absolute inset-0 z-0 bg-cover bg-[center_38%]" style={{ backgroundImage: "linear-gradient(90deg,rgba(5,5,5,.96) 0%,rgba(5,5,5,.78) 42%,rgba(5,5,5,.3) 100%),linear-gradient(0deg,#050505 0%,transparent 45%,rgba(5,5,5,.45) 100%),url('https://images.unsplash.com/photo-1773289338012-0220a10a14c5?auto=format&fit=crop&w=1800&q=80')" }} />
      <div className="absolute inset-0 flex items-center overflow-hidden opacity-[.08] pointer-events-none"><div className="animate-marquee whitespace-nowrap">{['BOXING', 'PERFORMANCE', 'DISCIPLINE', 'BOXING', 'PERFORMANCE', 'DISCIPLINE'].map((word, i) => <span key={i} className="mx-8 text-[15vw] font-black tracking-tighter text-red-600">{word} •</span>)}</div></div>
      <div ref={spotlightRef} className="absolute top-0 left-0 z-10 w-[600px] h-[600px] rounded-full pointer-events-none opacity-0 blur-[90px]" style={{ background: 'radial-gradient(circle,rgba(229,9,20,.28),transparent 70%)' }} />
      <header className="absolute top-0 left-0 z-50 w-full px-6 md:px-12 py-5 md:py-6 flex items-center justify-between bg-gradient-to-b from-black/70 to-transparent">
        <a href="#home" className="leading-none text-white"><span className="block text-2xl md:text-3xl font-black tracking-tight">IRON <span className="text-red-600">ROUND</span></span><span className="block mt-1 text-[9px] font-mono tracking-[.35em] text-white/60">BOXING CLUB</span></a>
        <nav className="hidden xl:flex items-center gap-6 text-[10px] font-mono uppercase tracking-[.16em] text-white/75">{navItems.map(([label, id]) => <a key={id} href={`#${id}`} className="hover:text-red-500 transition-colors">{label}</a>)}</nav>
        <a href="#contact" className="hidden sm:inline-flex px-5 py-3 bg-red-600 hover:bg-red-700 text-white font-bold text-[10px] uppercase tracking-widest transition-all shadow-[0_0_22px_rgba(229,9,20,.3)]">Reservá tu clase</a>
        <button type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={menuOpen} className="xl:hidden text-white border border-white/20 px-3 py-2 text-xs font-mono uppercase tracking-wider">{menuOpen ? 'Cerrar' : 'Menú'}</button>
        {menuOpen && <nav className="absolute top-full left-0 right-0 p-6 bg-[#101010] border-y border-white/10 flex flex-col gap-5 xl:hidden">{navItems.map(([label, id]) => <a key={id} onClick={() => setMenuOpen(false)} href={`#${id}`} className="text-xs font-mono uppercase tracking-widest text-white/80">{label}</a>)}<a onClick={() => setMenuOpen(false)} href="#contact" className="sm:hidden px-4 py-3 bg-red-600 text-center text-xs font-bold uppercase tracking-widest">Reservá tu clase</a></nav>}
      </header>

      <div ref={contentRef} className="relative z-20 max-w-7xl w-full mx-auto px-6 md:px-12 pt-32 pb-10 min-h-[100svh] flex flex-col justify-center">
        <div className="grid lg:grid-cols-12 items-center gap-10 lg:gap-5 my-auto">
          <div className="lg:col-span-7 flex flex-col items-start space-y-6">
            <div className="hero-anim-item flex items-center gap-3"><span className="w-2 h-2 rounded-full bg-red-600 animate-ping"/><span className="text-[10px] md:text-xs font-mono tracking-[.24em] text-white/80 uppercase">Boxing club · Entrená con propósito</span></div>
            <h1 className="hero-anim-item text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] font-black tracking-[-.07em] leading-[.83]">IRON ROUND.<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-600 to-red-800 drop-shadow-[0_0_35px_rgba(220,38,38,.35)]">BUILT TO FIGHT.</span></h1>
            <div className="hero-anim-item flex flex-wrap gap-2 text-[9px] font-mono tracking-[.2em] text-red-400"><span className="px-3 py-1.5 border border-red-500/30 bg-red-500/10">BOXING</span><span className="px-3 py-1.5 border border-white/15 bg-black/30">PERFORMANCE</span><span className="px-3 py-1.5 border border-white/15 bg-black/30">DISCIPLINE</span></div>
            <p className="hero-anim-item max-w-xl text-base md:text-lg text-white/75 font-light leading-relaxed">Entrená con propósito. Superá tus límites. Descubrí una nueva forma de vivir el boxeo, independientemente de tu nivel.</p>
            <div className="hero-anim-item flex flex-col sm:flex-row gap-3 pt-1"><a href="#contact" className="px-7 py-4 bg-red-600 hover:bg-red-700 text-white font-bold text-[10px] uppercase tracking-[.16em] transition-all shadow-[0_10px_35px_rgba(229,9,20,.25)]">Reservá tu primera clase <span aria-hidden="true">↗</span></a><a href="#about" className="px-7 py-4 border border-white/25 bg-black/30 text-white font-bold text-[10px] uppercase tracking-[.16em] hover:border-white/60 transition-all">Conocé el club</a></div>
          </div>
          <div className="lg:col-span-5 flex justify-center lg:justify-end perspective-[1200px]">
            <div ref={cardRef} className="relative group w-[min(70vw,340px)] md:w-[min(35vw,390px)] transform-gpu will-change-transform">
              <div className="absolute -inset-3 bg-gradient-to-br from-red-600/60 to-transparent rounded-2xl blur-3xl opacity-70 animate-pulse"/>
              <div className="relative p-2.5 bg-[#141414]/80 backdrop-blur-xl rounded-2xl border border-red-600/35 shadow-[0_40px_80px_rgba(0,0,0,.85)] overflow-hidden"><div ref={glareRef} className="absolute inset-[-50%] w-[200%] h-[200%] bg-gradient-to-tr from-transparent via-white/15 to-transparent pointer-events-none z-20"/><span className="absolute top-5 left-5 z-30 px-3 py-1 bg-red-600 text-[9px] font-mono font-bold tracking-[.2em]">FIGHT YOUR ROUND</span><img src="https://images.unsplash.com/photo-1773289338012-0220a10a14c5?auto=format&fit=crop&w=900&q=80" alt="Boxeador entrenando con guantes en un gimnasio" className="w-full h-[290px] md:h-[420px] object-cover object-center rounded-xl contrast-110" loading="eager"/><div className="absolute bottom-5 left-5 right-5 flex justify-between text-[9px] font-mono uppercase tracking-[.18em] text-white/80"><span>IRON ROUND</span><span>BUILT BY DISCIPLINE</span></div></div>
            </div>
          </div>
        </div>
        <div className="hero-anim-item mt-8 flex items-center justify-between border-t border-white/15 pt-4 text-[9px] font-mono uppercase tracking-[.2em] text-white/45"><span>Una práctica. Un round a la vez.</span><a href="#about" className="hover:text-red-400">Deslizá para explorar ↓</a></div>
      </div>
    </section>
  );
};

export default Hero;
