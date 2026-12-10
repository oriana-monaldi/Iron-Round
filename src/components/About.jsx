import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const cards = [
  { n: '01', label: 'EL CONCEPTO', title: 'Más que un gimnasio. Una mentalidad.', text: 'Un espacio para entrenar con intención, encontrar tu ritmo y volver más fuerte. El boxeo como práctica, desafío y forma de superarte, seas principiante o tengas experiencia.', chips: ['Actitud', 'Constancia', 'Comunidad'] },
  { n: '02', label: 'LA METODOLOGÍA', title: 'Cada round tiene un propósito.', text: 'Técnica, trabajo físico y recuperación se combinan en sesiones progresivas. Aprendés fundamentos y avanzás a tu ritmo, con objetivos claros en cada entrenamiento.', chips: ['Técnica', 'Progresión', 'Enfoque'] },
  { n: '03', label: 'EL ESPACIO', title: 'Tu lugar para darlo todo.', text: 'Ring, bolsas y zona de acondicionamiento en un entorno de inspiración industrial pensado para moverte, concentrarte y compartir el entrenamiento.', chips: ['Ring', 'Bolsas', 'Zona de fuerza'] },
];

const About = () => {
  const sectionRef = useRef(null);
  const cardRefs = useRef([]);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
    const cards = cardRefs.current;
    const ctx = gsap.context(() => {
      gsap.fromTo(cards, { y: 80, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 1, stagger: 0.2, ease: 'power4.out', scrollTrigger: { trigger: section, start: 'top 70%', toggleActions: 'play none none reverse' } });
      cards.forEach(card => {
        if (!card) return;
        const onMove = event => { const rect = card.getBoundingClientRect(); card.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`); card.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`); };
        card.addEventListener('mousemove', onMove);
        card._spotlightListener = onMove;
      });
    }, section);
    return () => { cards.forEach(card => card?._spotlightListener && card.removeEventListener('mousemove', card._spotlightListener)); ctx.revert(); };
  }, []);
  return (
    <section id="about" ref={sectionRef} className="relative w-full bg-[#050505] text-white py-24 md:py-32 px-6 md:px-12 flex flex-col justify-center overflow-hidden">
      <div className="absolute top-1/4 left-10 w-[450px] h-[450px] bg-red-600/10 rounded-full blur-[160px] pointer-events-none"/>
      <div className="relative z-10 max-w-7xl mx-auto w-full space-y-12 md:space-y-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6"><div className="space-y-4"><div className="inline-flex items-center gap-2 px-4 py-1.5 rounded bg-black/80 border border-red-600/40 text-[10px] font-mono uppercase tracking-widest"><span className="w-2 h-2 rounded-full bg-red-600 animate-ping"/><span className="text-red-500 font-bold">EL CLUB</span><span className="text-white/35">|</span><span className="text-white/70">LA EXPERIENCIA IRON ROUND</span></div><h2 className="text-4xl md:text-6xl font-black tracking-tighter leading-[.95]">MÁS QUE UN GIMNASIO.<br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-red-800">UNA MENTALIDAD.</span></h2></div><p className="max-w-sm text-sm text-white/55 leading-relaxed">Entrenamiento con carácter, acompañamiento y un espacio donde cada round suma.</p></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-5">
          {cards.map((card, i) => <article key={card.n} ref={el => { cardRefs.current[i] = el; }} className="min-h-[320px] p-7 md:p-8 bg-[#141414]/85 backdrop-blur-xl border border-white/10 rounded-2xl flex flex-col justify-between relative overflow-hidden group hover:border-red-600/55 transition-all duration-500">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ background: 'radial-gradient(400px circle at var(--mouse-x,50%) var(--mouse-y,50%),rgba(229,9,20,.13),transparent 70%)' }}/>
            <div className="relative z-10 flex justify-between"><span className="text-[10px] font-mono uppercase tracking-[.2em] text-red-500">{card.label}</span><span className="text-3xl font-mono font-black text-white/15">{card.n}</span></div>
            <div className="relative z-10 space-y-4 py-8"><h3 className="text-2xl font-black tracking-tight">{card.title}</h3><p className="text-sm text-white/60 leading-relaxed">{card.text}</p></div>
            <div className="relative z-10 flex flex-wrap gap-2">{card.chips.map(chip => <span key={chip} className="px-3 py-1.5 border border-white/10 bg-white/[.03] text-[9px] font-mono uppercase tracking-wider text-white/65">{chip}</span>)}</div>
          </article>)}
        </div>
      </div>
    </section>
  );
};
export default About;
